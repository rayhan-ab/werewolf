import { MAX_PLAYERS, MIN_PLAYERS, REMINDERS_MS } from '../engine/config'
import { applyAction, createGame, expirePhase, targetsFor } from '../engine/game'
import type { GameEvent, GameState, Rng, Step } from '../engine/types'
import { errorLines, lobbyLines, prompts } from '../text/lines'
import { fill, narrate, rollCall, timeText, warningText } from '../text/narrate'
import { joinLink, pickData, type RoomRequest } from './route'
import type { Button, Telegram, User } from './types'

/** Telegram allows about 20 messages a minute in a group, so the vote and lobby lists are edited at most this often. */
const BOARD_EDIT_MS = 4000
const FAKE_NAMES = ['Arkan', 'Bryan', 'Citra', 'Daffa', 'Fathir', 'Gavin', 'Keisha', 'Nayla', 'Raka', 'Salsa', 'Vania', 'Zahra']

/** These get a group message of their own. */
const OPENS_PHASE = new Set<GameEvent['type']>(['night', 'discussion', 'vote', 'ended'])

/** One group message that is edited in place: the join list, or the running vote. */
interface Board {
  kind: 'lobby' | 'vote'
  messageId: number
  header: string
  /** Voter name mapped to their choice. The game forgets votes when the phase ends, the board must not. */
  votes: Record<string, string>
  editedAt: number
  dirty: boolean
}

export interface RoomData {
  /** Goes up with every match, so buttons from an old match cannot act in a new one. */
  matchId: number
  game: GameState | null
  board: Board | null
  /** How many of the current phase's reminders are behind us. */
  reminded: number
  /** Messages about the time left. They are deleted once the phase is over. */
  reminderIds: number[]
}

export interface RoomStore {
  load(): Promise<RoomData | undefined>
  save(data: RoomData): Promise<void>
  /** Wakes the room at this time, in epoch milliseconds. Null cancels the wake-up. */
  wakeAt(time: number | null): Promise<void>
}

export interface RoomOptions {
  chatId: string
  botUsername: string
  /** The only Telegram user who may use /fill. */
  ownerId?: string
  telegram: Telegram
  store: RoomStore
  now: () => number
  rng: Rng
}

/** One Telegram group and its current match. */
export class Room {
  private queue: Promise<unknown> = Promise.resolve()
  private loaded = false
  private data: RoomData = { matchId: 0, game: null, board: null, reminded: 0, reminderIds: [] }

  constructor(private readonly options: RoomOptions) {}

  handle(request: RoomRequest, chatTitle = 'your group'): Promise<void> {
    return this.inOrder(async () => {
      if (request.type === 'pick') await this.pick(request)
      else if (request.type === 'join') await this.join(request.user)
      else await this.command(request, chatTitle)
    })
  }

  wake(): Promise<void> {
    return this.inOrder(async () => {
      const { game } = this.data
      if (!game) return
      const now = this.options.now()
      if (game.deadline !== null && now >= game.deadline) await this.advance(expirePhase(game, game.phaseId, now, this.options.rng))
      else {
        await this.remind()
        await this.refreshBoard()
      }
    })
  }

  /** Runs one request at a time, so messages stay in order and two taps cannot overwrite each other. */
  private inOrder(task: () => Promise<void>): Promise<void> {
    const run = this.queue.then(async () => {
      if (!this.loaded) this.data = { ...this.data, ...(await this.options.store.load()) }
      this.loaded = true
      await task()
      await this.persist()
    })
    this.queue = run.catch(() => undefined)
    return run
  }

  private async persist() {
    const { game, board } = this.data
    await this.options.store.save(this.data)
    const times = [game?.deadline, this.nextReminderAt(), board?.dirty ? board.editedAt + BOARD_EDIT_MS : null].filter(time => time != null)
    await this.options.store.wakeAt(times.length ? Math.min(...times) : null)
  }

  private reminderTimes(): number[] {
    const phase = this.data.game?.phase
    return phase === 'lobby' || phase === 'discussion' ? REMINDERS_MS[phase] : []
  }

  /** Skips the reminders that make no sense any more, for example "2 minutes" right as a 2-minute countdown begins. */
  private scheduleReminders() {
    const left = (this.data.game?.deadline ?? 0) - this.options.now()
    this.data.reminded = this.reminderTimes().filter(time => time >= left).length
  }

  private nextReminderAt(): number | null {
    const time = this.reminderTimes()[this.data.reminded]
    return time === undefined ? null : this.data.game!.deadline! - time
  }

  /** After a late wake-up only the newest reminder is sent, never two at once. */
  private async remind() {
    const { now, rng } = this.options
    let left: number | undefined
    for (let at = this.nextReminderAt(); at !== null && at <= now(); at = this.nextReminderAt()) left = this.reminderTimes()[this.data.reminded++]
    const { game } = this.data
    if (left === undefined || !game) return
    await this.persist()

    if (game.phase !== 'lobby') return this.sayUntilPhaseEnds(warningText(left / 1000, rng))
    const count = game.players.length
    const line = count < MIN_PLAYERS ? lobbyLines.reminder : lobbyLines.reminderReady
    await this.sayUntilPhaseEnds(fill(line, { time: timeText(left), count, min: MIN_PLAYERS }))
  }

  private async sayUntilPhaseEnds(text: string) {
    const id = await this.sayInGroup(text)
    if (id !== null) this.data.reminderIds.push(id)
  }

  private async clearReminders() {
    const { reminderIds } = this.data
    if (!reminderIds.length) return
    this.data.reminderIds = []
    await this.options.telegram.remove(this.options.chatId, reminderIds)
  }

  /** Saved before any message goes out, so a crash never repeats a step. */
  private async keep(state: GameState) {
    const reschedule = state.phaseId !== this.data.game?.phaseId || state.deadline !== this.data.game.deadline
    this.data.game = state
    if (reschedule) this.scheduleReminders()
    await this.persist()
  }

  private async command({ command, argument, user }: Extract<RoomRequest, { type: 'command' }>, chatTitle: string) {
    const { rng, now, ownerId } = this.options
    if (command === 'newgame') return this.newGame(user, chatTitle)
    if (command === 'fill' && user.id !== ownerId) return
    if (!this.data.game) return void (await this.sayInGroup(lobbyLines.none))
    if (command === 'fill') return this.addFakePlayers(Number(argument) || MIN_PLAYERS - this.data.game.players.length)

    const type = command === 'startgame' ? 'start' : command
    const step = applyAction(this.data.game, { type, playerId: user.id }, now(), rng)
    if (step.error) await this.sayInGroup(errorLines[step.error])
    else await this.advance(step)
  }

  private async newGame(host: User, chatTitle: string) {
    const { chatId, botUsername, telegram, now } = this.options
    if (this.data.game && this.data.game.phase !== 'ended') return void (await this.sayInGroup(lobbyLines.busy))

    // The host plays too, so the bot must be able to DM them before the room opens.
    if ((await telegram.send(host.id, fill(lobbyLines.hosting, { group: chatTitle }))) === null) {
      await telegram.send(chatId, fill(lobbyLines.openDm, { name: host.name }), [
        { text: lobbyLines.openDmButton, url: `https://t.me/${botUsername}?start=hello` }
      ])
      return
    }

    this.data = { matchId: this.data.matchId + 1, game: createGame(host, now()), board: null, reminded: 0, reminderIds: [] }
    this.scheduleReminders()
    await this.persist()
    await this.openBoard('lobby', fill(lobbyLines.open, { min: MIN_PLAYERS, max: MAX_PLAYERS }))
  }

  private async join(user: User) {
    const { telegram, now, rng } = this.options
    const { game } = this.data
    if (!game) return void (await telegram.send(user.id, lobbyLines.none))

    const step = applyAction(game, { type: 'join', playerId: user.id, name: uniqueName(user.name, game) }, now(), rng)
    if (step.error) return void (await telegram.send(user.id, errorLines[step.error]))
    await telegram.send(user.id, lobbyLines.joined)
    await this.advance(step)
  }

  private async pick(request: Extract<RoomRequest, { type: 'pick' }>) {
    const { telegram, now, rng } = this.options
    const { game, matchId } = this.data
    if (!game || request.matchId !== matchId) return telegram.toast(request.callbackId, errorLines.stale)

    const { phaseId, targetId } = request
    const step = applyAction(game, { type: 'pick', playerId: request.user.id, phaseId, targetId }, now(), rng)
    if (step.error) return telegram.toast(request.callbackId, errorLines[step.error])

    await this.keep(step.state)
    await telegram.toast(request.callbackId)
    const chosen = targetId === null ? prompts.nobody : nameOf(game, targetId)
    const { text, buttons } = this.prompt(game, request.user.id)
    await telegram.edit(request.user.id, request.messageId, `${text}\n\n✅ ${chosen}`, step.state.phaseId === phaseId ? buttons : undefined)
    await this.advance(step)
  }

  private async addFakePlayers(count: number) {
    const { rng, now } = this.options
    for (const name of FAKE_NAMES) {
      const { game } = this.data
      if (count <= 0 || game?.phase !== 'lobby') return
      if (game.players.some(p => p.id === fakeId(name))) continue
      await this.advance(applyAction(game, { type: 'join', playerId: fakeId(name), name: uniqueName(name, game) }, now(), rng))
      count--
    }
  }

  /** Saves a step, tells everyone what happened, then lets fake players take their turn. */
  private async advance(step: Step) {
    if (step.error) return
    const { state, events } = step
    const phaseEnds = state.phaseId !== this.data.game?.phaseId
    this.updateBoard(step)
    await this.keep(state)
    if (phaseEnds) await this.clearReminders()

    const closed = events.find(e => e.type === 'closed')
    if (closed) {
      // The edit only removes the Join button. Edits notify nobody, so the news is a message of its own.
      await this.closeBoard()
      this.data.game = null
      return void (await this.sayInGroup(fill(lobbyLines.closed[closed.reason], { count: state.players.length, min: MIN_PLAYERS })))
    }
    const voteId = this.data.board?.kind === 'vote' && state.phase !== 'vote' ? this.data.board.messageId : undefined
    if (events.some(e => e.type === 'started')) await this.closeBoard(lobbyLines.started)
    // The final count is shown before the result of the vote is announced.
    else if (voteId !== undefined) await this.closeBoard()
    else await this.refreshBoard()

    await this.announce(step, voteId)
    if (state.phase === 'ended') {
      this.data.game = null
      return
    }
    if (events.some(e => e.type === 'night' || e.type === 'vote')) await this.sendPrompts(state)
    await this.moveFakePlayers()
  }

  /** The result of a vote replies to the vote list, so people can jump back to who voted for whom. */
  private async announce({ state, events }: Step, voteId: number | undefined) {
    const { telegram, rng } = this.options
    const results: string[] = []
    const next: string[] = []
    const dms: Promise<unknown>[] = []
    for (const event of events) {
      for (const message of narrate(event, state, rng)) {
        if (message.to === 'group') (OPENS_PHASE.has(event.type) ? next : results).push(message.text)
        else if (!isFake(message.playerId)) dms.push(telegram.send(message.playerId, message.text))
      }
      if (event.type === 'extended') await this.sayUntilPhaseEnds(lobbyLines.extended)
      if (event.type === 'host-changed') results.push(fill(lobbyLines.hostChanged, { name: nameOf(state, event.playerId) }))
    }
    // The final results already list everyone.
    if (events.some(e => e.type === 'burned' || e.type === 'nobody-burned') && state.phase !== 'ended') results.push(rollCall(state))
    await Promise.all(dms)

    // Two messages, so a death is not buried under the next phase.
    if (results.length) await this.sayInGroup(results.join('\n\n'), voteId)
    if (!next.length) return
    if (events.some(e => e.type === 'vote')) await this.openBoard('vote', next.join('\n\n'))
    else await this.sayInGroup(next.join('\n\n'))
  }

  private async sendPrompts(state: GameState) {
    const players = state.players.filter(p => !isFake(p.id) && targetsFor(state, p.id).length)
    await Promise.all(
      players.map(player => {
        const { text, buttons } = this.prompt(state, player.id)
        return this.options.telegram.send(player.id, text, buttons)
      })
    )
  }

  private prompt(state: GameState, playerId: string): { text: string; buttons: Button[] } {
    const { chatId } = this.options
    const { matchId } = this.data
    const button = (text: string, targetId: string | null) => ({ text, data: pickData(chatId, matchId, state.phaseId, targetId) })
    const buttons = targetsFor(state, playerId).map(p => button(p.name, p.id))
    if (state.phase === 'vote') return { text: prompts.vote, buttons: [...buttons, button(prompts.nobody, null)] }

    const role = state.players.find(p => p.id === playerId)?.role
    if (!role || role === 'villager') return { text: '', buttons }
    return { text: [prompts[role], this.promptNote(state, playerId)].filter(Boolean).join('\n\n'), buttons }
  }

  /** Says why someone is missing from the buttons, so it does not look like they died. */
  private promptNote({ players, lastProtected }: GameState, playerId: string): string | undefined {
    const guarded = players.find(p => p.alive && p.id === lastProtected[playerId])
    return guarded && fill(prompts.protectedLastNight, { name: guarded.name })
  }

  private async moveFakePlayers() {
    const { rng, now } = this.options
    const { game } = this.data
    if (!game) return
    for (const { id } of game.players.filter(p => isFake(p.id))) {
      const current = this.data.game
      if (current?.phaseId !== game.phaseId) return
      const targets = targetsFor(current, id)
      if (!targets.length || id in current.picks) continue
      const targetId = targets[Math.floor(rng() * targets.length)]!.id
      await this.advance(applyAction(current, { type: 'pick', playerId: id, phaseId: game.phaseId, targetId }, now(), rng))
    }
  }

  private updateBoard({ state, events }: Step) {
    const { board } = this.data
    if (!board) return
    for (const event of events) {
      if (event.type === 'voted') {
        board.votes[nameOf(state, event.playerId)] = event.targetId === null ? prompts.nobody : nameOf(state, event.targetId)
      } else if (event.type !== 'joined' && event.type !== 'left') {
        continue
      }
      board.dirty = true
    }
  }

  private async openBoard(kind: Board['kind'], header: string) {
    const { telegram, chatId, now } = this.options
    const board: Board = { kind, header, votes: {}, messageId: 0, editedAt: now(), dirty: false }
    const messageId = await telegram.send(chatId, this.boardText(board), this.boardButtons(board))
    this.data.board = messageId === null ? null : { ...board, messageId }
  }

  private async refreshBoard() {
    const { board } = this.data
    if (!board?.dirty || this.options.now() < board.editedAt + BOARD_EDIT_MS) return
    board.dirty = false
    board.editedAt = this.options.now()
    await this.options.telegram.edit(this.options.chatId, board.messageId, this.boardText(board), this.boardButtons(board))
  }

  private async closeBoard(note?: string) {
    const { board } = this.data
    if (!board) return
    this.data.board = null
    const text = note ? `${this.boardText(board)}\n\n${note}` : this.boardText(board)
    await this.options.telegram.edit(this.options.chatId, board.messageId, text)
  }

  private boardText({ kind, header, votes }: Board): string {
    const players = this.data.game?.players ?? []
    const list = kind === 'lobby' ? players.map((p, i) => `${i + 1}. ${p.name}`) : Object.entries(votes).map(([voter, choice]) => `${voter} → ${choice}`)
    return list.length ? `${header}\n\n${list.join('\n')}` : header
  }

  private boardButtons({ kind }: Board): Button[] | undefined {
    const { botUsername, chatId } = this.options
    return kind === 'lobby' ? [{ text: lobbyLines.join, url: joinLink(botUsername, chatId) }] : undefined
  }

  private async sayInGroup(text: string, replyTo?: number): Promise<number | null> {
    return this.options.telegram.send(this.options.chatId, text, undefined, replyTo)
  }
}

const nameOf = (state: GameState, id: string) => state.players.find(p => p.id === id)?.name ?? 'Someone'
const fakeId = (name: string) => `fake_${name}`
const isFake = (id: string) => id.startsWith('fake_')

function uniqueName(name: string, { players }: GameState): string {
  let unique = name
  for (let i = 2; players.some(p => p.name === unique); i++) unique = `${name} ${i}`
  return unique
}

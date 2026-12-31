import { MAX_PLAYERS, MIN_PLAYERS, REMINDERS_MS } from '../engine/config'
import { applyAction, createGame, expirePhase, newTally, targetsFor } from '../engine/game'
import type { GameEvent, GameState, Rng, Step } from '../engine/types'
import { fill, narrate, quietText, rollCall, timeText, warningText } from '../text/narrate'
import { tag } from '../text/tag'
import { DEFAULT_VOICE, languageNames, LANGUAGES, type Texts, textsFor, TONES, type Voice } from '../text/texts'
import { guide } from './guide'
import { joinLink, pickData, type RoomRequest, voiceData } from './route'
import type { Button, Telegram, User } from './types'

/** Telegram allows about 20 messages a minute in a group, so votes that arrive close together share a message. */
const VOTE_GAP_MS = 4000
const BOARD_EDIT_MS = 4000
/** The same answer is not repeated within this time, so spamming a command cannot use up the message limit. */
const SAME_ANSWER_MS = 10_000
/** A discussion with this many messages or fewer in its first minute is quiet. */
const QUIET_MESSAGES = 3
const FAKE_NAMES = ['Arkan', 'Bryan', 'Citra', 'Daffa', 'Fathir', 'Gavin', 'Keisha', 'Nayla', 'Raka', 'Salsa', 'Vania', 'Zahra']

/** These get a group message of their own. */
const OPENS_PHASE = new Set<GameEvent['type']>(['night', 'discussion', 'vote', 'ended'])

/** The join list, one group message that is edited in place. */
interface Board {
  messageId: number
  header: string
  editedAt: number
  dirty: boolean
}

export interface RoomData {
  /** Goes up with every match, so buttons from an old match cannot act in a new one. */
  matchId: number
  voice: Voice
  game: GameState | null
  board: Board | null
  /** Votes the group has not been told about yet, and when it was last told about one. */
  votes: { lines: string[]; sentAt: number }
  /** How many of the current phase's reminders are behind us. */
  reminded: number
  /** Messages about the time left. They are deleted once the phase is over. */
  reminderIds: number[]
  /** Counts the messages in a discussion. The bot cannot read them, but in a supergroup every message raises the id by one. */
  talk?: { startId: number; ownMessages: number; count: number | null } | null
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
  private lastAnswer = { text: '', at: 0 }
  private data: RoomData = { matchId: 0, voice: DEFAULT_VOICE, game: null, board: null, votes: { lines: [], sentAt: 0 }, reminded: 0, reminderIds: [] }

  constructor(private readonly options: RoomOptions) {}

  handle(request: RoomRequest, chatTitle = 'your group'): Promise<void> {
    return this.inOrder(async () => {
      if (request.type === 'pick') await this.pick(request)
      else if (request.type === 'join') await this.join(request.user)
      else if (request.type === 'voice') await this.changeVoice(request)
      else if (request.type === 'guide') await this.turnGuidePage(request)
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
        await this.sendVotes()
      }
    })
  }

  private get texts(): Texts {
    return textsFor(this.data.voice)
  }

  /** Runs one request at a time, so messages stay in order and two taps cannot overwrite each other. */
  private inOrder(task: () => Promise<void>): Promise<void> {
    const run = this.queue.then(async () => {
      if (!this.loaded) this.data = upgrade({ ...this.data, ...(await this.options.store.load()) })
      this.loaded = true
      await task()
      await this.persist()
    })
    this.queue = run.catch(() => undefined)
    return run
  }

  private async persist() {
    const { game, board, votes } = this.data
    await this.options.store.save(this.data)
    const times = [game?.deadline, this.nextReminderAt(), board?.dirty ? board.editedAt + BOARD_EDIT_MS : null, votes.lines.length ? votes.sentAt + VOTE_GAP_MS : null].filter(time => time != null)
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

    if (game.phase !== 'lobby') {
      const count = this.data.talk?.count ?? null
      const quiet = count !== null && count <= QUIET_MESSAGES
      const id = await this.sayUntilPhaseEnds(quiet ? quietText(left / 1000, count, this.texts, rng) : warningText(left / 1000, this.texts, rng))
      const { talk } = this.data
      // The first warning comes after a minute. Its own id shows how many messages came before it.
      if (talk && talk.count === null && id !== null && left === REMINDERS_MS.discussion[0]) talk.count = id - talk.startId - talk.ownMessages
      return
    }
    const count = game.players.length
    const line = count < MIN_PLAYERS ? this.texts.lobby.reminder : this.texts.lobby.reminderReady
    await this.sayUntilPhaseEnds(fill(line, { time: timeText(left, this.texts), count, min: MIN_PLAYERS }))
  }

  private async sayUntilPhaseEnds(text: string) {
    const id = await this.sayInGroup(text)
    if (id !== null) this.data.reminderIds.push(id)
    return id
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
    if (command === 'settings') return this.showSettings()
    if (command === 'rules') return this.sayOnce(this.texts.rules)
    if (command === 'guide') return this.showGuide()
    if (!this.data.game) return this.sayOnce(this.texts.lobby.none)
    if (command === 'fill') return this.addFakePlayers(Number(argument) || MIN_PLAYERS - this.data.game.players.length)

    const type = command === 'startgame' ? 'start' : command
    const step = applyAction(this.data.game, { type, playerId: user.id }, now(), rng)
    if (step.error) await this.sayOnce(this.texts.errors[step.error])
    else await this.advance(step)
  }

  private async newGame(host: User, chatTitle: string) {
    const { chatId, botUsername, telegram, now } = this.options
    if (this.playing) return this.sayOnce(this.texts.lobby.busy)

    // The host plays too, so the bot must be able to DM them before the room opens.
    if ((await telegram.send(host.id, fill(this.texts.lobby.hosting, { group: chatTitle }))) === null) {
      await telegram.send(chatId, fill(this.texts.lobby.openDm, { name: tag(host) }), [
        { text: this.texts.lobby.openDmButton, url: `https://t.me/${botUsername}?start=hello` }
      ])
      return
    }

    this.data = { matchId: this.data.matchId + 1, voice: this.data.voice, game: createGame(host, now()), board: null, votes: { lines: [], sentAt: 0 }, reminded: 0, reminderIds: [] }
    this.scheduleReminders()
    await this.persist()
    await this.openBoard(fill(this.texts.lobby.open, { min: MIN_PLAYERS, max: MAX_PLAYERS }))
  }

  private get playing(): boolean {
    return this.data.game !== null && this.data.game.phase !== 'ended'
  }

  private async showSettings() {
    if (this.playing) return this.sayOnce(this.texts.settings.locked)
    await this.sayOnce(this.texts.settings.current, this.voiceButtons())
  }

  private async changeVoice({ user, change, callbackId, messageId }: Extract<RoomRequest, { type: 'voice' }>) {
    const { telegram, chatId } = this.options
    if (this.playing) return telegram.toast(callbackId, this.texts.settings.locked)
    if (!(await telegram.isAdmin(chatId, user.id))) return telegram.toast(callbackId, this.texts.settings.adminOnly)

    await telegram.toast(callbackId)
    const before = this.data.voice
    this.data.voice = { ...before, ...change }
    if (this.data.voice.language === before.language && this.data.voice.tone === before.tone) return
    await this.persist()
    await telegram.edit(chatId, messageId, this.texts.settings.current, this.voiceButtons())
  }

  private async showGuide() {
    const { text, buttons } = guide(null, this.texts)
    await this.sayOnce(text, buttons)
  }

  private async turnGuidePage({ topic, callbackId, messageId }: Extract<RoomRequest, { type: 'guide' }>) {
    const { telegram, chatId } = this.options
    const { text, buttons } = guide(topic, this.texts)
    await Promise.all([telegram.toast(callbackId), telegram.edit(chatId, messageId, text, buttons)])
  }

  private voiceButtons(): Button[] {
    const { language, tone } = this.data.voice
    const button = (text: string, chosen: boolean, change: Partial<Voice>) => ({ text: chosen ? `✅ ${text}` : text, data: voiceData(change) })
    return [
      ...LANGUAGES.map(name => button(languageNames[name], name === language, { language: name })),
      ...TONES.map(name => button(this.texts.settings[name], name === tone, { tone: name }))
    ]
  }

  private async join(user: User) {
    const { telegram, now, rng } = this.options
    const { game } = this.data
    if (!game) return void (await telegram.send(user.id, this.texts.lobby.none))

    const step = applyAction(game, { type: 'join', playerId: user.id, name: uniqueName(user.name, game) }, now(), rng)
    if (step.error) return void (await telegram.send(user.id, this.texts.errors[step.error]))
    await telegram.send(user.id, this.texts.lobby.joined)
    await this.advance(step)
  }

  private async pick(request: Extract<RoomRequest, { type: 'pick' }>) {
    const { telegram, now, rng } = this.options
    const { game, matchId } = this.data
    if (!game || request.matchId !== matchId) return telegram.toast(request.callbackId, this.texts.errors.stale)

    const { phaseId, targetId } = request
    const step = applyAction(game, { type: 'pick', playerId: request.user.id, phaseId, targetId }, now(), rng)
    if (step.error) return telegram.toast(request.callbackId, this.texts.errors[step.error])

    await this.keep(step.state)
    await telegram.toast(request.callbackId)
    const chosen = targetId === null ? this.texts.prompts.nobody : nameOf(game, targetId)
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
      return void (await this.sayInGroup(fill(this.texts.lobby.closed[closed.reason], { count: state.players.length, min: MIN_PLAYERS })))
    }
    if (events.some(e => e.type === 'started')) await this.closeBoard(this.texts.lobby.started)
    else await this.refreshBoard()

    await this.announce(step)
    if (state.phase === 'ended') {
      this.data.game = null
      return
    }
    if (events.some(e => e.type === 'night' || e.type === 'vote')) await this.sendPrompts(state)
    await this.moveFakePlayers()
  }

  private async announce({ state, events }: Step) {
    const { telegram, rng } = this.options
    const results: string[] = []
    const next: string[] = []
    const dms: Promise<unknown>[] = []
    for (const event of events) {
      for (const message of narrate(event, state, this.texts, rng)) {
        if (event.type === 'voted') this.data.votes.lines.push(message.text)
        else if (message.to === 'group') (OPENS_PHASE.has(event.type) ? next : results).push(message.text)
        else if (!isFake(message.playerId)) dms.push(telegram.send(message.playerId, message.text))
      }
      if (event.type === 'extended') await this.sayUntilPhaseEnds(this.texts.lobby.extended)
      if (event.type === 'host-changed') results.push(fill(this.texts.lobby.hostChanged, { name: tag(state.players.find(p => p.id === event.playerId)!) }))
    }
    // The final results already list everyone.
    if (events.some(e => e.type === 'burned' || e.type === 'nobody-burned') && state.phase !== 'ended') results.push(rollCall(state))
    await Promise.all(dms)
    // Every vote is out before the result is.
    await this.sendVotes(state.phase !== 'vote')

    // Two messages, so a death is not buried under the next phase.
    if (results.length) await this.sayInGroup(results.join('\n\n'))
    if (!next.length) return
    const id = await this.sayInGroup(next.join('\n\n'))
    const counts = state.phase === 'discussion' && id !== null && isSupergroup(this.options.chatId)
    this.data.talk = counts ? { startId: id, ownMessages: 0, count: null } : null
  }

  /** Each vote is a new message, so the talk can react to it. */
  private async sendVotes(now = false) {
    const { lines, sentAt } = this.data.votes
    if (!lines.length || (!now && this.options.now() < sentAt + VOTE_GAP_MS)) return
    this.data.votes = { lines: [], sentAt: this.options.now() }
    await this.sayInGroup(lines.join('\n'))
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
    if (state.phase === 'vote') return { text: this.texts.prompts.vote, buttons: [...buttons, button(this.texts.prompts.nobody, null)] }

    const role = state.players.find(p => p.id === playerId)?.role
    if (!role || role === 'villager') return { text: '', buttons }
    return { text: [this.texts.prompts[role], this.promptNote(state, playerId)].filter(Boolean).join('\n\n'), buttons }
  }

  /** Says why someone is missing from the buttons, so it does not look like they died. */
  private promptNote({ players, lastProtected }: GameState, playerId: string): string | undefined {
    const guarded = players.find(p => p.alive && p.id === lastProtected[playerId])
    return guarded && fill(this.texts.prompts.protectedLastNight, { name: guarded.name })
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

  private updateBoard({ events }: Step) {
    if (this.data.board && events.some(e => e.type === 'joined' || e.type === 'left')) this.data.board.dirty = true
  }

  private async openBoard(header: string) {
    const { telegram, chatId, now } = this.options
    const board: Board = { header, messageId: 0, editedAt: now(), dirty: false }
    const messageId = await telegram.send(chatId, this.boardText(board), this.joinButton())
    this.data.board = messageId === null ? null : { ...board, messageId }
  }

  private async refreshBoard() {
    const { board } = this.data
    if (!board?.dirty || this.options.now() < board.editedAt + BOARD_EDIT_MS) return
    board.dirty = false
    board.editedAt = this.options.now()
    await this.options.telegram.edit(this.options.chatId, board.messageId, this.boardText(board), this.joinButton())
  }

  private async closeBoard(note?: string) {
    const { board } = this.data
    if (!board) return
    this.data.board = null
    const text = note ? `${this.boardText(board)}\n\n${note}` : this.boardText(board)
    await this.options.telegram.edit(this.options.chatId, board.messageId, text)
  }

  private boardText({ header }: Board): string {
    const players = this.data.game?.players ?? []
    return [header, players.map((p, i) => `${i + 1}. ${tag(p)}`).join('\n')].filter(Boolean).join('\n\n')
  }

  private joinButton(): Button[] {
    const { botUsername, chatId } = this.options
    return [{ text: this.texts.lobby.join, url: joinLink(botUsername, chatId) }]
  }

  private async sayOnce(text: string, buttons?: Button[]) {
    const now = this.options.now()
    if (text === this.lastAnswer.text && now < this.lastAnswer.at + SAME_ANSWER_MS) return
    this.lastAnswer = { text, at: now }
    await this.sayInGroup(text, buttons)
  }

  private async sayInGroup(text: string, buttons?: Button[]): Promise<number | null> {
    const id = await this.options.telegram.send(this.options.chatId, text, buttons)
    if (this.data.talk && id !== null) this.data.talk.ownMessages++
    return id
  }
}

/** Groups that chose a tone before languages existed have it saved on its own. */
const upgrade = (data: RoomData & { tone?: Voice['tone'] }): RoomData => {
  const { tone, ...rest } = data
  // A match that was going on when these were added starts counting from here.
  if (rest.game) rest.game = { ...rest.game, voteOrder: rest.game.voteOrder ?? [], tally: rest.game.tally ?? newTally() }
  return tone ? { ...rest, voice: { ...rest.voice, tone } } : rest
}

/** In a basic group the ids are shared with the bot's other chats, so they count nothing useful. */
const isSupergroup = (chatId: string) => Number(chatId) < -1_000_000_000_000

const nameOf = (state: GameState, id: string) => state.players.find(p => p.id === id)?.name ?? 'Someone'
const fakeId = (name: string) => `fake_${name}`
const isFake = (id: string) => id.startsWith('fake_')

function uniqueName(name: string, { players }: GameState): string {
  let unique = name
  for (let i = 2; players.some(p => p.name === unique); i++) unique = `${name} ${i}`
  return unique
}

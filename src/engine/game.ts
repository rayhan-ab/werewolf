import {
  DAWN_MS,
  DISCUSSION_MS,
  EXTEND_GAP_MS,
  EXTEND_MS,
  LOBBY_MAX_MS,
  LOBBY_MS,
  MAX_MISSED_VOTES,
  MAX_PLAYERS,
  MIN_PLAYERS,
  NIGHT_MS,
  rolesFor,
  VOTE_MS
} from './config'
import type { Action, ErrorCode, GameEvent, GameState, Phase, Player, Rng, Step, Tally, Team } from './types'

const newPlayer = (id: string, name: string): Player => ({ id, name, role: null, alive: true, missedVotes: 0, removed: false })

export const newTally = (): Tally => ({ innocentsBurned: 0, ties: 0, votesWithoutBurn: 0, nightsForgotten: 0, nightsWithoutKill: 0 })

export function createGame(host: { id: string; name: string }, now: number): GameState {
  return {
    phase: 'lobby',
    phaseId: 1,
    round: 0,
    hostId: host.id,
    players: [newPlayer(host.id, host.name)],
    openedAt: now,
    extendedAt: null,
    deadline: now + LOBBY_MS,
    picks: {},
    lastProtected: {},
    doctorSaves: [],
    voteOrder: [],
    tally: newTally()
  }
}

/** Applies a player's action. The given state is never changed; on error it is returned as is. */
export function applyAction(current: GameState, action: Action, now: number, rng: Rng): Step {
  const state = structuredClone(current)
  const events: GameEvent[] = []
  const error = action.type === 'pick' ? pick(state, events, action, now) : lobbyAction(state, events, action, now, rng)
  return error ? { state: current, events: [], error } : { state, events }
}

/** Ends the current phase when its time is up. Safe to call twice: an old phaseId does nothing. */
export function expirePhase(current: GameState, phaseId: number, now: number, rng: Rng): Step {
  if (current.phaseId !== phaseId || current.deadline === null || now < current.deadline) {
    return { state: current, events: [], error: 'stale' }
  }
  const state = structuredClone(current)
  const events: GameEvent[] = []

  if (state.phase === 'lobby') {
    if (state.players.length >= MIN_PLAYERS) start(state, events, now, rng)
    else close(state, events, 'not-enough-players')
  } else if (state.phase === 'night') {
    resolveNight(state, events, now, rng)
  } else if (state.phase === 'discussion') {
    enter(state, 'vote', now + VOTE_MS)
    events.push({ type: 'vote' })
  } else if (state.phase === 'vote') {
    resolveVote(state, events, now)
  }
  return { state, events }
}

/** Who a player may pick right now. Empty when they have nothing to do. */
export function targetsFor(state: GameState, playerId: string): Player[] {
  const player = state.players.find(p => p.id === playerId)
  if (!player?.alive) return []
  const living = state.players.filter(p => p.alive)

  if (state.phase === 'vote') return living.filter(p => p.id !== playerId)
  if (state.phase !== 'night') return []
  if (player.role === 'werewolf') return living.filter(p => p.role !== 'werewolf')
  if (player.role === 'seer') return living.filter(p => p.id !== playerId)
  if (player.role === 'doctor') return living.filter(p => p.id !== state.lastProtected[playerId])
  return []
}

function lobbyAction(
  state: GameState,
  events: GameEvent[],
  action: Exclude<Action, { type: 'pick' }>,
  now: number,
  rng: Rng
): ErrorCode | undefined {
  if (state.phase !== 'lobby') return 'wrong-phase'
  const joined = state.players.some(p => p.id === action.playerId)

  if (action.type === 'join') {
    if (joined) return 'already-joined'
    state.players.push(newPlayer(action.playerId, action.name))
    events.push({ type: 'joined', playerId: action.playerId, count: state.players.length })
    if (state.players.length === MAX_PLAYERS) start(state, events, now, rng)
    return
  }

  if (!joined) return 'not-joined'

  if (action.type === 'leave') {
    state.players = state.players.filter(p => p.id !== action.playerId)
    events.push({ type: 'left', playerId: action.playerId, count: state.players.length })
    const next = state.players[0]
    if (!next) {
      close(state, events, 'empty')
    } else if (state.hostId === action.playerId) {
      state.hostId = next.id
      events.push({ type: 'host-changed', playerId: next.id })
    }
    return
  }

  if (action.type === 'extend') {
    const limit = state.openedAt + LOBBY_MAX_MS
    if (state.deadline === null || state.deadline >= limit) return 'max-extended'
    if (state.extendedAt !== null && now < state.extendedAt + EXTEND_GAP_MS) return 'extended-too-soon'
    state.extendedAt = now
    state.deadline = Math.min(state.deadline + EXTEND_MS, limit)
    events.push({ type: 'extended', deadline: state.deadline })
    return
  }

  if (state.hostId !== action.playerId) return 'not-host'

  if (action.type === 'cancel') {
    close(state, events, 'cancelled')
    return
  }

  if (state.players.length < MIN_PLAYERS) return 'not-enough-players'
  start(state, events, now, rng)
}

function pick(
  state: GameState,
  events: GameEvent[],
  action: Extract<Action, { type: 'pick' }>,
  now: number
): ErrorCode | undefined {
  if (action.phaseId !== state.phaseId) return 'stale'
  if (state.phase !== 'night' && state.phase !== 'vote') return 'wrong-phase'

  const player = state.players.find(p => p.id === action.playerId)
  if (!player) return 'not-joined'
  if (!player.alive) return 'dead'
  if (state.phase === 'night' && player.role === 'villager') return 'no-night-action'

  const { targetId } = action
  if (targetId === null) {
    if (state.phase === 'night') return 'invalid-target'
  } else if (!targetsFor(state, player.id).some(p => p.id === targetId)) {
    return player.role === 'doctor' && state.phase === 'night' && state.lastProtected[player.id] === targetId
      ? 'same-protection'
      : 'invalid-target'
  }

  const before = state.picks[player.id]
  state.picks[player.id] = targetId

  if (state.phase === 'vote') {
    if (before !== targetId) state.voteOrder = [...state.voteOrder.filter(id => id !== player.id), player.id]
    if (before !== targetId) events.push({ type: 'voted', playerId: player.id, targetId, changed: before !== undefined })
    if (state.players.every(p => !p.alive || p.id in state.picks)) resolveVote(state, events, now)
    return
  }

  if (player.role === 'werewolf' && targetId !== null) {
    const notifyIds = state.players.filter(p => p.alive && p.role === 'werewolf' && p.id !== player.id).map(p => p.id)
    events.push({ type: 'wolf-picked', playerId: player.id, targetId, notifyIds })
  }
  // Picks can still change until dawn, but changing one never makes the night longer.
  if (state.players.every(p => !p.alive || p.role === 'villager' || p.id in state.picks)) {
    state.deadline = Math.min(state.deadline ?? Infinity, now + DAWN_MS)
  }
}

function enter(state: GameState, phase: Phase, deadline: number | null) {
  state.phase = phase
  state.phaseId += 1
  state.deadline = deadline
  state.picks = {}
  state.voteOrder = []
}

function close(state: GameState, events: GameEvent[], reason: Extract<GameEvent, { type: 'closed' }>['reason']) {
  enter(state, 'ended', null)
  events.push({ type: 'closed', reason })
}

function start(state: GameState, events: GameEvent[], now: number, rng: Rng) {
  const roles = shuffle(rolesFor(state.players.length), rng)
  state.players.forEach((player, i) => {
    player.role = roles[i]!
  })
  events.push({ type: 'started' })

  const wolves = state.players.filter(p => p.role === 'werewolf').map(p => p.id)
  for (const player of state.players) {
    const packIds = player.role === 'werewolf' ? wolves.filter(id => id !== player.id) : []
    events.push({ type: 'role', playerId: player.id, role: player.role!, packIds })
  }
  startNight(state, events, now)
}

function startNight(state: GameState, events: GameEvent[], now: number) {
  state.round += 1
  enter(state, 'night', now + NIGHT_MS)
  events.push({ type: 'night', round: state.round })
}

function resolveNight(state: GameState, events: GameEvent[], now: number, rng: Rng) {
  const living = state.players.filter(p => p.alive)
  const pickOf = (player: Player) => state.picks[player.id] ?? null

  const wolves = living.filter(p => p.role === 'werewolf')
  const wolfPicks = wolves.map(pickOf)
  const top = mostPicked(wolfPicks.filter(id => id !== null))
  const targetId = top.length ? top[Math.floor(rng() * top.length)]! : null
  if (targetId !== null && top.length > 1) events.push({ type: 'wolves-split', targetId, notifyIds: wolves.map(p => p.id) })

  const doctors = living.filter(p => p.role === 'doctor')
  const savers = doctors.filter(d => targetId !== null && pickOf(d) === targetId)
  state.lastProtected = {}
  for (const doctor of doctors) {
    const protectedId = pickOf(doctor)
    if (protectedId !== null) state.lastProtected[doctor.id] = protectedId
  }

  for (const seer of living.filter(p => p.role === 'seer')) {
    const seenId = pickOf(seer)
    if (seenId === null) continue
    const role = state.players.find(p => p.id === seenId)!.role!
    events.push({ type: 'seer-result', playerId: seer.id, targetId: seenId, role })
  }

  if (targetId === null || savers.length) {
    state.tally.nightsWithoutKill++
    if (targetId === null) state.tally.nightsForgotten++
    for (const doctor of savers) if (!state.doctorSaves.includes(doctor.id)) state.doctorSaves.push(doctor.id)
    events.push({ type: 'nobody-killed', saved: savers.length > 0 })
  } else {
    const victim = living.find(p => p.id === targetId)!
    victim.alive = false
    events.push({ type: 'killed', playerId: victim.id, role: victim.role! })
  }

  if (finishIfWon(state, events)) return
  enter(state, 'discussion', now + DISCUSSION_MS)
  events.push({ type: 'discussion' })
}

function resolveVote(state: GameState, events: GameEvent[], now: number) {
  const living = state.players.filter(p => p.alive)
  const votes = living.filter(p => p.id in state.picks).map(p => state.picks[p.id] ?? null)
  // "Burn nobody" competes as a candidate, so a tie with it also burns nobody.
  const top = mostPicked(votes)
  const burnedId = top.length === 1 ? top[0]! : null

  if (burnedId === null) {
    const reason = !votes.length ? 'no-votes' : top.length === 1 ? 'chosen' : 'tie'
    state.tally.votesWithoutBurn++
    if (reason === 'tie') state.tally.ties++
    events.push({ type: 'nobody-burned', reason })
  } else {
    const burned = living.find(p => p.id === burnedId)!
    burned.alive = false
    if (burned.role !== 'werewolf') state.tally.innocentsBurned++
    const firstVoterId = state.voteOrder.find(id => state.picks[id] === burnedId)!
    events.push({ type: 'burned', playerId: burned.id, role: burned.role!, firstVoterId })
  }

  for (const player of living) {
    player.missedVotes = player.id in state.picks ? 0 : player.missedVotes + 1
    if (!player.alive || player.missedVotes < MAX_MISSED_VOTES) continue
    player.alive = false
    player.removed = true
    events.push({ type: 'removed', playerId: player.id, role: player.role! })
  }

  if (finishIfWon(state, events)) return
  startNight(state, events, now)
}

function finishIfWon(state: GameState, events: GameEvent[]): boolean {
  const living = state.players.filter(p => p.alive)
  const wolves = living.filter(p => p.role === 'werewolf').length
  if (wolves > 0 && wolves < living.length - wolves) return false

  // Everyone gone means the group walked away, so nobody gets the win.
  const winner: Team | null = living.length === 0 ? null : wolves === 0 ? 'village' : 'wolves'
  const flawless = winner === 'wolves' && state.players.every(p => p.role !== 'werewolf' || p.alive)

  enter(state, 'ended', null)
  events.push({
    type: 'ended',
    winner,
    results: state.players.map(p => {
      const team: Team = p.role === 'werewolf' ? 'wolves' : 'village'
      const won = team === winner && !p.removed
      return {
        playerId: p.id,
        role: p.role!,
        won,
        removed: p.removed,
        doctorSave: state.doctorSaves.includes(p.id),
        flawlessPack: won && flawless && team === 'wolves'
      }
    })
  })
  return true
}

function mostPicked<T>(picks: T[]): T[] {
  const counts = new Map<T, number>()
  for (const id of picks) counts.set(id, (counts.get(id) ?? 0) + 1)
  const max = Math.max(0, ...counts.values())
  return [...counts].filter(([, count]) => count === max).map(([id]) => id)
}

function shuffle<T>(items: T[], rng: Rng): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}

import { EXTEND_MS, LOBBY_MAX_MS, LOBBY_MS, MAX_PLAYERS, MIN_PLAYERS, NIGHT_MS, rolesFor } from './config'
import type { Action, ErrorCode, GameEvent, GameState, Phase, Player, Rng, Step } from './types'

const newPlayer = (id: string, name: string): Player => ({ id, name, role: null, alive: true, missedVotes: 0, removed: false })

export function createGame(host: { id: string; name: string }, now: number): GameState {
  return {
    phase: 'lobby',
    phaseId: 1,
    round: 0,
    hostId: host.id,
    players: [newPlayer(host.id, host.name)],
    openedAt: now,
    deadline: now + LOBBY_MS,
    picks: {},
    lastProtected: {},
    doctorSaves: []
  }
}

/** Applies a player's action. The given state is never changed; on error it is returned as is. */
export function applyAction(current: GameState, action: Action, now: number, rng: Rng): Step {
  const state = structuredClone(current)
  const events: GameEvent[] = []
  const error = action.type === 'pick' ? 'wrong-phase' : lobbyAction(state, events, action, now, rng)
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
  }
  return { state, events }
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

function enter(state: GameState, phase: Phase, deadline: number | null) {
  state.phase = phase
  state.phaseId += 1
  state.deadline = deadline
  state.picks = {}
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

function shuffle<T>(items: T[], rng: Rng): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}

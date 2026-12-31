export type Role = 'villager' | 'werewolf' | 'seer' | 'doctor'
export type Team = 'village' | 'wolves'
export type Phase = 'lobby' | 'night' | 'discussion' | 'vote' | 'ended'

export interface Player {
  id: string
  name: string
  role: Role | null
  alive: boolean
  missedVotes: number
  removed: boolean
}

export interface GameState {
  phase: Phase
  /** Goes up on every phase change. Buttons and timers carry it, so late ones can be rejected. */
  phaseId: number
  round: number
  hostId: string
  players: Player[]
  openedAt: number
  /** When the lobby last got more time. */
  extendedAt: number | null
  /** When the current phase ends, in epoch milliseconds. Null once the game is over. */
  deadline: number | null
  /** Living night actors and voters mapped to their pick. A null vote means "burn nobody". */
  picks: Record<string, string | null>
  /** Doctor id mapped to the player they protected last night. */
  lastProtected: Record<string, string>
  doctorSaves: string[]
  /** Who voted, in the order of their current vote. */
  voteOrder: string[]
  tally: Tally
}

/** What went wrong so far in a match. The bot only complains about things it has counted. */
export interface Tally {
  innocentsBurned: number
  ties: number
  /** Votes where nobody was burned, ties included. */
  votesWithoutBurn: number
  /** Nights when no wolf picked anyone. */
  nightsForgotten: number
  /** Nights when nobody died, saves by a Doctor included. */
  nightsWithoutKill: number
}

export type Action =
  | { type: 'join'; playerId: string; name: string }
  | { type: 'leave'; playerId: string }
  | { type: 'extend'; playerId: string }
  | { type: 'start'; playerId: string }
  | { type: 'cancel'; playerId: string }
  | { type: 'pick'; playerId: string; phaseId: number; targetId: string | null }

export type ErrorCode =
  | 'wrong-phase'
  | 'stale'
  | 'already-joined'
  | 'not-joined'
  | 'not-host'
  | 'not-enough-players'
  | 'max-extended'
  | 'extended-too-soon'
  | 'dead'
  | 'no-night-action'
  | 'invalid-target'
  | 'same-protection'

export interface PlayerResult {
  playerId: string
  role: Role
  won: boolean
  removed: boolean
  doctorSave: boolean
  /** Won as a wolf with every wolf still alive. */
  flawlessPack: boolean
}

export type GameEvent =
  | { type: 'joined'; playerId: string; count: number }
  | { type: 'left'; playerId: string; count: number }
  | { type: 'host-changed'; playerId: string }
  | { type: 'extended'; deadline: number }
  | { type: 'closed'; reason: 'cancelled' | 'not-enough-players' | 'empty' }
  | { type: 'started' }
  | { type: 'role'; playerId: string; role: Role; packIds: string[] }
  | { type: 'night'; round: number }
  | { type: 'wolf-picked'; playerId: string; targetId: string; notifyIds: string[] }
  | { type: 'wolves-split'; targetId: string; notifyIds: string[] }
  | { type: 'seer-result'; playerId: string; targetId: string; role: Role }
  | { type: 'killed'; playerId: string; role: Role }
  | { type: 'nobody-killed'; saved: boolean }
  | { type: 'discussion' }
  | { type: 'vote' }
  | { type: 'voted'; playerId: string; targetId: string | null; changed: boolean }
  | { type: 'burned'; playerId: string; role: Role; firstVoterId: string }
  | { type: 'nobody-burned'; reason: 'tie' | 'chosen' | 'no-votes' }
  | { type: 'removed'; playerId: string; role: Role }
  | { type: 'ended'; winner: Team | null; results: PlayerResult[] }

export interface Step {
  state: GameState
  events: GameEvent[]
  error?: ErrorCode
}

/** Returns a number from 0 up to, but not including, 1. */
export type Rng = () => number

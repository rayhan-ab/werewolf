import { applyAction, createGame, expirePhase, targetsFor } from './game'
import type { GameEvent, GameState, Rng, Step } from './types'

export function seededRng(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface MatchOptions {
  names: string[]
  rng: Rng
  /** Chance from 0 to 1 that a fake player ignores their turn. */
  afkChance?: number
  onStep?: (state: GameState, events: GameEvent[]) => void
}

/** Plays a whole match with fake players who pick at random. Time is simulated, so it finishes instantly. */
export function playFakeMatch({ names, rng, afkChance = 0, onStep }: MatchOptions): GameState {
  let now = 0
  let state = createGame({ id: 'p0', name: names[0]! }, now)
  const take = (step: Step) => {
    if (step.error) throw new Error(`Fake player made an illegal move: ${step.error}`)
    state = step.state
    onStep?.(state, step.events)
  }

  names.slice(1).forEach((name, i) => take(applyAction(state, { type: 'join', playerId: `p${i + 1}`, name }, now, rng)))
  if (state.phase === 'lobby') take(applyAction(state, { type: 'start', playerId: 'p0' }, now, rng))

  while (state.phase !== 'ended') {
    const { phaseId } = state
    for (const { id } of state.players) {
      const targets = targetsFor(state, id)
      if (state.phaseId !== phaseId || !targets.length || rng() < afkChance) continue
      const targetId = targets[Math.floor(rng() * targets.length)]!.id
      take(applyAction(state, { type: 'pick', playerId: id, phaseId, targetId }, now, rng))
    }
    if (state.phaseId === phaseId && state.deadline !== null) {
      now = state.deadline
      take(expirePhase(state, phaseId, now, rng))
    }
  }
  return state
}

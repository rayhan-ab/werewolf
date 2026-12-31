import { expect } from 'vitest'
import { DAWN_MS } from '../src/engine/config'
import { applyAction, createGame, expirePhase } from '../src/engine/game'
import type { Action, GameEvent, GameState, Role, Step } from '../src/engine/types'

export const first = () => 0

export function ok(step: Step): Step {
  expect(step.error).toBeUndefined()
  return step
}

export function lobby(count: number): GameState {
  let state = createGame({ id: 'p0', name: 'P0' }, 0)
  for (let i = 1; i < count; i++) state = ok(applyAction(state, { type: 'join', playerId: `p${i}`, name: `P${i}` }, 0, first)).state
  return state
}

/** A started match on night 1, where player p<i> has roles[i]. */
export function night(roles: Role[]): GameState {
  const state = ok(applyAction(lobby(roles.length), { type: 'start', playerId: 'p0' }, 0, first)).state
  roles.forEach((role, i) => (state.players[i]!.role = role))
  return state
}

/** Applies picks as [player number, target number or null] in the current phase. */
export function picks(state: GameState, list: [number, number | null][]): Step {
  let step: Step = { state, events: [] }
  const events: GameEvent[] = []
  const { phaseId } = state
  for (const [player, target] of list) {
    const action: Action = { type: 'pick', playerId: `p${player}`, phaseId, targetId: target === null ? null : `p${target}` }
    step = ok(applyAction(step.state, action, 0, first))
    events.push(...step.events)
  }
  // Once everyone has picked, a night still waits a moment before the morning.
  if (step.state.phase === 'night' && step.state.phaseId === phaseId && step.state.deadline === DAWN_MS) {
    step = expire(step.state)
    events.push(...step.events)
  }
  return { state: step.state, events }
}

export const expire = (state: GameState) => ok(expirePhase(state, state.phaseId, state.deadline!, first))
export const types = (step: Step) => step.events.map(e => e.type)
export const find = <T extends GameEvent['type']>(step: Step, type: T) => step.events.find(e => e.type === type) as Extract<GameEvent, { type: T }> | undefined

export const FIVE: Role[] = ['werewolf', 'seer', 'doctor', 'villager', 'villager']
export const SEVEN: Role[] = ['werewolf', 'werewolf', 'seer', 'doctor', 'villager', 'villager', 'villager']

import { describe, expect, it } from 'vitest'
import { applyAction } from '../src/engine/game'
import type { Role, Step } from '../src/engine/types'
import { expire, find, first, FIVE, night, picks, types } from './helpers'

describe('vote', () => {
  const voting = (roles: Role[]) => expire(expire(night(roles)).state).state

  it('burns the player with the most votes', () => {
    const step = picks(voting(FIVE), [[0, 3], [1, 3], [2, 3], [3, 0], [4, 0]])
    expect(find(step, 'burned')?.playerId).toBe('p3')
    expect(step.state.phase).toBe('night')
  })

  it('burns nobody on a tie, including a tie with "nobody"', () => {
    expect(types(picks(voting(FIVE), [[0, 3], [1, 3], [2, null], [3, 0], [4, 0]]))).toContain('nobody-burned')
    expect(types(picks(voting(FIVE), [[0, 3], [1, 3], [2, null], [3, null], [4, 0]]))).toContain('nobody-burned')
  })

  it('removes a player after two missed votes in a row, and a vote in between resets the count', () => {
    const others: [number, number | null][] = [[0, null], [1, null], [2, null], [3, null]]
    let step = expire(picks(voting(FIVE), others).state)
    expect(types(step)).not.toContain('removed')
    step = expire(picks(expire(expire(step.state).state).state, others).state)
    expect(find(step, 'removed')?.playerId).toBe('p4')

    step = expire(picks(voting(FIVE), others).state)
    step = picks(expire(expire(step.state).state).state, [...others, [4, null]])
    step = expire(picks(expire(expire(step.state).state).state, others).state)
    expect(types(step)).not.toContain('removed')
  })

  it('rejects dead players and buttons from an old phase', () => {
    let state = picks(night(FIVE), [[0, 3], [1, 0], [2, 4]]).state
    const oldPhase = state.phaseId
    state = expire(state).state
    expect(applyAction(state, { type: 'pick', playerId: 'p3', phaseId: state.phaseId, targetId: 'p0' }, 0, first).error).toBe('dead')
    expect(applyAction(state, { type: 'pick', playerId: 'p1', phaseId: oldPhase, targetId: 'p0' }, 0, first).error).toBe('stale')
  })
})

describe('ending', () => {
  it('gives the village the win when the last wolf burns, dead teammates included', () => {
    let state = picks(night(FIVE), [[0, 3], [1, 0], [2, 4]]).state
    state = expire(state).state
    const results = find(picks(state, [[0, 1], [1, 0], [2, 0], [4, 0]]), 'ended')!
    expect(results.winner).toBe('village')
    expect(results.results.filter(r => r.won).map(r => r.playerId)).toEqual(['p1', 'p2', 'p3', 'p4'])
  })

  it('gives wolves the win at equal numbers, and marks a flawless pack', () => {
    const state = expire(picks(night(['werewolf', 'seer', 'villager', 'villager']), [[0, 1], [1, 0]]).state).state
    const ended = find(picks(state, [[0, 2], [2, 0], [3, 2]]), 'ended')!
    expect(ended.winner).toBe('wolves')
    expect(ended.results.filter(r => r.flawlessPack).map(r => r.playerId)).toEqual(['p0'])
  })

  it('has no winner when everyone stops playing', () => {
    let step: Step = { state: night(FIVE), events: [] }
    while (step.state.phase !== 'ended') step = expire(step.state)
    expect(find(step, 'ended')?.winner).toBeNull()
    expect(find(step, 'ended')?.results.some(r => r.won)).toBe(false)
  })
})

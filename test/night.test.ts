import { describe, expect, it } from 'vitest'
import { applyAction, expirePhase, targetsFor } from '../src/engine/game'
import type { Action, GameState } from '../src/engine/types'
import { expire, find, first, FIVE, night, ok, picks, SEVEN, types } from './helpers'

describe('night', () => {
  it('ends early once every role has picked, and kills the target', () => {
    const step = picks(night(FIVE), [[0, 3], [1, 0], [2, 4]])
    expect(find(step, 'killed')).toMatchObject({ playerId: 'p3', role: 'villager' })
    expect(types(step)).not.toContain('wolves-split')
    expect(find(step, 'seer-result')).toMatchObject({ targetId: 'p0', role: 'werewolf' })
    expect(step.state.phase).toBe('discussion')
  })

  it('waits 5 seconds after the last pick, and a changed pick does not add time', () => {
    const state = night(FIVE)
    const pick = (from: GameState, playerId: string, targetId: string, now: number) =>
      ok(applyAction(from, { type: 'pick', playerId, phaseId: state.phaseId, targetId }, now, first)).state

    let after = pick(pick(state, 'p0', 'p3', 1000), 'p1', 'p0', 2000)
    expect(after.deadline).toBe(state.deadline)
    after = pick(after, 'p2', 'p4', 3000)
    expect(after).toMatchObject({ phase: 'night', deadline: 8000 })
    after = pick(after, 'p0', 'p4', 6000)
    expect(after.deadline).toBe(8000)
    expect(find(ok(expirePhase(after, state.phaseId, 8000, first)), 'nobody-killed')?.saved).toBe(true)
  })

  it('kills nobody when the doctor protects the target', () => {
    const step = picks(night(FIVE), [[0, 3], [1, 0], [2, 3]])
    expect(find(step, 'nobody-killed')?.saved).toBe(true)
    expect(step.state.doctorSaves).toEqual(['p2'])
  })

  it('kills nobody when the wolves sleep', () => {
    expect(find(expire(night(FIVE)), 'nobody-killed')?.saved).toBe(false)
  })

  it('still tells the seer the result on the night they die', () => {
    const step = picks(night(FIVE), [[0, 1], [1, 0], [2, 4]])
    expect(types(step)).toEqual(expect.arrayContaining(['seer-result', 'killed']))
  })

  it('stops the doctor protecting the same player twice in a row, but allows it later', () => {
    let state = picks(night(FIVE), [[0, 3], [1, 0], [2, 3]]).state
    state = expire(expire(state).state).state
    const again: Action = { type: 'pick', playerId: 'p2', phaseId: state.phaseId, targetId: 'p3' }
    expect(applyAction(state, again, 0, first).error).toBe('same-protection')

    state = expire(state).state
    state = picks(expire(state).state, [[0, null], [1, null], [2, null], [3, null], [4, null]]).state
    expect(targetsFor(state, 'p2').map(p => p.id)).toContain('p3')
  })

  it('breaks a wolf tie randomly and tells the other wolf about each pick', () => {
    const tie = (rng: () => number) => {
      const state = night(SEVEN)
      const { phaseId } = state
      let step = ok(applyAction(state, { type: 'pick', playerId: 'p0', phaseId, targetId: 'p4' }, 0, rng))
      expect(find(step, 'wolf-picked')?.notifyIds).toEqual(['p1'])
      step = ok(applyAction(step.state, { type: 'pick', playerId: 'p1', phaseId, targetId: 'p5' }, 0, rng))
      const dawn = ok(expirePhase(step.state, phaseId, step.state.deadline!, rng))
      const victim = find(dawn, 'killed')?.playerId
      expect(find(dawn, 'wolves-split')).toMatchObject({ targetId: victim, notifyIds: ['p0', 'p1'] })
      return victim
    }
    expect(tie(() => 0)).toBe('p4')
    expect(tie(() => 0.99)).toBe('p5')
  })

  it('rejects villagers, wolves eating wolves, and an empty pick', () => {
    const state = night(SEVEN)
    const attempt = (playerId: string, targetId: string | null) =>
      applyAction(state, { type: 'pick', playerId, phaseId: state.phaseId, targetId }, 0, first).error
    expect(attempt('p4', 'p0')).toBe('no-night-action')
    expect(attempt('p0', 'p1')).toBe('invalid-target')
    expect(attempt('p0', null)).toBe('invalid-target')
    expect(attempt('nobody', 'p1')).toBe('not-joined')
  })

  it('ignores a timer that fires twice', () => {
    const state = night(FIVE)
    const next = expire(state).state
    expect(expirePhase(next, state.phaseId, state.deadline!, first)).toMatchObject({ state: next, events: [], error: 'stale' })
  })
})

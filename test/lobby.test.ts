import { describe, expect, it } from 'vitest'
import { applyAction } from '../src/engine/game'
import { expire, find, first, FIVE, lobby, night, ok } from './helpers'

describe('lobby', () => {
  it('starts when the countdown ends with 4 players, and closes with 3', () => {
    expect(expire(lobby(4)).state.phase).toBe('night')
    expect(find(expire(lobby(3)), 'closed')?.reason).toBe('not-enough-players')
  })

  it('starts by itself at 12 players', () => {
    expect(lobby(12).phase).toBe('night')
  })

  it('extends by 30 seconds, up to 5 minutes in total', () => {
    let state = lobby(2)
    const before = state.deadline!
    state = ok(applyAction(state, { type: 'extend', playerId: 'p1' }, 0, first)).state
    expect(state.deadline).toBe(before + 30_000)
    for (let i = 0; i < 5; i++) state = ok(applyAction(state, { type: 'extend', playerId: 'p1' }, 0, first)).state
    expect(state.deadline).toBe(300_000)
    expect(applyAction(state, { type: 'extend', playerId: 'p1' }, 0, first).error).toBe('max-extended')
  })

  it('lets only the host start or cancel, and needs 4 players to start', () => {
    expect(applyAction(lobby(4), { type: 'start', playerId: 'p1' }, 0, first).error).toBe('not-host')
    expect(applyAction(lobby(4), { type: 'cancel', playerId: 'p1' }, 0, first).error).toBe('not-host')
    expect(applyAction(lobby(3), { type: 'start', playerId: 'p0' }, 0, first).error).toBe('not-enough-players')
    expect(find(ok(applyAction(lobby(3), { type: 'cancel', playerId: 'p0' }, 0, first)), 'closed')?.reason).toBe('cancelled')
  })

  it('passes the host on when the host leaves, and closes when empty', () => {
    const step = ok(applyAction(lobby(2), { type: 'leave', playerId: 'p0' }, 0, first))
    expect(step.state.hostId).toBe('p1')
    expect(find(ok(applyAction(step.state, { type: 'leave', playerId: 'p1' }, 0, first)), 'closed')?.reason).toBe('empty')
  })

  it('rejects joining twice or after the start', () => {
    expect(applyAction(lobby(2), { type: 'join', playerId: 'p1', name: 'P1' }, 0, first).error).toBe('already-joined')
    expect(applyAction(night(FIVE), { type: 'join', playerId: 'x', name: 'X' }, 0, first).error).toBe('wrong-phase')
  })
})

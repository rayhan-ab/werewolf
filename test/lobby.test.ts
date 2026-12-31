import { describe, expect, it } from 'vitest'
import { applyAction } from '../src/engine/game'
import type { GameState } from '../src/engine/types'
import { expire, find, first, FIVE, lobby, night, ok } from './helpers'

describe('lobby', () => {
  it('starts when the countdown ends with 4 players, and closes with 3', () => {
    expect(expire(lobby(4)).state.phase).toBe('night')
    expect(find(expire(lobby(3)), 'closed')?.reason).toBe('not-enough-players')
  })

  it('starts by itself at 12 players', () => {
    expect(lobby(12).phase).toBe('night')
  })

  it('extends by 30 seconds, up to 5 minutes in total, with 20 seconds in between', () => {
    const extend = (state: GameState, now: number, playerId = 'p1') => applyAction(state, { type: 'extend', playerId }, now, first)
    let state = ok(extend(lobby(2), 0)).state
    expect(state.deadline).toBe(150_000)
    expect(extend(state, 19_999, 'p0').error).toBe('extended-too-soon')

    for (let now = 20_000; now <= 100_000; now += 20_000) state = ok(extend(state, now)).state
    expect(state.deadline).toBe(300_000)
    expect(extend(state, 120_000).error).toBe('max-extended')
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

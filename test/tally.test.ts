import { describe, expect, it } from 'vitest'
import { applyAction } from '../src/engine/game'
import type { GameEvent } from '../src/engine/types'
import { expire, find, first, FIVE, night, picks } from './helpers'

describe('what went wrong', () => {
  const voting = () => expire(expire(night(FIVE)).state).state

  it('counts innocent players, votes without a result and nights without a kill', () => {
    let step = picks(voting(), [[0, 3], [1, 3], [2, 3], [3, 0], [4, 0]])
    expect(step.state.tally).toEqual({ innocentsBurned: 1, ties: 0, votesWithoutBurn: 0, nightsForgotten: 1, nightsWithoutKill: 1 })
    step = picks(step.state, [[0, 4], [1, 0], [2, 4]])
    expect(step.state.tally).toMatchObject({ nightsForgotten: 1, nightsWithoutKill: 2 })
    step = picks(expire(step.state).state, [[0, 1], [1, 0], [2, 1], [4, 0]])
    expect(step.state.tally).toMatchObject({ innocentsBurned: 1, ties: 1, votesWithoutBurn: 1 })
  })

  it('knows why nobody was burned', () => {
    expect(find(picks(voting(), [[0, 3], [1, 0], [2, null], [3, null], [4, null]]), 'nobody-burned')?.reason).toBe('chosen')
    expect(find(picks(voting(), [[0, 3], [1, 3], [2, null], [3, null], [4, 0]]), 'nobody-burned')?.reason).toBe('tie')
    expect(find(expire(voting()), 'nobody-burned')?.reason).toBe('no-votes')
  })

  it('names the first voter who still stands by it, also when ids look like numbers', () => {
    const state = voting()
    state.players.forEach((p, i) => (p.id = String(50 - i)))
    let step = { state, events: [] as GameEvent[] }
    for (const [player, target] of [[4, 3], [2, 3], [1, 3], [4, 0], [4, 3], [0, 3], [3, 0]] as const) {
      const action = { type: 'pick', playerId: String(50 - player), phaseId: state.phaseId, targetId: String(50 - target) } as const
      step = applyAction(step.state, action, 0, first)
    }
    expect(find(step, 'burned')).toMatchObject({ playerId: '47', firstVoterId: '48' })
  })
})

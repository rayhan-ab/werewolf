import { describe, expect, it } from 'vitest'
import { playFakeMatch, seededRng } from '../src/engine/fakePlayers'
import type { GameEvent, Step } from '../src/engine/types'
import { find } from './helpers'

describe('fake matches', () => {
  it.each([4, 5, 6, 7, 8, 9, 10, 11, 12])('200 random matches with %i players all finish with a consistent result', count => {
    for (let seed = 0; seed < 200; seed++) {
      let ended: Extract<GameEvent, { type: 'ended' }> | undefined
      const state = playFakeMatch({
        names: Array.from({ length: count }, (_, i) => `P${i}`),
        rng: seededRng(seed * 31 + count),
        afkChance: seed % 2 ? 0.3 : 0,
        onStep: (_, events) => (ended = find({ events } as Step, 'ended') ?? ended)
      })
      const wolves = state.players.filter(p => p.alive && p.role === 'werewolf').length
      const village = state.players.filter(p => p.alive && p.role !== 'werewolf').length
      expect(ended).toBeDefined()
      if (ended!.winner === 'village') expect(wolves).toBe(0)
      if (ended!.winner === 'wolves') expect(wolves).toBeGreaterThanOrEqual(Math.max(1, village))
      if (ended!.winner === null) expect(wolves + village).toBe(0)
    }
  })
})

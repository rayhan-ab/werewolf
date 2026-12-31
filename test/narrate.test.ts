import { describe, expect, it } from 'vitest'
import { newTally } from '../src/engine/game'
import type { GameEvent, GameState, PlayerResult, Tally, Team } from '../src/engine/types'
import { narrate } from '../src/text/narrate'
import { textsFor } from '../src/text/texts'
import { FIVE, night } from './helpers'

const rude = textsFor({ language: 'en', tone: 'rude' })
const polite = textsFor({ language: 'en', tone: 'polite' })

/** Everything the group could read for this event, whatever the dice say. */
function versions(event: GameEvent, state: GameState, texts = rude): Set<string> {
  const rolls = [0, 0.3, 0.6, 0.99]
  const said = new Set<string>()
  for (const a of rolls) for (const b of rolls) for (const c of rolls) {
    const dice = [a, b, c]
    said.add(narrate(event, state, texts, () => dice.shift() ?? 0)[0]!.text)
  }
  return said
}
const withTally = (tally: Partial<Tally>): GameState => ({ ...night(FIVE), tally: { ...newTally(), ...tally } })
const plain = (lines: readonly string[], values: Record<string, string | number> = {}) => new Set(lines.map(line => line.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]))))

describe('lines that fit what happened', () => {
  const burned: GameEvent = { type: 'burned', playerId: 'p3', role: 'villager', firstVoterId: 'p1' }
  const values = { name: 'P3', role: 'Villager', count: 3 }

  it('loses patience with every innocent player', () => {
    const [once, twice] = [1, 2].map(innocentsBurned => [...versions(burned, withTally({ innocentsBurned }))])
    const startsWith = (lines: readonly string[]) => (text: string) => [...plain(lines, values)].some(line => text.startsWith(line))
    expect(once!.every(startsWith(rude.lines.burnedVillage))).toBe(true)
    expect(twice!.every(startsWith(rude.lines.burnedVillageAgain))).toBe(true)
    expect(versions(burned, withTally({ innocentsBurned: 3 }))).toEqual(plain(rude.lines.burnedVillageFedUp, values))
  })

  it('sometimes names the first voter, but never when polite', () => {
    const state = withTally({ innocentsBurned: 1 })
    expect([...versions(burned, state)].some(text => text.includes('P1'))).toBe(true)
    expect([...versions(burned, state)].some(text => !text.includes('P1'))).toBe(true)
    expect([...versions(burned, state, polite)].some(text => text.includes('P1'))).toBe(false)
  })

  it('says "again" only when it happened before', () => {
    const tie: GameEvent = { type: 'nobody-burned', reason: 'tie' }
    expect(versions(tie, withTally({ ties: 1, votesWithoutBurn: 3 }))).toEqual(plain(rude.lines.tie))
    expect(versions(tie, withTally({ ties: 2 }))).toEqual(plain(rude.lines.tieAgain))
    const quietNight: GameEvent = { type: 'nobody-killed', saved: false }
    expect(versions(quietNight, withTally({ nightsForgotten: 2 }))).toEqual(plain(rude.lines.nobodyKilledAgain))
    expect(versions({ type: 'nobody-killed', saved: true }, withTally({ nightsWithoutKill: 2 }))).toEqual(plain(rude.lines.savedAgain))
  })

  it('says everyone is alive only when they are', () => {
    const event: GameEvent = { type: 'nobody-killed', saved: false }
    const state = withTally({ nightsForgotten: 1, nightsWithoutKill: 1 })
    expect(versions(event, state)).toEqual(plain([...rude.lines.nobodyKilled, ...rude.lines.everyoneAlive]))
    state.players[4]!.alive = false
    expect(versions(event, state)).toEqual(plain(rude.lines.nobodyKilled))
  })

  it.each<[Team | null, Partial<Tally>, keyof typeof rude.lines, number?]>([
    ['village', {}, 'villageWinsClean'],
    ['village', { innocentsBurned: 1, votesWithoutBurn: 1 }, 'villageWins'],
    ['village', { innocentsBurned: 3, votesWithoutBurn: 2 }, 'villageWinsAfterBurning', 3],
    ['village', { innocentsBurned: 1, votesWithoutBurn: 2 }, 'villageWinsAfterNoBurns', 2],
    ['wolves', { innocentsBurned: 1, nightsWithoutKill: 1 }, 'wolvesWin'],
    ['wolves', { innocentsBurned: 2 }, 'wolvesWinHelped', 2],
    ['wolves', { innocentsBurned: 2, nightsWithoutKill: 3 }, 'wolvesWinHungry', 3],
    [null, { votesWithoutBurn: 2, nightsWithoutKill: 2 }, 'abandoned']
  ])('ends a match won by %s after %o with %s', (winner, tally, key, count) => {
    const said = versions({ type: 'ended', winner, results: [] }, withTally(tally))
    expect(new Set([...said].map(text => text.trim()))).toEqual(plain(rude.lines[key], { count: count ?? '' }))
  })

  it('does not praise the village when a wolf was removed for not playing', () => {
    const wolf: PlayerResult = { playerId: 'p0', role: 'werewolf', won: false, removed: true, doctorSave: false, flawlessPack: false }
    const said = versions({ type: 'ended', winner: 'village', results: [wolf] }, withTally({}))
    expect([...said].every(text => rude.lines.villageWins.some(line => text.startsWith(line)))).toBe(true)
  })
})

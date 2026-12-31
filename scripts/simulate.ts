import { playFakeMatch, seededRng } from '../src/engine/fakePlayers'
import { narrate } from '../src/text/narrate'
import { rude } from '../src/text/en/rude'

// Usage: npm run simulate -- [players] [seed]
const NAMES = ['Arkan', 'Bryan', 'Citra', 'Daffa', 'Fathir', 'Gavin', 'Keisha', 'Nayla', 'Raka', 'Salsa', 'Vania', 'Zahra']
const count = Number(process.argv[2] ?? 7)
const seed = Number(process.argv[3] ?? Date.now() % 100000)
if (!Number.isInteger(count) || count < 4 || count > NAMES.length) {
  console.error('Players must be a whole number from 4 to 12')
  process.exit(1)
}

const rng = seededRng(seed)
console.log(`${count} players, seed ${seed}\n`)
playFakeMatch({
  names: NAMES.slice(0, count),
  rng,
  afkChance: 0.05,
  onStep: (state, events) => {
    const nameOf = (id: string) => state.players.find(p => p.id === id)!.name
    for (const event of events) {
      if (event.type === 'voted') console.log(`        ${nameOf(event.playerId)} votes ${event.targetId ? nameOf(event.targetId) : 'nobody'}`)
      for (const message of narrate(event, state, rude, rng)) {
        console.log(message.to === 'group' ? `[group] ${message.text}` : `   [DM ${nameOf(message.playerId)}] ${message.text}`)
      }
    }
  }
})

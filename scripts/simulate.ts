import { playFakeMatch, seededRng } from '../src/engine/fakePlayers'
import { narrate } from '../src/text/narrate'
import { LANGUAGES, textsFor } from '../src/text/texts'

// Usage: npm run simulate -- [players] [seed] [rude or polite] [en, id or jv]
const NAMES = ['Arkan', 'Bryan', 'Citra', 'Daffa', 'Fathir', 'Gavin', 'Keisha', 'Nayla', 'Raka', 'Salsa', 'Vania', 'Zahra']
const count = Number(process.argv[2] ?? 7)
const seed = Number(process.argv[3] ?? Date.now() % 100000)
if (!Number.isInteger(count) || count < 4 || count > NAMES.length) {
  console.error('Players must be a whole number from 4 to 12')
  process.exit(1)
}

const tone = process.argv[4] === 'polite' ? 'polite' : 'rude'
const language = LANGUAGES.find(name => name === process.argv[5]) ?? 'en'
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
      for (const message of narrate(event, state, textsFor({ language, tone }), rng)) {
        console.log(message.to === 'group' ? `[group] ${message.text}` : `   [DM ${nameOf(message.playerId)}] ${message.text}`)
      }
    }
  }
})

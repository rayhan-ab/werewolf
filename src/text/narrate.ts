import { DISCUSSION_MS, VOTE_MS } from '../engine/config'
import type { GameEvent, GameState, PlayerResult, Rng, Tally, Team } from '../engine/types'
import { roleNames } from './lines'
import { tag } from './tag'
import type { Texts } from './texts'

export type Message = { to: 'group'; text: string } | { to: 'player'; playerId: string; text: string }

/** Turns one game event into the messages to send. Lobby events are drawn by the lobby screen instead. */
export function narrate(event: GameEvent, state: GameState, texts: Texts, rng: Rng): Message[] {
  const { blame, dms, eaten, lines, roleIntro } = texts
  const { tally } = state
  const tagOf = (id: string) => tag(state.players.find(p => p.id === id) ?? { id: '', name: 'Someone' })
  const nameOf = (id: string) => state.players.find(p => p.id === id)?.name ?? 'Someone'
  const group = (key: keyof typeof lines, values: Record<string, string | number> = {}): Message[] => {
    return [{ to: 'group', text: fill(pick(lines[key], rng), values) }]
  }
  const dm = (playerId: string, text: string): Message => ({ to: 'player', playerId, text })

  switch (event.type) {
    case 'started':
      return group('started', { count: state.players.length })
    case 'role': {
      const pack = event.packIds.length ? ` ${fill(dms.pack, { names: listNames(event.packIds.map(nameOf), texts) })}` : ''
      return [dm(event.playerId, roleIntro[event.role] + pack)]
    }
    case 'night':
      return group('night', { round: event.round })
    case 'wolf-picked':
      return event.notifyIds.map(id => dm(id, fill(dms.wolfPicked, { name: nameOf(event.playerId), target: nameOf(event.targetId) })))
    case 'wolves-split':
      return event.notifyIds.map(id => dm(id, fill(dms.wolvesSplit, { target: nameOf(event.targetId) })))
    case 'seer-result':
      return [dm(event.playerId, fill(event.role === 'werewolf' ? dms.seerWolf : dms.seerOther, { target: nameOf(event.targetId), role: roleNames[event.role] }))]
    case 'killed':
      return [...group('killed', { name: tagOf(event.playerId), role: roleNames[event.role] }), dm(event.playerId, pick(eaten, rng))]
    case 'nobody-killed':
      if (event.saved) return group(tally.nightsWithoutKill > 1 ? 'savedAgain' : 'saved')
      if (tally.nightsForgotten > 1) return group('nobodyKilledAgain')
      return [{ to: 'group', text: pick(state.players.every(p => p.alive) ? [...lines.nobodyKilled, ...lines.everyoneAlive] : lines.nobodyKilled, rng) }]
    case 'discussion':
      return group('discussion', { seconds: DISCUSSION_MS / 1000 })
    case 'vote':
      return group('vote', { seconds: VOTE_MS / 1000 })
    case 'voted': {
      const voter = tagOf(event.playerId)
      if (event.targetId === null) return group(event.changed ? 'changedToNobody' : 'votedNobody', { voter })
      return group(event.changed ? 'changedVote' : 'voted', { voter, target: tagOf(event.targetId) })
    }
    case 'burned': {
      const values = { name: tagOf(event.playerId), role: roleNames[event.role], count: tally.innocentsBurned }
      if (event.role === 'werewolf') return group('burnedWolf', values)
      if (tally.innocentsBurned > 2) return group('burnedVillageFedUp', values)
      const [message] = group(tally.innocentsBurned === 2 ? 'burnedVillageAgain' : 'burnedVillage', values)
      if (!blame || rng() < 0.5) return [message!]
      return [{ to: 'group', text: `${message!.text} ${fill(pick(blame, rng), { voter: tagOf(event.firstVoterId) })}` }]
    }
    case 'nobody-burned':
      if (event.reason === 'tie') return group(tally.ties > 1 ? 'tieAgain' : 'tie')
      return group(event.reason === 'chosen' ? 'choseNobody' : 'noVotes')
    case 'removed':
      return group('removed', { name: tagOf(event.playerId), role: roleNames[event.role] })
    case 'ended': {
      const { key, count = 0 } = ending(event.winner, event.results, tally)
      const [message] = group(key, { count })
      const roles = event.results.map(r => `${r.won ? '🏆' : '💀'} ${tagOf(r.playerId)}: ${roleNames[r.role]}`)
      return [{ to: 'group', text: [message!.text, '', ...roles].join('\n') }]
    }
    default:
      return []
  }
}

/** Names what cost the winners the most time, but only when it happened at least twice. */
function ending(winner: Team | null, results: PlayerResult[], tally: Tally): { key: keyof Texts['lines']; count?: number } {
  const { innocentsBurned, votesWithoutBurn, nightsWithoutKill } = tally
  if (winner === 'village') {
    if (Math.max(innocentsBurned, votesWithoutBurn) > 1) {
      return innocentsBurned >= votesWithoutBurn ? { key: 'villageWinsAfterBurning', count: innocentsBurned } : { key: 'villageWinsAfterNoBurns', count: votesWithoutBurn }
    }
    const wolfLeft = results.some(r => r.role === 'werewolf' && r.removed)
    return { key: innocentsBurned || wolfLeft ? 'villageWins' : 'villageWinsClean' }
  }
  if (winner === null) return { key: 'abandoned' }
  if (Math.max(innocentsBurned, nightsWithoutKill) < 2) return { key: 'wolvesWin' }
  return innocentsBurned >= nightsWithoutKill ? { key: 'wolvesWinHelped', count: innocentsBurned } : { key: 'wolvesWinHungry', count: nightsWithoutKill }
}

const pick = (options: readonly string[], rng: Rng) => options[Math.floor(rng() * options.length)]!

/** Everyone in the match, the living first. The dead are shown with their role, and not tagged, so they get some peace. */
export function rollCall({ players }: GameState): string {
  const living = players.filter(p => p.alive).map(p => `🟢 ${tag(p)}`)
  const dead = players.filter(p => !p.alive).map(p => `💀 ${p.name} (${roleNames[p.role!]})`)
  return [...living, ...dead].join('\n')
}

/** Example: "Arkan, Bryan and Citra". */
export const listNames = (names: string[], { words }: Texts) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${words.and} ${names.at(-1)}`

/** Example: "2 minutes" or "30 seconds". */
export function timeText(ms: number, { words }: Texts): string {
  const seconds = ms / 1000
  if (seconds < 60) return fill(words.seconds, { count: seconds })
  return seconds === 60 ? words.minute : fill(words.minutes, { count: seconds / 60 })
}

export const warningText = (seconds: number, texts: Texts, rng: Rng) => fill(pick(texts.lines.warning, rng), { seconds })

/** For a group that hardly talked. `count` is the number of messages in the first minute. */
export const quietText = (seconds: number, count: number, { lines, words }: Texts, rng: Rng) =>
  fill(pick(lines.quiet, rng), { seconds, count: fill(count === 1 ? words.message : words.messages, { count }) })

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]))
}

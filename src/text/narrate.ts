import { DISCUSSION_MS, VOTE_MS } from '../engine/config'
import type { GameEvent, GameState, Rng } from '../engine/types'
import { roleNames } from './lines'
import { tag } from './tag'
import type { Texts } from './texts'

export type Message = { to: 'group'; text: string } | { to: 'player'; playerId: string; text: string }

/** Turns one game event into the messages to send. Lobby events are drawn by the lobby screen instead. */
export function narrate(event: GameEvent, state: GameState, texts: Texts, rng: Rng): Message[] {
  const { dms, eaten, lines, roleIntro } = texts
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
      return group(event.saved ? 'saved' : 'nobodyKilled')
    case 'discussion':
      return group('discussion', { seconds: DISCUSSION_MS / 1000 })
    case 'vote':
      return group('vote', { seconds: VOTE_MS / 1000 })
    case 'voted': {
      const voter = tagOf(event.playerId)
      if (event.targetId === null) return group(event.changed ? 'changedToNobody' : 'votedNobody', { voter })
      return group(event.changed ? 'changedVote' : 'voted', { voter, target: tagOf(event.targetId) })
    }
    case 'burned':
      return group(event.role === 'werewolf' ? 'burnedWolf' : 'burnedVillage', { name: tagOf(event.playerId), role: roleNames[event.role] })
    case 'nobody-burned':
      return group('nobodyBurned')
    case 'removed':
      return group('removed', { name: tagOf(event.playerId), role: roleNames[event.role] })
    case 'ended': {
      const [message] = group(event.winner === 'village' ? 'villageWins' : event.winner === 'wolves' ? 'wolvesWin' : 'abandoned')
      const roles = event.results.map(r => `${r.won ? '🏆' : '💀'} ${tagOf(r.playerId)}: ${roleNames[r.role]}`)
      return [{ to: 'group', text: [message!.text, '', ...roles].join('\n') }]
    }
    default:
      return []
  }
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

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]))
}

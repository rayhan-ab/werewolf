import { MAX_PLAYERS, MIN_PLAYERS, rolesFor } from '../engine/config'
import type { Role } from '../engine/types'
import { guideLines, roleNames } from '../text/lines'
import type { Button } from './types'

export const ROLES = ['villager', 'werewolf', 'seer', 'doctor'] as const satisfies Role[]

export const guideData = (topic: Role | null) => `g:${topic ?? ''}`

/** The role list, or one role's page with a button back to the list. */
export function guide(topic: Role | null): { text: string; buttons: Button[] } {
  if (!topic) return { text: guideLines.menu, buttons: ROLES.map(role => ({ text: roleNames[role], data: guideData(role) })) }

  const amount = topic === 'villager' ? guideLines.villagerAmount : howMany(topic)
  return {
    text: [roleNames[topic], '', guideLines.roles[topic], '', amount].join('\n'),
    buttons: [{ text: guideLines.back, data: guideData(null) }]
  }
}

/** Reads the real role split, so the guide cannot go out of date. Example: "4 to 6 players: 1". */
function howMany(role: Role): string {
  const ranges: { from: number; to: number; amount: number }[] = []
  for (let count = MIN_PLAYERS; count <= MAX_PLAYERS; count++) {
    const amount = rolesFor(count).filter(r => r === role).length
    const last = ranges.at(-1)
    if (last?.amount === amount) last.to = count
    else ranges.push({ from: count, to: count, amount })
  }
  return ranges.map(({ from, to, amount }) => `${from === to ? from : `${from} to ${to}`} players: ${amount || 'none'}`).join('\n')
}

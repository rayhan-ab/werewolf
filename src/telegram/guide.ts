import { MAX_PLAYERS, MIN_PLAYERS, rolesFor } from '../engine/config'
import type { Role } from '../engine/types'
import { roleNames } from '../text/lines'
import { fill, listNames } from '../text/narrate'
import type { Texts } from '../text/texts'
import type { Button } from './types'

export const ROLES = ['villager', 'werewolf', 'seer', 'doctor'] as const satisfies Role[]

export const guideData = (topic: Role | null) => `g:${topic ?? ''}`

/** The role list, or one role's page with a button back to the list. */
export function guide(topic: Role | null, allTexts: Texts): { text: string; buttons: Button[] } {
  const texts = allTexts.guide
  if (!topic) return { text: texts.menu, buttons: ROLES.map(role => ({ text: roleNames[role], data: guideData(role) })) }

  const amount = topic === 'villager' ? texts.villagerAmount : howMany(topic, allTexts)
  return {
    text: [roleNames[topic], '', texts.roles[topic], '', amount].join('\n'),
    buttons: [{ text: texts.back, data: guideData(null) }]
  }
}

/** Reads the real role split, so the guide cannot go out of date. */
function howMany(role: Role, allTexts: Texts): string {
  const texts = allTexts.guide.amounts
  const ranges: { from: number; to: number; amount: number }[] = []
  for (let count = MIN_PLAYERS; count <= MAX_PLAYERS; count++) {
    const amount = rolesFor(count).filter(r => r === role).length
    const last = ranges.at(-1)
    if (last?.amount === amount) last.to = count
    else ranges.push({ from: count, to: count, amount })
  }

  const [first, ...more] = ranges.filter(range => range.amount)
  if (!first) return ''
  const values = { ...first, role: roleNames[role], players: first.from }
  if (more.length) return fill(texts.ranges, { ...values, rest: listNames(more.map(range => fill(texts.range, range)), allTexts) })
  return fill(first.from === MIN_PLAYERS ? texts.always : texts.fromPlayers, values)
}

import type { Role } from '../engine/types'

// What stays the same whatever a group picked. Everything else is in the folders per language.

export const roleNames: Record<Role, string> = {
  villager: 'Villager',
  werewolf: 'Werewolf',
  seer: 'Seer',
  doctor: 'Doctor'
}

/** Said in the bot's own DM, where no group's settings apply. */
export const infoLines = {
  hello: 'I run Werewolf games in group chats. Add me to your group and send /newgame there. An admin can use /settings to change my language and tone.',
  'group-only': 'That only works in a group, not in my DM.'
} as const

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
  hello: "I run Werewolf in group chats and I'm a rude git about it. Add me to your group and type /newgame there.",
  'group-only': 'That only works in a group, not in my DM.'
} as const

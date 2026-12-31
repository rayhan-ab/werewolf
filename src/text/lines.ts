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
  'group-only': 'That only works in a group, not in my DM.',
  rules: [
    'Wolves eat someone every night. The village burns someone every day.',
    '',
    'The Seer checks if one player is a Werewolf each night.',
    'The Doctor protects one player each night, never the same one twice in a row.',
    "Villagers can't do anything special. They talk a load of rubbish and they're usually wrong.",
    '',
    'The village wins when every wolf is dead. The wolves win when they are half of whoever is left.',
    'Miss two votes in a row and I boot you out.'
  ].join('\n')
} as const

export const guideLines = {
  menu: "Pick a role and I'll tell you what the bloody hell it does.",
  back: 'Back to roles',
  villagerAmount: "If you don't get another role, you're a Villager, innit. Most of you will be.",
  roles: {
    villager: [
      "You're on the village's team and you've got no powers at all.",
      'You do sod all at night.',
      '',
      "During the day you talk and you vote. Don't just sit there like a lemon. Look at who's accusing people without proof and who keeps defending the same person. When someone dies you find out their role, so scroll up and check what they said and who voted for them."
    ].join('\n'),
    werewolf: [
      "You're one of the wolves. You eat people and then lie to your mates about it.",
      'Every night you and the other wolves pick who dies.',
      '',
      "You know who the other wolves are, so don't get them killed by saying something daft. If you can't agree on who to eat, whoever got the most picks dies, and if it's a tie I pick one at random. During the day, pretend you give a toss about the victim and get someone innocent burnt. You win when half of the people left are wolves."
    ].join('\n'),
    seer: [
      "You're on the village's team, and you can find out who's a wolf.",
      "Every night you pick one player, and in the morning I tell you if they're a Werewolf.",
      '',
      "If you find a wolf, for crying out loud tell people before you snuff it. Your role gets revealed when you're dead, so they'll know you weren't talking rubbish. Just don't shout it on day one, or the wolves will eat your backside that night."
    ].join('\n'),
    doctor: [
      "You're on the village's team and you keep these muppets alive.",
      'Every night you pick one player. If the wolves go after them, nobody dies.',
      '',
      "You can protect yourself, but not the same player two nights in a row. Try to guess who the wolves want dead. It's usually the one who's figured them out, so probably not you."
    ].join('\n')
  }
} as const

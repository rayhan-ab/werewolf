import type { Role } from '../engine/types'

// Role names, /rules and /guide. Everything said in a game is in the folders per language.

export const roleNames: Record<Role, string> = {
  villager: 'Villager',
  werewolf: 'Werewolf',
  seer: 'Seer',
  doctor: 'Doctor'
}

export const infoLines = {
  hello: 'I run Werewolf games for people who enjoy lying to their friends. Add me to a group and type /newgame.',
  'group-only': 'That only works in a group, not in my DM.',
  rules: [
    'Wolves eat someone every night. The village burns someone every day.',
    '',
    'The Seer checks if one player is a Werewolf each night.',
    'The Doctor protects one player each night, never the same one twice in a row.',
    'Villagers have no powers. Talk, and try not to be wrong all the time.',
    '',
    'The village wins when every wolf is dead. The wolves win when they are half of whoever is left.',
    'Miss two votes in a row and you get kicked out.'
  ].join('\n')
} as const

export const guideLines = {
  menu: "Pick a role and I'll explain it. Slowly, for you.",
  back: 'Back to roles',
  villagerAmount: 'Everyone without another role is a Villager.',
  roles: {
    villager: [
      'You play for the village.',
      'At night you do nothing. You sleep.',
      '',
      'Your weapon is your mouth and your vote. Watch who accuses without a reason, who protects whom, and who voted for the dead. When someone dies, their role is revealed, so go back to what they said and use it.'
    ].join('\n'),
    werewolf: [
      'You play for the wolves.',
      'At night you and your pack pick someone to eat.',
      '',
      "You know who the other wolves are. If the pack can't agree, the most picked player gets eaten, and a tie is random. By day, act like a worried villager and get someone innocent burned. You win when wolves are half of whoever is left."
    ].join('\n'),
    seer: [
      'You play for the village.',
      'At night you pick one player. In the morning I tell you if they are a Werewolf.',
      '',
      "Say it out loud before you die. Your role is revealed when you're dead, so if you named a wolf, everyone knows you weren't lying. But tell them too early and the wolves eat you next."
    ].join('\n'),
    doctor: [
      'You play for the village.',
      'At night you pick one player. If the wolves go for them, nobody dies.',
      '',
      "You can protect yourself, but never the same player two nights in a row. Think about who the wolves want dead most. It's usually whoever is right."
    ].join('\n')
  } satisfies Record<Role, string>
} as const

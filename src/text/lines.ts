import type { ErrorCode, Role } from '../engine/types'

// Every line the bot can say lives here, so the tone can be reviewed in one place.
// No colons in the middle of a sentence. Swear and roast how people play. Never mock who they are (race, religion, gender, sexuality, disability).

export const roleNames: Record<Role, string> = {
  villager: 'Villager',
  werewolf: 'Werewolf',
  seer: 'Seer',
  doctor: 'Doctor'
}

export const roleIntro: Record<Role, string> = {
  villager: "You're a Villager. No powers, just your mouth. Try saying something useful for once.",
  werewolf: "You're a Werewolf. Eat people, lie about it, don't damn it up.",
  seer: "You're the Seer. Check one person every night. Try to live long enough for it to matter.",
  doctor: "You're the Doctor. Protect one person every night. Not the same one twice in a row, you lazy rubbish."
}

export const lines = {
  started: ["Roles are out. Check your DMs, then start lying to your friends.", "Game on. Read your damn role in the DM before you ask what to do."],
  night: ['Night {round}. Everyone shut up and sleep. If you have a job, go do it in the DM.', "Night {round}. Lights out, muppets. Somebody's about to have a rubbish evening."],
  killed: [
    '{name} got eaten. They were a {role}. Rest in pieces.',
    "Morning. {name} is all over the bloody floor. They were a {role}.",
    '{name} is dead. A {role}, and now a snack.'
  ],
  saved: ['The wolves went hunting and the Doctor told them to damn off. Nobody died.', "Somebody should be dead right now. Thank the Doctor, you lucky gits."],
  nobodyKilled: ['Nobody died last night. Wolves, what the hell were you doing?', "Everyone's alive. Wolves, did you fall asleep, you useless furballs?"],
  discussion: ['You have {seconds} seconds. Point fingers. Make it entertaining.', "{seconds} seconds to argue. Somebody here is full of rubbish. Find them."],
  vote: ['Time to burn someone. Vote in the DM, {seconds} seconds.', 'Shut up and vote. DM, {seconds} seconds.'],
  burnedVillage: [
    'You burned {name}. They were a {role}. Nice job, dumbasses.',
    '{name} is ash, and they were a {role}. The wolves would like to thank you idiots.'
  ],
  burnedWolf: ['You burned {name}, and they really were a Werewolf. Holy rubbish, you did something right.', '{name} was a Werewolf. Burn, you hairy git.'],
  nobodyBurned: ["Nobody burned. All that yelling for damn all.", "No decision. Great work, committee of dumbasses."],
  removed: ['{name} stopped playing, so I threw them out. They were a {role}. Thanks for nothing.', "{name} fell asleep twice. Out. They were a {role}, not that they bloody noticed."],
  villageWins: ['All the wolves are dead. The village wins, somehow.', "Village wins. Even a broken clock, huh?"],
  wolvesWin: ['The wolves win. You had one bloody job, village.', 'Wolves win. They lied to your faces and you said thanks.'],
  abandoned: ["Everyone left. Nobody wins. Why did you even start this rubbish?"]
} as const

/** Sent to the victim only. */
export const eaten = [
  'You got eaten. Shut up and watch the rest damn it up.',
  "The wolves had you for dinner. You're dead. No voting, no crying."
] as const

export const prompts = {
  werewolf: 'Who do you want to eat?',
  seer: 'Who do you want to check?',
  doctor: 'Who do you want to protect?',
  vote: 'Who do you want to burn?',
  nobody: 'Nobody'
} as const

export const lobbyLines = {
  open: 'New game. Tap Join, open my DM and press Start. {min} to {max} players.',
  join: 'Join',
  joined: "You're in. Now wait for the other idiots.",
  openDm: '{name}, I can\'t DM you yet. Press Start in my DM first, then try /newgame again.',
  openDmButton: 'Open DM',
  hosting: "You're hosting a game in {group}. Use /startgame there when enough people show up.",
  busy: "There's already a game here. Finish that rubbish first.",
  none: 'No game here. Someone type /newgame.',
  extended: 'Fine, 30 more seconds. Hurry the hell up.',
  hostChanged: '{name} is the host now. Our condolences.',
  started: 'Doors closed. The game is on.',
  closed: {
    cancelled: 'Game cancelled. Cowards.',
    'not-enough-players': "Not enough players. Get more friends, or any friends.",
    empty: 'Everyone left. Room closed.'
  }
} as const

export const errorLines: Record<ErrorCode, string> = {
  'wrong-phase': "You can't do that right now.",
  stale: 'Too late. That round is over.',
  'already-joined': "You're already in, genius.",
  'not-joined': "You're not in this game.",
  'not-host': 'Only the host can do that.',
  'not-enough-players': 'You need at least 4 players. Count again.',
  'max-extended': "That's enough waiting. 5 minutes is the limit.",
  dead: "You're dead. Act like it.",
  'no-night-action': 'You have nothing to do at night. Go to sleep.',
  'invalid-target': "You can't pick that one.",
  'same-protection': 'You protected them last night. Pick someone else.'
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

import type { Texts } from '../texts'

// No colons in the middle of a sentence. Swear and roast how people play. Never mock who they are (race, religion, gender, sexuality, disability).
export const rude: Texts = {
  roleIntro: {
    villager: "You're a Villager. No powers, just your mouth. Try saying something useful for once.",
    werewolf: "You're a Werewolf. Eat people, lie about it, don't damn it up.",
    seer: "You're the Seer. Check one person every night. Try to live long enough for it to matter.",
    doctor: "You're the Doctor. Protect one person every night. Not the same one twice in a row, you lazy rubbish."
  },
  lines: {
    started: [
      'The match starts now with {count} players. Check your DMs for your role, then start lying to your friends.',
      'The match starts now, and {count} of you are in it. Read your damn role in the DM before you ask what to do.'
    ],
    night: ['Night {round}. Everyone shut up and sleep. If you have a job, go do it in the DM.', "Night {round}. Lights out, muppets. Somebody's about to have a rubbish evening."],
    killed: [
      '{name} got eaten. They were a {role}. Rest in pieces.',
      "Morning. {name} is all over the bloody floor. They were a {role}.",
      '{name} is dead. A {role}, and now a snack.'
    ],
    saved: ['The wolves went hunting and the Doctor told them to damn off. Nobody died.', "Somebody should be dead right now. Thank the Doctor, you lucky gits."],
    nobodyKilled: ['Nobody died last night. Wolves, what the hell were you doing?', "Everyone's alive. Wolves, did you fall asleep, you useless furballs?"],
    discussion: ['You have {seconds} seconds. Point fingers. Make it entertaining.', "{seconds} seconds to argue. Somebody here is full of rubbish. Find them."],
    warning: ['{seconds} seconds left. Say something useful for once.', '{seconds} seconds. Stop typing essays and pick a target.'],
    vote: ['Time to burn someone. Vote in the DM, {seconds} seconds.', 'Shut up and vote. DM, {seconds} seconds.'],
    voted: ['{voter} votes for {target}.', '{voter} wants to burn {target}.', '{voter} points at {target}. Any last words?'],
    votedNobody: ['{voter} votes for nobody. Coward.', "{voter} won't burn anyone. How bloody brave."],
    changedVote: ['{voter} flips to {target}. Suspicious as hell.', '{voter} changes to {target}. Make up your damn mind.'],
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
  },
  eaten: [
    'You got eaten. Shut up and watch the rest damn it up.',
    "The wolves had you for dinner. You're dead. No voting, no crying."
  ],
  dms: {
    pack: 'The rest of your pack is {names}.',
    wolfPicked: '{name} wants to eat {target}.',
    wolvesSplit: "You idiots couldn't agree, so I picked {target} for you.",
    seerWolf: '{target} is a bloody Werewolf.',
    seerSafe: '{target} is not a Werewolf.'
  },
  prompts: {
    werewolf: 'Who do you want to eat?',
    seer: 'Who do you want to check?',
    doctor: 'Who do you want to protect?',
    vote: 'Who do you want to burn?',
    protectedLastNight: 'You protected {name} last night, so pick someone else.',
    nobody: 'Nobody'
  },
  lobby: {
    open: 'New game. Tap Join, open my DM and press Start. You have 2 minutes, and I need {min} to {max} players.',
    join: 'Join',
    joined: "You're in. Now wait for the other idiots.",
    openDm: '{name}, I can\'t DM you yet. Press Start in my DM first, then try /newgame again.',
    openDmButton: 'Open DM',
    hosting: "You're hosting a game in {group}. Use /startgame there when enough people show up.",
    busy: "There's already a game here. Finish that rubbish first.",
    none: 'No game here. Someone type /newgame.',
    reminder: '{time} left to join. {count} in, and I need at least {min}. Use /extend if your friends are slow.',
    reminderReady: '{time} left to join. {count} in, so the match is going to happen.',
    extended: 'Fine, 30 more seconds. Hurry the hell up.',
    hostChanged: '{name} is the host now. Our condolences.',
    started: 'Doors closed. The game is on.',
    closed: {
      cancelled: "The match doesn't start. The host cancelled it like a coward.",
      'not-enough-players': "The match doesn't start. Time's up with only {count} in, and I need at least {min}. Find more friends and try /newgame again.",
      empty: "The match doesn't start. Everyone left."
    }
  },
  errors: {
    'wrong-phase': "You can't do that right now.",
    stale: 'Too late. That round is over.',
    'already-joined': "You're already in, genius.",
    'not-joined': "You're not in this game.",
    'not-host': 'Only the host can do that.',
    'not-enough-players': 'You need at least 4 players. Count again.',
    'max-extended': "That's enough waiting. 5 minutes is the limit.",
    'extended-too-soon': 'You just got 30 more seconds. Wait a bit before you beg for more.',
    dead: "You're dead. Act like it.",
    'no-night-action': 'You have nothing to do at night. Go to sleep.',
    'invalid-target': "You can't pick that one.",
    'same-protection': 'You protected them last night. Pick someone else.'
  }
}

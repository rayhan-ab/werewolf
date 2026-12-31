import type { Texts } from '../texts'

// British English. No colons in the middle of a sentence. Funny rude, like a friend who is running out of patience with how people play. React to what happened and do not add a joke on top. Mild words such as bloody and damn are fine, real swear words are not. Only insult people for something they just did, never for joining, getting a role or asking for help. Never mock who they are (race, religion, gender, sexuality, disability).
export const rude: Texts = {
  words: { and: 'and', seconds: '{count} seconds', minute: '1 minute', minutes: '{count} minutes', message: '1 message', messages: '{count} messages' },
  roleIntro: {
    villager: "You're a Villager. You can do bugger all at night, but at least try to be useful when everyone's talking.",
    werewolf: "You're a Werewolf. Eat people, lie about it and try to keep a straight face.",
    seer: "You're the Seer. You find out one person's role every night. Don't snuff it before you tell anyone.",
    doctor: "You're the Doctor. Protect one person every night, and no, you can't pick the same one twice in a row."
  },
  lines: {
    started: [
      'The match starts now with {count} players. Read your bloody role in the DM before you ask me what to do.',
      'The match starts now and {count} of you are in. Go and read your role in the DM and start lying to each other.'
    ],
    night: [
      'Night {round}. Shut your gobs and go to sleep, the lot of you. If you have something to do, do it in the DM.',
      "Night {round}. Off to bed, the lot of you, and check your DM if you've got work to do."
    ],
    killed: [
      '{name} got eaten last night. They were a {role}, if anyone still gives a toss.',
      "Morning. There's bits of {name} all over the bloody floor. They were a {role}.",
      'The wolves ate {name} who was a {role}. None of you heard a thing because you sleep like the dead.'
    ],
    saved: ['The wolves went for someone, but the Doctor told them to do one. Nobody died.', 'Someone was supposed to die last night. You got bloody lucky, so go and thank the Doctor.'],
    savedAgain: ['The wolves failed again, and this time it was the Doctor who stopped them.', 'Another night without a kill. The Doctor got in the way this time, wolves, so try harder.'],
    nobodyKilled: ['Nobody died last night. Wolves, mate, what the bloody hell were you doing?'],
    everyoneAlive: ["Everyone's still alive because the wolves forgot to eat, the absolute muppets."],
    nobodyKilledAgain: ["The wolves didn't eat anyone again. Are you lot even playing?", 'Nobody got eaten, again. Wolves, you have one bloody job.'],
    discussion: ["Start talking. You've got {seconds} seconds to work out who's lying.", "You've got {seconds} seconds to argue. Someone here is lying, so find out who."],
    warning: ["{seconds} seconds left. If you're going to accuse someone, get on with it.", '{seconds} seconds left. Say it now or keep it to yourself.'],
    quiet: [
      '{seconds} seconds left. I counted {count} in the first minute, so is anyone actually playing?',
      '{seconds} seconds left and you managed {count} in the first minute. Say something, for crying out loud.'
    ],
    vote: ['Time to burn someone. You have {seconds} seconds to vote in the DM.', 'Right, go and vote in the DM. You have {seconds} seconds.'],
    voted: ['{voter} votes for {target}.', "{voter} votes for {target} cause it's obvious, innit.", '{voter} votes for {target}. Go on then, explain yourself.'],
    votedNobody: ['{voter} votes for nobody, the big coward.', '{voter} votes for nobody because picking someone is apparently too much bloody effort.'],
    changedVote: ['{voter} flips to {target}, which is dodgy as hell.', '{voter} changes to {target}. Make your mind up, bruv.'],
    changedToNobody: ['{voter} takes the vote back because they bottled it.'],
    burnedVillage: ['Oh dear, {name} was a {role}.', 'You burnt {name} and they were just a {role}.'],
    burnedVillageAgain: ['Wrong again. {name} was a {role}, you numpties.', '{name} was a {role}. Do any of you know how to play this?'],
    burnedVillageFedUp: ["{name} was a {role} too. That's {count} innocent people now, so I give up.", '{name} was a {role} as well. Do what you like, I give up.'],
    burnedWolf: ['You burnt {name} and they really were a Werewolf. Bloody hell, you got one.', "{name} was a Werewolf. You lot actually got one and I'm absolutely gobsmacked."],
    tie: ["It's a tie, so nobody gets burnt.", 'You tied, so nobody gets burnt.'],
    tieAgain: ['Another tie. How hard is it to pick one person?', "You tied again, so nobody gets burnt. I haven't got all day, you know."],
    choseNobody: ['You lot decided to burn nobody, so the wolves are laughing.'],
    noVotes: ['Nobody voted at all. Am I playing this by myself?'],
    removed: ['I booted {name} out for not playing. They were a {role}.', "{name} missed two votes because they buggered off somewhere. They're out, and they were a {role}."],
    villageWins: ["The village wins and all the wolves are gone. I really thought you'd make a mess of this.", 'The village wins. Not bad, I suppose.'],
    villageWinsClean: [
      "The village wins without burning a single innocent person. I'm bloody impressed.",
      "The village wins and you didn't burn anyone innocent. I didn't think you had it in you."
    ],
    villageWinsAfterBurning: ['The village wins, and all it cost was {count} innocent people you burnt yourselves.'],
    villageWinsAfterNoBurns: ['The village finally wins, after {count} votes that went bloody nowhere.'],
    wolvesWin: ['The wolves win. They were having you on the whole time, bruv, and you fell for it.', 'The wolves win. Unlucky, you plonkers.'],
    wolvesWinHelped: ['The wolves win, and you burnt {count} innocent people for them.'],
    wolvesWinHungry: ['The wolves win, even though they went hungry for {count} nights.'],
    abandoned: ["Everyone stopped playing, so nobody wins. Don't start a game if you can't be bothered to finish it."]
  },
  blame: ['{voter} voted for them first, by the way.', 'Have a word with {voter}, who voted for them first.'],
  eaten: ['The wolves ate you. Sit back and watch the others make a right mess of it.', 'You got eaten last night. Serves you right.'],
  dms: {
    pack: 'The rest of your pack is {names}.',
    wolfPicked: '{name} wants to eat {target}.',
    wolvesSplit: "You all picked someone different, you pillocks, so I went with {target}.",
    seerWolf: '{target} is a bloody Werewolf.',
    seerOther: '{target} is just a {role}.'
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
    joined: "You're in. Now we wait for the rest, who are taking forever.",
    openDm: '{name}, I can\'t DM you yet. Press Start in my DM first, then try /newgame again.',
    openDmButton: 'Open DM',
    hosting: "You're hosting a game in {group}. Use /startgame there when enough people turn up.",
    busy: "There's already a game here. Finish the bloody thing first.",
    none: 'No game here. Someone type /newgame.',
    reminder: '{time} left to join. {count} in, and I need at least {min}. Use /extend if your mates are taking forever.',
    reminderReady: '{time} left to join. {count} in, so this is happening.',
    extended: 'Fine, you get 30 more seconds. Tell them to get a bloody move on.',
    hostChanged: 'The host buggered off, so {name} is the host now.',
    started: 'Too late to join, the match is on.',
    closed: {
      cancelled: "The match doesn't start because the host bottled it.",
      'not-enough-players': "The match doesn't start. Only {count} of you turned up and I need at least {min}. Find some more mates and send /newgame again.",
      empty: "The match doesn't start because everyone buggered off."
    }
  },
  errors: {
    'wrong-phase': "You can't do that right now, bruv.",
    stale: "Too late, that round's over.",
    'already-joined': "You're already in, you daft sod.",
    'not-joined': "You're not in this game.",
    'not-host': 'Only the host can do that.',
    'not-enough-players': 'You need at least 4 players. Can you count, mate?',
    'max-extended': "5 minutes is the max. Go and drag your mates in here instead of pestering me.",
    'extended-too-soon': 'You just got 30 more seconds, stop whinging.',
    dead: "You're dead, mate, stop pressing buttons.",
    'no-night-action': "You've got nothing to do at night, go to sleep.",
    'invalid-target': "You can't pick that one.",
    'same-protection': 'You protected them last night. Pick someone else.'
  },
  rules: [
    'Wolves eat someone every night. The village burns someone every day.',
    '',
    "The Seer finds out one player's role every night.",
    'The Doctor protects one player each night, never the same one twice in a row.',
    "Villagers can't do anything special. They talk a load of rubbish and they're usually wrong.",
    '',
    'The village wins when every wolf is dead. The wolves win when they are half of whoever is left.',
    'Miss two votes in a row and I boot you out.'
  ].join('\n'),
  guide: {
    menu: "Pick a role and I'll tell you what the bloody hell it does.",
    back: 'Back to roles',
    villagerAmount: "If you don't get another role, you're a Villager, innit. Most of you will be.",
    amounts: {
      always: 'Every match has {amount} {role}.',
      fromPlayers: 'A match needs at least {players} players to have a {role}.',
      ranges: 'A match has {amount} {role} with {from} to {to} players, {rest}.',
      range: '{amount} with {from} to {to}'
    },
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
        "You're on the village's team, and you can find out what everyone really is.",
        "Every night you pick one player, and in the morning I tell you their role.",
        '',
        "If you find a wolf, for crying out loud tell people before you snuff it. Your role gets revealed when you're dead, so they'll know you weren't making it up. Just don't shout it on day one, or the wolves will have you for dinner that night."
      ].join('\n'),
      doctor: [
        "You're on the village's team and you keep this lot alive.",
        'Every night you pick one player. If the wolves go after them, nobody dies.',
        '',
        "You can protect yourself, but not the same player two nights in a row. Try to guess who the wolves want dead. It's usually the one who's figured them out, so probably not you."
      ].join('\n')
    }
  },
  settings: {
    current: "I'm rude in this group and I speak English. If that upsets you, an admin can change it when there's no game running.",
    rude: 'Funny rude',
    polite: 'Polite',
    adminOnly: "Only admins can change this, and you're not one, mate.",
    locked: 'Finish the bloody game first, then you can change it.'
  }
}

import type { Texts } from '../texts'

// British English. Casual, like a friend running the game, but never an insult. No colons in the middle of a sentence.
export const polite: Texts = {
  words: { and: 'and', seconds: '{count} seconds', minute: '1 minute', minutes: '{count} minutes', message: '1 message', messages: '{count} messages' },
  roleIntro: {
    villager: "You're a Villager. Nothing to do at night, but you can talk and vote during the day, so join in.",
    werewolf: "You're a Werewolf. Pick someone to eat every night and act normal during the day.",
    seer: "You're the Seer. Every night you get to find out one person's role.",
    doctor: "You're the Doctor. Every night you can protect one person, just not the same one twice in a row."
  },
  lines: {
    started: ["Right, we're starting with {count} players. Your role is in the DM.", '{count} of you are in, so here we go. Check your DM for your role.'],
    night: [
      'Night {round}. Off to bed, everyone. If your role does something at night, check your DM.',
      "Night {round}. Sleep well, and have a look at your DM if you've got something to do."
    ],
    killed: [
      'Morning. The wolves ate {name} last night. They were a {role}.',
      "{name} didn't make it through the night. They were a {role}.",
      'Oh no, {name} got eaten. They were a {role}.'
    ],
    saved: ['The wolves went for someone last night, but the Doctor got there first. Nobody died.', 'Nobody died last night, and you can thank the Doctor for that.'],
    savedAgain: ['The wolves missed out again, and this time it was the Doctor who stopped them.'],
    nobodyKilled: ['Morning. Nobody died last night.', "Looks like the wolves weren't hungry, because nobody died last night."],
    everyoneAlive: ["Morning, everyone's still here. The wolves didn't eat anyone."],
    nobodyKilledAgain: ["The wolves didn't eat anyone again, so nobody died."],
    discussion: ["You've got {seconds} seconds to talk. Who do you reckon it is?", 'You have {seconds} seconds to talk it over. If something felt off, say so.'],
    warning: ['{seconds} seconds left to talk.', "{seconds} seconds left, so if you know something, now's the time."],
    quiet: ['{seconds} seconds left, and I only counted {count} in the first minute. Anyone got a hunch?'],
    vote: ["Time to vote. You've got {seconds} seconds to pick someone in the DM.", "Go and vote in the DM. You've got {seconds} seconds."],
    voted: ['{voter} votes for {target}.', "{voter} reckons it's {target}.", '{voter} is going for {target}.'],
    votedNobody: ['{voter} votes for nobody.', "{voter} doesn't want to burn anyone today."],
    changedVote: ['{voter} switches to {target}.', '{voter} had a think and now votes for {target}.'],
    changedToNobody: ['{voter} changed their mind and now votes for nobody.'],
    burnedVillage: ['Ah, {name} was a {role}. Not a wolf after all.', 'You burnt {name} and they were a {role}, which is a shame.'],
    burnedVillageAgain: ['Not a wolf this time either. {name} was a {role}.'],
    burnedVillageFedUp: ["{name} was also a {role}. That's {count} innocent people now, so this is a tricky one."],
    burnedWolf: ['{name} really was a Werewolf. Nice one!', 'You burnt {name} and got a Werewolf. Good work, everyone.'],
    tie: ["It's a tie, so nobody gets burnt."],
    tieAgain: ['Another tie, so nobody gets burnt.'],
    choseNobody: ['You decided not to burn anyone today.'],
    noVotes: ['Nobody voted, so nobody gets burnt today.'],
    removed: ["{name} missed two votes in a row, so they're out. They were a {role}.", '{name} seems to be busy, so I took them out of the match. They were a {role}.'],
    villageWins: ['All the wolves are gone, so the village wins. Nice one!', 'The village wins. Good game, everyone!'],
    villageWinsClean: ["The village wins and you didn't burn a single innocent person. That was really good!"],
    villageWinsAfterBurning: ['The village wins, even with {count} innocent people burnt along the way. Good game!'],
    villageWinsAfterNoBurns: ['The village wins in the end, after {count} votes without a result. Good game!'],
    wolvesWin: ['The wolves win. Good game, everyone!', 'The wolves win. They had you fooled this time.'],
    wolvesWinHelped: ['The wolves win, with {count} innocent people burnt along the way. Good game!'],
    wolvesWinHungry: ['The wolves win, even after {count} nights without a kill. Good game!'],
    abandoned: ['Everyone stopped playing, so nobody wins this one.']
  },
  eaten: ['Sorry, the wolves ate you last night. Stick around and see how it ends.', 'You got eaten last night. You can still watch the rest.'],
  dms: {
    pack: 'The rest of your pack is {names}.',
    wolfPicked: '{name} wants to eat {target}.',
    wolvesSplit: 'You all picked someone different, so I went with {target}.',
    seerWolf: '{target} is a Werewolf!',
    seerOther: '{target} is a {role}.'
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
    open: 'Who wants to play Werewolf? Tap Join, open my DM and press Start. You have 2 minutes, and we need {min} to {max} players.',
    join: 'Join',
    joined: "You're in. We're just waiting for the others.",
    openDm: "{name}, I can't DM you yet. Press Start in my DM first, then try /newgame again.",
    openDmButton: 'Open DM',
    hosting: "You're hosting a game in {group}. Send /startgame there when enough people have joined.",
    busy: "There's already a game here, so let's finish that one first.",
    none: 'No game here yet. Send /newgame to start one.',
    reminder: '{time} left to join. {count} in, and we need at least {min}. Use /extend if you need more time.',
    reminderReady: '{time} left to join. {count} in, so we start soon.',
    extended: 'Sure, 30 more seconds.',
    hostChanged: 'The host left, so {name} is the host now.',
    started: "Too late to join this one, we've started.",
    closed: {
      cancelled: 'No match this time, the host called it off.',
      'not-enough-players': 'No match this time. {count} joined and we need at least {min}. Bring a few friends and send /newgame again.',
      empty: 'No match this time, everyone left.'
    }
  },
  errors: {
    'wrong-phase': "You can't do that right now.",
    stale: "Too late, that round's over.",
    'already-joined': "You're already in.",
    'not-joined': "You're not in this game.",
    'not-host': 'Only the host can do that.',
    'not-enough-players': 'We need at least 4 players.',
    'max-extended': "5 minutes is the max, so I can't add more.",
    'extended-too-soon': 'You just got 30 more seconds, so give it a moment.',
    dead: "You're dead, so you can only watch now.",
    'no-night-action': "You've got nothing to do at night, so sleep well.",
    'invalid-target': "You can't pick that one.",
    'same-protection': 'You protected them last night, so pick someone else.'
  },
  rules: [
    'Every night the wolves eat someone. Every day the village burns someone.',
    '',
    "The Seer finds out one player's role every night.",
    'The Doctor protects one player each night, never the same one twice in a row.',
    "Villagers don't have a special power, but they can talk and vote like everyone else.",
    '',
    'The village wins when every wolf is dead. The wolves win when they are half of whoever is left.',
    "Miss two votes in a row and you're out."
  ].join('\n'),
  guide: {
    menu: 'Which role do you want to know about?',
    back: 'Back to roles',
    villagerAmount: "If you don't get another role, you're a Villager.",
    amounts: {
      always: 'Every match has {amount} {role}.',
      fromPlayers: 'A match needs at least {players} players to have a {role}.',
      ranges: 'A match has {amount} {role} with {from} to {to} players, {rest}.',
      range: '{amount} with {from} to {to}'
    },
    roles: {
      villager: [
        "You're on the village's team and you don't have any powers.",
        'You just sleep at night.',
        '',
        'During the day you talk and vote. Watch who accuses people without proof and who keeps defending the same person. When someone dies you find out their role, so scroll up and check what they said and who voted for them.'
      ].join('\n'),
      werewolf: [
        "You're one of the wolves. You eat people at night and act innocent during the day.",
        'Every night you and the other wolves pick who gets eaten.',
        '',
        "You know who the other wolves are, so be careful not to give them away. If you pick different people, whoever got the most picks gets eaten, and if it's a tie I pick one at random. You win when half of the people left are wolves."
      ].join('\n'),
      seer: [
        "You're on the village's team, and you can find out what everyone really is.",
        'Every night you pick one player, and in the morning I tell you their role.',
        '',
        "If you find a wolf, tell the others before you die. Your role is revealed when you die, so they'll know you were telling the truth. Say it too early, though, and the wolves will probably eat you that night."
      ].join('\n'),
      doctor: [
        "You're on the village's team and you keep people alive.",
        'Every night you pick one player. If the wolves go after them, nobody dies.',
        '',
        "You can protect yourself, but not the same player two nights in a row. Try to guess who the wolves are after. It's often the one who's close to finding them."
      ].join('\n')
    }
  },
  settings: {
    current: "I'm being nice in this group and I speak English. An admin can change that when there's no game running.",
    rude: 'Funny rude',
    polite: 'Polite',
    adminOnly: 'Only admins can change this.',
    locked: 'Finish the game first, then you can change it.'
  }
}

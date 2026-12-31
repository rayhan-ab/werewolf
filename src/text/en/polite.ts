import type { Texts } from '../texts'

// British English. No colons in the middle of a sentence. Friendly and plain, without swearing or insults.
export const polite: Texts = {
  words: { and: 'and', seconds: '{count} seconds', minute: '1 minute', minutes: '{count} minutes' },
  roleIntro: {
    villager: "You're a Villager. You don't have a special power, but you can still talk and vote.",
    werewolf: "You're a Werewolf. Pick someone to eat each night, and try not to get caught.",
    seer: "You're the Seer. Every night you can find out one person's role.",
    doctor: "You're the Doctor. Every night you can protect one person, but not the same one twice in a row."
  },
  lines: {
    started: [
      'The match starts now with {count} players. Please check your role in the DM.',
      'The match starts now and {count} of you are in. Your role is in the DM. Have fun!'
    ],
    night: [
      'Night {round}. Time to sleep, everyone. If you have something to do, please do it in the DM.',
      "It's night {round}. Good night, and please check your DM if your role does something at night."
    ],
    killed: ["Good morning. I'm terribly sorry, but {name} was eaten last night. They were a {role}.", "{name} didn't survive the night. They were a {role}.", 'The wolves ate {name} who was a {role}.'],
    saved: ['The wolves attacked someone last night, but the Doctor saved them. Nobody died.', 'Nobody died last night, thanks to the Doctor.'],
    nobodyKilled: ['Good morning. Nobody died last night.', "Everyone's still here. The wolves didn't eat anyone last night."],
    discussion: ['You have {seconds} seconds to talk. Who do you think it is?', 'You have {seconds} seconds to discuss. If you noticed something, please share it.'],
    warning: ['{seconds} seconds left to talk.', '{seconds} seconds left. Please say it now if you know something.'],
    vote: ['Time to vote. You have {seconds} seconds to pick someone in the DM.', 'Please vote in the DM. You have {seconds} seconds.'],
    voted: ['{voter} votes for {target}.', '{voter} thinks it could be {target}.', "{voter} votes for {target}. Let's hear what they have to say."],
    votedNobody: ['{voter} votes for nobody.', "{voter} doesn't want to burn anyone today."],
    changedVote: ['{voter} changes to {target}.', '{voter} changed their mind and now votes for {target}.'],
    changedToNobody: ['{voter} changed their mind and now votes for nobody.'],
    burnedVillage: ['{name} was burnt and they were a {role}. Not a wolf, sorry.', 'The village burnt {name} who was a {role}. Better luck tomorrow.'],
    burnedWolf: ['{name} was burnt and they were a Werewolf. Well done!', 'The village burnt {name} who really was a Werewolf. Nice work.'],
    nobodyBurned: ["You couldn't agree, so nobody was burnt today.", 'Nobody was burnt today.'],
    removed: ["{name} missed two votes in a row, so they're out. They were a {role}.", '{name} seems to be away, so I took them out of the match. They were a {role}.'],
    villageWins: ['All the wolves are dead, so the village wins. Congratulations!', 'The village wins. Well played, everyone!'],
    wolvesWin: ['The wolves win. Well played, everyone!', 'The wolves win. They had you fooled this time.'],
    abandoned: ['Everyone left, so nobody wins this one.']
  },
  eaten: ['Sorry, the wolves ate you last night. You can still watch how it goes.', 'You were eaten last night. Thanks for playing, and feel free to keep watching.'],
  dms: {
    pack: 'The rest of your pack is {names}.',
    wolfPicked: '{name} would like to eat {target}.',
    wolvesSplit: 'Your pack could not agree, so I picked {target} for you.',
    seerWolf: '{target} is a Werewolf.',
    seerOther: '{target} is a {role}.'
  },
  prompts: {
    werewolf: 'Who would you like to eat tonight?',
    seer: 'Who would you like to check tonight?',
    doctor: 'Who would you like to protect tonight?',
    vote: 'Who do you think should burn?',
    protectedLastNight: 'You protected {name} last night, so please choose someone else.',
    nobody: 'Nobody'
  },
  lobby: {
    open: 'A new game is open. Please tap Join, open my DM and press Start. You have 2 minutes, and we need {min} to {max} players.',
    join: 'Join',
    joined: "You're in, thanks for joining. The match starts soon.",
    openDm: "{name}, I can't send you a DM yet. Please press Start in my DM first, then try /newgame again.",
    openDmButton: 'Open DM',
    hosting: "You're hosting a game in {group}. Send /startgame there when enough people have joined.",
    busy: 'There is already a game here. Please finish that one first.',
    none: 'There is no game here yet. Send /newgame to open one.',
    reminder: '{time} left to join. {count} in, and we need at least {min}. Send /extend if you need more time.',
    reminderReady: '{time} left to join. {count} in, so the match will start soon.',
    extended: 'Sure, you have 30 more seconds.',
    hostChanged: '{name} is the host now.',
    started: 'The room is closed and the match has started.',
    closed: {
      cancelled: "The match doesn't start, because the host cancelled it.",
      'not-enough-players': "The match doesn't start. {count} joined and we need at least {min}. You can invite more people and send /newgame again.",
      empty: "The match doesn't start, because everyone left."
    }
  },
  errors: {
    'wrong-phase': "Sorry, you can't do that right now.",
    stale: 'Sorry, that round is already over.',
    'already-joined': "You've already joined.",
    'not-joined': "You're not in this game.",
    'not-host': 'Only the host can do that.',
    'not-enough-players': 'We need at least 4 players to start.',
    'max-extended': "I can't add more time, because 5 minutes is the limit.",
    'extended-too-soon': 'You just got 30 more seconds. Please wait a moment before asking again.',
    dead: "You can't do that any more, because you're out of this match.",
    'no-night-action': "Your role doesn't do anything at night.",
    'invalid-target': "You can't choose that player.",
    'same-protection': 'You protected them last night, so please choose someone else.'
  },
  rules: [
    'Every night the wolves eat someone. Every day the village votes to burn someone.',
    '',
    "The Seer finds out one player's role every night.",
    'The Doctor protects one player each night, but not the same one twice in a row.',
    'Villagers have no special power, but they can talk and vote like everyone else.',
    '',
    'The village wins when every wolf is dead. The wolves win when they are half of whoever is left.',
    'Players who miss two votes in a row leave the match.'
  ].join('\n'),
  guide: {
    menu: 'Which role would you like to know more about?',
    back: 'Back to roles',
    villagerAmount: 'Everyone without another role is a Villager.',
    amounts: {
      always: 'Every match has {amount} {role}.',
      fromPlayers: 'A match needs at least {players} players to have a {role}.',
      ranges: 'A match has {amount} {role} with {from} to {to} players, {rest}.',
      range: '{amount} with {from} to {to}'
    },
    roles: {
      villager: [
        "You're on the village's team and you don't have a special power.",
        "You don't do anything at night.",
        '',
        "During the day you talk and vote. Pay attention to who accuses people without proof and who keeps defending the same person. When someone dies you find out their role, so it helps to go back and check what they said and who voted for them."
      ].join('\n'),
      werewolf: [
        "You're one of the wolves.",
        'Every night you and the other wolves pick someone to eat.',
        '',
        "You know who the other wolves are. If you can't agree on who to eat, the player with the most picks is eaten, and a tie is decided at random. During the day, act like a villager so nobody suspects you. You win when half of the people left are wolves."
      ].join('\n'),
      seer: [
        "You're on the village's team, and you can find out what everyone's role is.",
        "Every night you pick one player, and in the morning I tell you their role.",
        '',
        "If you find a wolf, try to tell the others before you die. Your role is revealed when you die, so they will know you were telling the truth. If you say it too early, though, the wolves will probably eat you that night."
      ].join('\n'),
      doctor: [
        "You're on the village's team, and you can keep people alive.",
        'Every night you pick one player. If the wolves go after them, nobody dies.',
        '',
        "You can protect yourself, but not the same player two nights in a row. Try to guess who the wolves want to eat. It's often someone who is close to finding them."
      ].join('\n')
    }
  },
  settings: {
    current: "I'm polite in this group and I speak English. An admin can change that when there's no game running.",
    rude: 'Rude',
    polite: 'Polite',
    adminOnly: 'Only an admin of this group can change this.',
    locked: 'Please finish the current game first, then you can change this.'
  }
}

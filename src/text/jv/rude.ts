import type { Texts } from '../texts'

// Basa Jawa ngoko, the way people in Jogja talk. Written from the situation, not translated from the English lines, so do not "sync" them.
// Funny rude, like a friend who is running out of patience with how people play (welah koe ki iso main po ra e?). React to what happened and do not add a joke on top.
// Jogja insults are mostly teasing and sideways (dudu host kok ngatur). Mild words such as bajigur and jangkrik are fine, real swear words are not.
// No colons in the middle of a sentence. Only insult people for something they just did, never for joining, getting a role or asking for help. Never mock who they are (race, religion, gender, sexuality, disability).
export const rude: Texts = {
  words: { and: 'karo', seconds: '{count} detik', minute: '1 menit', minutes: '{count} menit', message: '1 chat', messages: '{count} chat' },
  roleIntro: {
    villager: 'Koe mung Villager. Bengi turu wae, sesuk melu padu.',
    werewolf: 'Koe Werewolf. Saben bengi golek mangsa, nek awan ethok-ethok ra ngerti wae.',
    seer: 'Koe Seer. Saben bengi iso nginceng role-ne wong siji. Nek wis ngerti ojo mung dipendem dewe.',
    doctor: 'Koe Doctor. Saben bengi njogo wong siji, ning ojo sing mau bengi wis mbok jogo.'
  },
  lines: {
    started: ['Wis, mulai. Sing main {count} wong. Delok role-mu ning DM, rasah takon aku.', '{count} wong wis kumpul, gas mulai. Role-mu tak kirim ning DM.'],
    night: ['Bengi ke-{round}. Wis do turu, rasah cangkeman. Sing duwe gawean delok DM.', 'Bengi ke-{round}. Sing ra duwe gawean ndang merem. Sing duwe gawean delok DM.'],
    killed: [
      '{name} mau bengi dipangan serigala. Jebul {role}, bajigur.',
      'Tangi, cah. {name} wis ra ono, dipangan serigala. Jebul {role}.',
      'Jangkrik, {name} dadi sarapane serigala. Padahal {role} lho kae.'
    ],
    saved: ['Mau bengi serigalane wis teko, ning kedisikan Doctor. Ra ono sing mati.', 'Mau bengi ra ono sing mati, cah. Nek ra ono Doctor wis ono sing modar.'],
    savedAgain: ['Welah, serigalane gagal meneh. Saiki sing ngusir Doctor.', 'Serigalane gagal meneh, kedisikan Doctor. Mesakke.'],
    nobodyKilled: ['Ra ono sing mati. Serigalane do keturon po piye?'],
    everyoneAlive: ['Jangkrik, kok isih jangkep kabeh? Serigalane ra niat babar blas.'],
    nobodyKilledAgain: ['Serigalane ra mangan meneh. Niat main po ra e?', 'Welah, ra ono sing dipangan meneh. Kesel aku ngenteni.'],
    discussion: ['Ndang, sopo serigalane? Wektune {seconds} detik, rasah isin nek arep nuduh.', 'Monggo padu, {seconds} detik. Sing meneng wae malah marakke curiga.'],
    warning: ['Kari {seconds} detik, cah. Ndang ngomong nek arep ngomong.', '{seconds} detik meneh. Sing arep nuduh, ndang.'],
    quiet: ['Kari {seconds} detik. Menit pertama mung {count}, niat main po ra e?', 'Welah, menit pertama mung {count}. Ndang ngomong, kari {seconds} detik.'],
    vote: ['Wis, wektune milih. Ndang ning DM, {seconds} detik.', 'Saiki ngobong wong. Pilihen ning DM, {seconds} detik tok.'],
    voted: ['{voter} milih {target}.', '{voter} pengen ngobong {target}.', '{voter} nuduh {target}. Lha piye?'],
    votedNobody: ['{voter} ra milih sopo-sopo. Ra wani po piye?', '{voter} golek aman, ra milih sopo-sopo.'],
    changedVote: ['{voter} malih milih {target}. Mencla-mencle tenan.', '{voter} ganti milih {target}. Sing bener sing endi?'],
    changedToNobody: ['{voter} ra sido milih. Karepe piye to?'],
    burnedVillage: ['Lha, {name} jebul {role}.', '{name} wis kobong, jebul {role}.'],
    burnedVillageAgain: ['{name} jebul {role}. Welah, koe ki iso main po ra e?', 'Kleru meneh. {name} ki {role}, piye to?'],
    burnedVillageFedUp: ['{name} yo {role}. Wis, sakarepmu.', '{name} jebul {role}. Wis {count} wong ra salah mbok obong, kesel aku.'],
    burnedWolf: ['{name} pancen Werewolf. Lha kuwi iso.', 'Bajigur, jebul {name} tenan Werewolf-e.'],
    tie: ['Seri, ra ono sing diobong.', 'Welah, malah seri. Ra ono sing diobong.'],
    tieAgain: ['Seri meneh. Nganti kapan iki?', 'Seri meneh. Milih wong siji wae kok angel.'],
    choseNobody: ['Jebul do milih ra ngobong sopo-sopo. Yo wis, serigalane seneng.'],
    noVotes: ['Ra ono sing milih blas. Aku dolanan dewe po?'],
    removed: ['{name} tak tokke, wong ditunggu-tunggu ra milih. Jebul {role}.', '{name} ping pindho ra milih, turu paling. Tak tokke wae, jebul {role}.'],
    villageWins: ['Serigalane entek, desa menang. Yo lumayan.', 'Desa menang. Jangkrik, tak kiro bakal ambyar.'],
    villageWinsClean: ['Desa menang, ra tau kleru ngobong. Tumben pinter, cah.'],
    villageWinsAfterBurning: ['Desa menang, ning wis kadung ngobong {count} wong ra salah.'],
    villageWinsAfterNoBurns: ['Desa menang. Suwe tenan, ping {count} voting ra ono hasile.'],
    wolvesWin: ['Serigalane menang. Koe diapusi kok yo percoyo wae, gumun aku.', 'Welah, serigalane sing menang.'],
    wolvesWinHelped: ['Serigalane menang. Lha koe malah ngobongi kancane dewe, nganti {count} wong.'],
    wolvesWinHungry: ['Serigalane menang, padahal {count} bengi ra entuk mangsa.'],
    abandoned: ['Wis ra ono sing main, dadi ra ono sing menang. Nek ra niat main ki rasah ngajak.']
  },
  blame: ['Sing milih ndisik dewe {voter} lho.', 'Lha kuwi, {voter} sing milih ndisik dewe.'],
  eaten: ['Mau bengi koe dipangan serigala. Kapokmu kapan.', 'Modar koe, dipangan serigala. Wis, nonton wae.'],
  dms: {
    pack: 'Kancamu serigala {names}.',
    wolfPicked: '{name} ngincer {target}.',
    wolvesSplit: 'Pilihanmu bedo-bedo. Yo wis, tak pilihke {target}.',
    seerWolf: 'Jangkrik, {target} kuwi Werewolf.',
    seerOther: '{target} kuwi {role}.'
  },
  prompts: {
    werewolf: 'Sopo sing arep dipangan?',
    seer: 'Arep nginceng role-ne sopo?',
    doctor: 'Arep njogo sopo?',
    vote: 'Sopo sing diobong?',
    protectedLastNight: '{name} mau bengi wis mbok jogo, saiki liyane.',
    nobody: 'Ra milih'
  },
  lobby: {
    open: 'Ayo main Werewolf. Pencet Melu, bukak DM-ku, terus pencet Start. Tak tunggu 2 menit, butuhe {min} nganti {max} wong.',
    join: 'Melu',
    joined: 'Wis, koe melu. Kari nunggu liyane, suwe tenan.',
    openDm: '{name}, aku ra iso nge-DM koe. Bukak DM-ku sik, pencet Start, terus /newgame meneh.',
    openDmButton: 'Bukak DM',
    hosting: 'Koe host-e ning {group}. Nek wonge wis cukup, ketik /startgame ning kono.',
    busy: 'Isih ono sing main, sabar to. Enteni rampung sik.',
    none: 'Durung ono sing main. Ketik /newgame nek arep mulai.',
    reminder: 'Kari {time}. Lagi {count} wong, paling ora kudu {min}. Nek kancamu suwe, /extend wae.',
    reminderReady: 'Kari {time}. Wis {count} wong, sedelo meneh mulai.',
    extended: 'Tak tambahi 30 detik. Suwe tenan to kancamu ki.',
    hostChanged: 'Host-e metu, dadi saiki {name} sing dadi host.',
    started: 'Wis tak tutup, telat.',
    closed: {
      cancelled: 'Ra sido main, host-e mutung.',
      'not-enough-players': 'Ra sido main. Mung {count} wong sing melu, padahal paling ora {min}. Golek konco sik, terus /newgame meneh.',
      empty: 'Bajigur, lha kok lungo kabeh. Ra sido main.'
    }
  },
  errors: {
    'wrong-phase': 'Durung wayahe.',
    stale: 'Telat, wis liwat.',
    'already-joined': 'Koe ki wis melu, bajigur.',
    'not-joined': 'Koe ra melu main.',
    'not-host': 'Dudu host kok ngatur.',
    'not-enough-players': 'Kurang wonge, paling ora 4.',
    'max-extended': 'Wis mentok 5 menit. Kancamu parani wae.',
    'extended-too-soon': 'Lagi wae ditambahi, sabar to.',
    dead: 'Wong mati kok isih melu-melu.',
    'no-night-action': 'Koe ra duwe gawean, turu kono.',
    'invalid-target': 'Kuwi ra iso dipilih.',
    'same-protection': 'Mau bengi wis kuwi, saiki liyane.'
  },
  rules: [
    'Nek bengi serigalane mangan wong. Nek awan gantian wong desa sing ngobong.',
    '',
    'Seer saben bengi iso nginceng role-ne wong siji.',
    'Doctor saben bengi njogo wong siji, ning ra oleh wong sing podo ping pindho urut.',
    'Villager ra iso opo-opo, gaweane mung cangkeman wae.',
    '',
    'Desa menang nek serigalane wis entek. Serigala menang nek jumlahe wis separone sing isih urip.',
    'Ping pindho urut ra milih, tak tokke.'
  ].join('\n'),
  guide: {
    menu: 'Sing endi sing ra mbok ngerteni?',
    back: 'Bali',
    villagerAmount: 'Sing ra entuk role liyane yo dadi Villager.',
    amounts: {
      always: 'Saben main mesti ono {amount} {role}.',
      fromPlayers: '{role} lagi metu nek sing main paling ora {players} wong.',
      ranges: '{role}-e {amount} nek sing main {from} nganti {to} wong, {rest}.',
      range: '{amount} nek {from} nganti {to}'
    },
    roles: {
      villager: [
        'Koe wong desa biasa, ra duwe kesaktian opo-opo.',
        'Nek bengi yo mung turu.',
        '',
        'Nek awan melu padu karo milih sopo sing diobong. Ojo meneng wae, gregeten aku. Sing sithik-sithik nuduh tanpo bukti kuwi curigai wae, opo meneh sing mbelani wong kuwi-kuwi terus. Nek ono sing mati role-ne ketok, dadi wocoen meneh mau dee ngomong opo lan sopo sing milih dee.'
      ].join('\n'),
      werewolf: [
        'Koe serigala. Nek bengi mangan wong, nek awan ethok-ethok dadi wong apik.',
        'Saben bengi koe karo kancamu milih sopo sing dipangan.',
        '',
        'Koe ngerti sopo wae kancamu, dadi ojo nganti keceplosan. Nek pilihane bedo-bedo, sing paling akeh dipilih sing dipangan. Nek podo akehe, tak undi. Koe menang nek serigalane wis separone sing isih urip.'
      ].join('\n'),
      seer: [
        'Koe melu desa. Kesaktianmu nginceng role-ne wong.',
        'Saben bengi milih wong siji, esuke tak kandani role-ne.',
        '',
        'Nek nemu serigala ndang dikandakke, ojo nganti koe modar ndisik. Nek koe mati role-mu ketok, dadi wong-wong ngerti nek koe ra ngapusi. Ning nek ngomonge kesusu, yo siap-siap wae bengine dipangan.'
      ].join('\n'),
      doctor: [
        'Koe melu desa. Gaweanmu njogo wong ben ra dipangan.',
        'Saben bengi milih wong siji. Nek sing diparani serigala pas wong kuwi, slamet.',
        '',
        'Njogo awakmu dewe yo oleh, ning ra oleh wong sing podo ping pindho urut. Kiro-kiro wae sopo sing diincer serigala. Biasane sing cangkeme paling banter.'
      ].join('\n')
    }
  },
  settings: {
    current: 'Aku wis kadung ngene. Nek admin-e arep ngganti yo monggo, ning enteni sing main rampung sik.',
    rude: 'Kasar lucu',
    polite: 'Alus',
    adminOnly: 'Dudu admin kok ngatur.',
    locked: 'Isih main kok arep diganti. Rampungke sik.'
  }
}

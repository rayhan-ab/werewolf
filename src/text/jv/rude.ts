import type { Texts } from '../texts'

// Basa Jawa ngoko, the way people in Jogja talk. Written from the situation, not translated from the English lines, so do not "sync" them.
// Jogja insults are mostly teasing and sideways (dudu host kok ngatur), with bajigur as the strongest word. Genital words stay out.
// No colons in the middle of a sentence. Never mock who they are (race, religion, gender, sexuality, disability), so no picek, budheg or lonte.
export const rude: Texts = {
  words: { and: 'karo', seconds: '{count} detik', minute: '1 menit', minutes: '{count} menit' },
  roleIntro: {
    villager: 'Kowe mung Villager. Bengi turu wae, sesuk melu padu.',
    werewolf: 'Kowe Werewolf, cah. Saben bengi golek mangsa, nek awan ethok-ethok ra ngerti wae.',
    seer: 'Kowe Seer. Saben bengi iso nginceng role-ne wong siji. Nek wis ngerti ojo mung dipendem dewe.',
    doctor: 'Kowe Doctor. Saben bengi njogo wong siji, ning ojo sing mau bengi wis mbok jogo.'
  },
  lines: {
    started: ['Wis, mulai. Sing main {count} wong. Delok role-mu ning DM, rasah takon aku.', '{count} wong wis kumpul, gas mulai. Role-mu tak kirim ning DM.'],
    night: ['Bengi ke-{round}. Wis do turu, rasah cangkeman. Sing duwe gawean delok DM.', 'Bengi ke-{round}. Sing ra duwe gawean ndang merem, cah. Sing duwe gawean delok DM.'],
    killed: [
      '{name} mau bengi dipangan serigala. Jebule {role}, cah.',
      'Tangi, cah. {name} wis ra ono, dipangan serigala. Jebule {role}.',
      'Bajigur, {name} dadi sarapane serigala. Padahal {role} lho kae.'
    ],
    saved: ['Mau bengi serigalane wis teko, ning kedisikan Doctor. Ra ono sing mati.', 'Slamet kabeh, cah. Nek ra ono Doctor wis ono sing modar.'],
    nobodyKilled: ['Ra ono sing mati. Serigalane do keturon po piye, cah?', 'Jangkrik, kok isih jangkep kabeh? Serigalane ra niat babar blas.'],
    discussion: ['Ndang, sopo serigalane? Wektune {seconds} detik, rasah isin nek arep nuduh.', 'Monggo padu, {seconds} detik. Sing meneng wae malah marakke curiga.'],
    warning: ['Kari {seconds} detik, cah. Ndang ngomong nek arep ngomong.', '{seconds} detik meneh. Kok malah do meneng, cah?'],
    vote: ['Wis, rasah cangkeman wae. Ndang milih ning DM, wektune {seconds} detik.', 'Saiki ngobong wong. Pilihen ning DM, {seconds} detik tok.'],
    voted: ['{voter} milih {target}.', '{voter} pengen ngobong {target}.', '{voter} nuduh {target}. Lha piye, {target}, meneng wae po?'],
    votedNobody: ['{voter} ra milih sopo-sopo. Ra wani po piye?', '{voter} golek aman, ra milih sopo-sopo.'],
    changedVote: ['{voter} malih milih {target}. Mencla-mencle, cah.', '{voter} ganti milih {target}. Lha mau jare yakin.'],
    changedToNobody: ['{voter} ra sido milih. Karepe piye to?'],
    burnedVillage: ['{name} wis kobong, jebule {role}. Pekok kabeh, cah.', 'Sing mbok obong ki {role}. {name} ra salah opo-opo, pekok.'],
    burnedWolf: ['{name} pancen Werewolf. Tumben bener, cah.', 'Jangkrik, jebule {name} tenan Werewolf-e.'],
    nobodyBurned: ['Wis padu dowo-dowo, jebul ra sido ngobong sopo-sopo.', 'Ra ono sing diobong. Serigalane ngguyu kae, kampret.'],
    removed: ['{name} tak tokke, wong ditunggu-tunggu ra nongol. Jebule {role}.', '{name} ping pindho ra milih, turu paling. Tak tokke wae, jebule {role}.'],
    villageWins: ['Serigalane entek, desa menang. Tumben pinter, cah.', 'Desa menang. Jangkrik, tak kiro bakal ambyar.'],
    wolvesWin: ['Serigalane menang. Lha kowe malah ngobongi kancane dewe, pekok.', 'Serigalane menang. Ket mau kowe diapusi kok yo percoyo wae, bego.'],
    abandoned: ['Do bubar kabeh, ra ono sing menang. Lha mau sing ngajak main sopo, cah?']
  },
  eaten: ['Mau bengi kowe dipangan serigala. Kapokmu kapan.', 'Modar kowe, dipangan serigala. Wis, nonton wae.'],
  dms: {
    pack: 'Kancamu serigala {names}.',
    wolfPicked: '{name} ngincer {target}.',
    wolvesSplit: 'Ditunggu ra kompak-kompak, yo wis tak pilihke {target}.',
    seerWolf: 'Bajigur, {target} kuwi Werewolf.',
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
    joined: 'Wis, kowe melu. Kari nunggu liyane, suwe tenan.',
    openDm: '{name}, aku ra iso nge-DM kowe. Bukak DM-ku sik, pencet Start, terus /newgame meneh.',
    openDmButton: 'Bukak DM',
    hosting: 'Kowe host-e ning {group}. Nek wonge wis cukup, ketik /startgame ning kono.',
    busy: 'Isih ono sing main, cah. Enteni rampung sik.',
    none: 'Durung ono sing main. Ketik /newgame nek arep mulai.',
    reminder: 'Kari {time}. Lagi {count} wong, paling ora kudu {min}. Nek kancamu suwe, /extend wae.',
    reminderReady: 'Kari {time}. Wis {count} wong, sedelo meneh mulai.',
    extended: 'Tak tambahi 30 detik. Kandani kancamu kon cepet, cah.',
    hostChanged: 'Host-e saiki {name}. Sing sabar yo.',
    started: 'Wis tak tutup, telat.',
    closed: {
      cancelled: 'Ra sido main, host-e mutung.',
      'not-enough-players': 'Ra sido main. Mung {count} wong sing melu, padahal paling ora {min}. Golek konco sik, terus /newgame meneh.',
      empty: 'Jangkrik, lha kok lungo kabeh. Ra sido main.'
    }
  },
  errors: {
    'wrong-phase': 'Durung wayahe.',
    stale: 'Telat, wis liwat.',
    'already-joined': 'Kowe ki wis melu, bajigur.',
    'not-joined': 'Kowe ra melu main.',
    'not-host': 'Dudu host kok ngatur.',
    'not-enough-players': 'Kurang wonge, paling ora 4.',
    'max-extended': 'Wis mentok 5 menit. Kancamu parani wae.',
    'extended-too-soon': 'Lagi wae ditambahi, sabar to, cah.',
    dead: 'Wong mati kok isih melu-melu.',
    'no-night-action': 'Kowe ra duwe gawean, turu kono.',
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
    menu: 'Sing endi sing ra mbok ngerteni, pekok?',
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
        'Kowe wong desa biasa, ra duwe kesaktian opo-opo.',
        'Nek bengi yo mung turu.',
        '',
        'Nek awan melu padu karo milih sopo sing diobong. Ojo meneng wae, cah. Sing sithik-sithik nuduh tanpo bukti kuwi curigai wae, opo meneh sing mbelani wong kuwi-kuwi terus. Nek ono sing mati role-ne ketok, dadi wocoen meneh mau dee ngomong opo lan sopo sing milih dee.'
      ].join('\n'),
      werewolf: [
        'Kowe serigala. Nek bengi mangan wong, nek awan ethok-ethok dadi wong apik.',
        'Saben bengi kowe karo kancamu milih sopo sing dipangan.',
        '',
        'Kowe ngerti sopo wae kancamu, dadi ojo nganti keceplosan, cah. Nek pilihane bedo-bedo, sing paling akeh dipilih sing dipangan. Nek podo akehe, tak undi. Kowe menang nek serigalane wis separone sing isih urip.'
      ].join('\n'),
      seer: [
        'Kowe melu desa. Kesaktianmu nginceng role-ne wong.',
        'Saben bengi milih wong siji, esuke tak kandani role-ne.',
        '',
        'Nek nemu serigala ndang dikandakke, ojo nganti kowe modar ndisik. Nek kowe mati role-mu ketok, dadi wong-wong ngerti nek kowe ra ngapusi. Ning nek ngomonge kesusu, yo siap-siap wae bengine dipangan.'
      ].join('\n'),
      doctor: [
        'Kowe melu desa. Gaweanmu njogo wong ben ra dipangan.',
        'Saben bengi milih wong siji. Nek sing diparani serigala pas wong kuwi, slamet.',
        '',
        'Njogo awakmu dewe yo oleh, ning ra oleh wong sing podo ping pindho urut. Kiro-kiro wae sopo sing diincer serigala. Biasane sing cangkeme paling banter.'
      ].join('\n')
    }
  },
  settings: {
    current: 'Ning grup iki aku ngomong Jowo sakkarepku. Nek ra seneng, kon admin ngganti pas ra ono sing main, cah.',
    rude: 'Kasar',
    polite: 'Alus',
    adminOnly: 'Dudu admin kok ngatur, cah.',
    locked: 'Isih main kok arep diganti. Rampungke sik.'
  }
}

import type { Texts } from '../texts'

// Bahasa Indonesia the way someone from Ngawi talks (walah, amboi, alamak, ndak, toh, and now and then loh ya), with aku, kamu and kalian. Casual, but never an insult.
// It has its own lines and is not a translation of the English ones, so do not "sync" them. No colons in the middle of a sentence.
export const polite: Texts = {
  words: { and: 'dan', seconds: '{count} detik', minute: '1 menit', minutes: '{count} menit', message: '1 chat', messages: '{count} chat' },
  roleIntro: {
    villager: 'Kamu Villager. Malem tidur aja, siangnya ikut ngobrol sama vote.',
    werewolf: 'Amboi, kamu Werewolf. Tiap malem makan orang, siangnya pura-pura ndak tau.',
    seer: 'Kamu Seer. Tiap malem bisa liat role satu orang. Kalo udah tau, jangan disimpen sendiri.',
    doctor: 'Kamu Doctor. Tiap malem jagain satu orang, tapi ndak boleh orang yang sama dua malem berturut-turut.'
  },
  lines: {
    started: ['Yuk mulai, yang main {count} orang. Role-nya udah di DM, dibaca dulu.', '{count} orang udah kumpul, kita mulai. Cek role di DM.'],
    night: ['Malam {round}. Tidur, tidur. Yang ada tugas cek DM.', 'Malam {round}. Yang ndak ada kerjaan merem aja, yang ada kerjaan cek DM.'],
    killed: [
      'Alamak, {name} semalem dimakan serigala. Ternyata {role}.',
      'Pagi semua. {name} udah ndak ada, dimakan serigala. Ternyata {role}.',
      'Walah, {name} jadi sarapan serigala. Padahal {role} loh itu.'
    ],
    saved: ['Serigalanya udah dateng, tapi keduluan Doctor. Ndak ada yang mati.', 'Amboi, semalem ndak ada yang mati. Makasih, Doctor.'],
    savedAgain: ['Serigalanya gagal lagi, kali ini keduluan Doctor.'],
    nobodyKilled: ['Pagi semua. Semalem ndak ada yang mati.', 'Semalem ndak ada yang mati. Serigalanya ketiduran apa ya?'],
    everyoneAlive: ['Walah, masih lengkap semua. Serigalanya libur ini kayaknya.'],
    nobodyKilledAgain: ['Serigalanya ndak makan lagi, jadi ndak ada yang mati.'],
    discussion: ['Ayo, siapa serigalanya? Waktunya {seconds} detik.', 'Silakan ngobrol {seconds} detik. Kalo ada yang aneh, bilang aja.'],
    warning: ['Sisa {seconds} detik. Yang mau nuduh, silakan.', 'Tinggal {seconds} detik loh ya. Kalo tau sesuatu, ngomong aja.'],
    quiet: ['Sisa {seconds} detik, semenit pertama baru {count}. Ayo ngobrol toh, siapa yang mencurigakan?'],
    vote: ['Waktunya vote. Pilih di DM, {seconds} detik.', 'Ayo vote di DM. Waktunya {seconds} detik.'],
    voted: ['{voter} vote {target}.', '{voter} curiga sama {target}.', '{voter} milih {target}.'],
    votedNobody: ['{voter} ndak milih siapa-siapa.', '{voter} ndak mau bakar siapa-siapa hari ini.'],
    changedVote: ['{voter} pindah ke {target}.', 'Walah, {voter} ganti jadi {target}.'],
    changedToNobody: ['{voter} ndak jadi milih.'],
    burnedVillage: ['Walah, {name} ternyata {role} loh ya.', 'Alamak, {name} itu {role}, bukan serigala.'],
    burnedVillageAgain: ['Alamak, bukan serigala lagi. {name} ternyata {role}.'],
    burnedVillageFedUp: ['Walah, {name} juga {role}. Udah {count} orang ndak salah yang dibakar, pelan-pelan aja mikirnya.'],
    burnedWolf: ['Amboi, {name} beneran Werewolf. Pinter kalian.', 'Nah, {name} ternyata Werewolf. Mantap.'],
    tie: ['Seri, jadi ndak ada yang dibakar.'],
    tieAgain: ['Walah, seri lagi. Ndak ada yang dibakar.'],
    choseNobody: ['Kalian milih ndak bakar siapa-siapa hari ini.'],
    noVotes: ['Ndak ada yang vote, jadi ndak ada yang dibakar.'],
    removed: ['{name} dua kali ndak vote, jadi aku keluarin dulu. Dia {role}.', '{name} kayaknya lagi sibuk, jadi aku keluarin dulu. Ternyata {role}.'],
    villageWins: ['Serigalanya abis, desa menang. Mantap!', 'Amboi, desa menang. Seru juga ya.'],
    villageWinsClean: ['Desa menang dan ndak salah bakar sekali pun. Amboi, pinter semua!'],
    villageWinsAfterBurning: ['Desa menang, walaupun {count} orang ndak salah sempet kebakar. Selamat!'],
    villageWinsAfterNoBurns: ['Desa menang juga akhirnya, walaupun {count} kali vote ndak ada hasilnya. Selamat!'],
    wolvesWin: ['Serigalanya menang. Pinter juga ngibulnya.', 'Walah, serigalanya yang menang. Main lagi yuk.'],
    wolvesWinHelped: ['Serigalanya menang, soalnya {count} orang ndak salah malah kebakar. Main lagi yuk.'],
    wolvesWinHungry: ['Amboi, serigalanya menang, padahal {count} malem ndak dapet mangsa.'],
    abandoned: ['Ndak ada yang main lagi, jadi ndak ada yang menang.']
  },
  eaten: ['Alamak, semalem kamu dimakan serigala. Nonton dulu ya.', 'Walah, kamu dimakan serigala. Tenang, masih bisa nonton.'],
  dms: {
    pack: 'Temen serigalamu {names}.',
    wolfPicked: '{name} mau makan {target}.',
    wolvesSplit: 'Pilihan kalian beda-beda, jadi aku pilihin {target}.',
    seerWolf: 'Alamak, {target} itu Werewolf.',
    seerOther: '{target} itu {role}.'
  },
  prompts: {
    werewolf: 'Mau makan siapa?',
    seer: 'Mau liat role siapa?',
    doctor: 'Mau jagain siapa?',
    vote: 'Mau bakar siapa?',
    protectedLastNight: 'Semalem kamu udah jagain {name}, pilih yang lain.',
    nobody: 'Ndak ada'
  },
  lobby: {
    open: 'Ayo main Werewolf. Pencet Gabung, buka DM-ku, terus pencet Start. Aku tunggu 2 menit, butuhnya {min} sampe {max} orang.',
    join: 'Gabung',
    joined: 'Udah, kamu masuk. Tinggal nunggu yang lain.',
    openDm: '{name}, aku belum bisa DM kamu. Pencet Start dulu di DM-ku, terus coba /newgame lagi.',
    openDmButton: 'Buka DM',
    hosting: 'Kamu host-nya di {group}. Kalo orangnya udah cukup, ketik /startgame di sana.',
    busy: 'Di sini masih ada yang main, tunggu selesai dulu ya.',
    none: 'Belum ada yang main. Ketik /newgame kalo mau mulai.',
    reminder: 'Sisa {time} buat gabung. Baru {count} orang, minimal {min}. Kalo masih nunggu temen, pake /extend.',
    reminderReady: 'Sisa {time} buat gabung. Udah {count} orang, bentar lagi mulai.',
    extended: 'Oke, aku tambahin 30 detik.',
    hostChanged: 'Host-nya keluar, jadi sekarang {name} yang jadi host.',
    started: 'Udah mulai loh ya, ikut yang berikutnya aja.',
    closed: {
      cancelled: 'Ndak jadi main, dibatalin sama host-nya.',
      'not-enough-players': 'Ndak jadi main. Baru {count} orang yang masuk, padahal minimal {min}. Ajak temen lagi, terus /newgame.',
      empty: 'Ndak jadi main, orangnya pergi semua.'
    }
  },
  errors: {
    'wrong-phase': 'Sekarang belum bisa.',
    stale: 'Telat, udah lewat.',
    'already-joined': 'Kamu udah masuk kok.',
    'not-joined': 'Kamu ndak ikut main yang ini.',
    'not-host': 'Cuma host yang bisa.',
    'not-enough-players': 'Orangnya kurang, minimal 4.',
    'max-extended': 'Udah mentok 5 menit, ndak bisa ditambah lagi.',
    'extended-too-soon': 'Baru aja ditambahin 30 detik, tunggu bentar ya.',
    dead: 'Kamu udah mati, sekarang nonton aja.',
    'no-night-action': 'Malem kamu ndak ada kerjaan, tidur aja.',
    'invalid-target': 'Yang itu ndak bisa dipilih.',
    'same-protection': 'Semalem udah yang itu, sekarang yang lain.'
  },
  rules: [
    'Tiap malem serigala makan satu orang. Tiap siang desa bakar satu orang.',
    '',
    'Seer bisa tau role satu orang tiap malem.',
    'Doctor jagain satu orang tiap malem, ndak boleh orang yang sama dua malem berturut-turut.',
    'Villager ndak punya kekuatan, tapi bisa ikut ngobrol sama vote.',
    '',
    'Desa menang kalo semua serigala mati. Serigala menang kalo jumlahnya udah setengah dari yang masih hidup.',
    'Dua kali berturut-turut ndak vote, aku keluarin.'
  ].join('\n'),
  guide: {
    menu: 'Mau tau role yang mana?',
    back: 'Balik ke daftar role',
    villagerAmount: 'Kalo ndak dapet role lain, berarti kamu Villager.',
    amounts: {
      always: 'Tiap match ada {amount} {role}.',
      fromPlayers: '{role} baru ada kalo yang main minimal {players} orang.',
      ranges: 'Ada {amount} {role} kalo yang main {from} sampe {to} orang, {rest}.',
      range: '{amount} kalo {from} sampe {to}'
    },
    roles: {
      villager: [
        'Kamu di pihak desa dan ndak punya kekuatan apa-apa.',
        'Malem ya tidur aja.',
        '',
        'Siangnya ikut ngobrol sama vote. Liat siapa yang nuduh tanpa bukti dan siapa yang belain orang yang sama terus. Kalo ada yang mati, role-nya ketauan, jadi scroll ke atas dan cek dia ngomong apa sama siapa yang vote dia.'
      ].join('\n'),
      werewolf: [
        'Kamu serigala. Malem makan orang, siangnya pura-pura jadi orang baik.',
        'Tiap malem kamu sama serigala lain milih siapa yang dimakan.',
        '',
        'Kamu tau siapa aja serigalanya, jadi jangan sampe keceplosan. Kalo pilihannya beda-beda, yang paling banyak dipilih yang dimakan, dan kalo seri aku pilih acak. Kamu menang kalo setengah dari yang masih hidup itu serigala.'
      ].join('\n'),
      seer: [
        'Kamu di pihak desa, dan kamu bisa tau role orang.',
        'Tiap malem pilih satu orang, paginya aku kasih tau role-nya.',
        '',
        'Kalo nemu serigala, bilang ke yang lain sebelum kamu dimakan. Role-mu ketauan pas kamu mati, jadi mereka bakal tau kamu ndak ngibul. Tapi kalo ngomongnya buru-buru, bisa-bisa malemnya kamu yang dimakan.'
      ].join('\n'),
      doctor: [
        'Kamu di pihak desa. Kerjaanmu jagain orang biar ndak dimakan.',
        'Tiap malem pilih satu orang. Kalo serigala nyerang dia, ndak ada yang mati.',
        '',
        'Jagain diri sendiri boleh, tapi ndak boleh orang yang sama dua malem berturut-turut. Tebak aja siapa yang diincer serigala. Biasanya yang udah hampir tau siapa mereka.'
      ].join('\n')
    }
  },
  settings: {
    current: 'Di grup ini aku ngomongnya baik-baik. Admin boleh ganti, tapi tunggu yang main selesai dulu.',
    rude: 'Kasar lucu',
    polite: 'Sopan',
    adminOnly: 'Cuma admin yang bisa ganti.',
    locked: 'Masih ada yang main, tunggu selesai dulu ya.'
  }
}

import type { Texts } from '../texts'

// Bahasa Indonesia the way someone from Ngawi talks (walah, amboi, alamak, ndak, toh, and now and then loh ya), with aku, kamu and kalian.
// It has its own lines and is not a translation of the English ones, so do not "sync" them. No colons in the middle of a sentence.
// The Ngawi way of talking is often not rude by itself, so the insults have to come from the line. Funny rude, like a friend who is running out of patience with how people play. React to what happened and do not add a joke on top. Mild words are fine, real swear words are not. Only insult people for something they just did, never for joining, getting a role or asking for help. Never mock who they are (race, religion, gender, sexuality, disability).
export const rude: Texts = {
  words: { and: 'dan', seconds: '{count} detik', minute: '1 menit', minutes: '{count} menit', message: '1 chat', messages: '{count} chat' },
  roleIntro: {
    villager: 'Kamu cuma Villager. Malem ndak bisa apa-apa, jadi pas diskusi jangan diem aja.',
    werewolf: 'Amboi, kamu Werewolf. Tiap malem makan orang, siangnya ngibul, dan awas kalo sampe ketauan.',
    seer: 'Kamu Seer. Tiap malem bisa liat role satu orang. Kalo udah tau ya cerita, jangan keburu mampus.',
    doctor: 'Kamu Doctor. Tiap malem jagain satu orang, tapi ndak boleh orang yang sama dua malem berturut-turut.'
  },
  lines: {
    started: [
      'Mulai juga akhirnya. Yang main {count} orang. Role-nya di DM, dibaca dulu loh ya, jangan dikit-dikit nanya aku.',
      '{count} orang ikut, kita mulai. Cek role di DM, abis itu ngibul sana, kalian kan jago.'
    ],
    night: ['Malam {round}. Tidur sana, jangan bacot. Yang ada tugas cek DM.', 'Malam {round}. Yang ndak ada kerjaan merem aja. Yang ada kerjaan, kerjain di DM.'],
    killed: [
      'Alamak, {name} mampus dimakan serigala. Ternyata {role}.',
      'Pagi semua. {name} udah ndak ada, dimakan serigala. Ternyata {role}.',
      'Walah, {name} jadi sarapan serigala. Padahal {role}, sialan.'
    ],
    saved: ['Serigalanya udah dateng, tapi diusir Doctor. Ndak jadi ada yang mampus.', 'Amboi, semalem ndak ada yang mampus. Hoki doang itu, bilang makasih sana sama Doctor.'],
    savedAgain: ['Serigalanya gagal lagi loh ya, diusir Doctor. Payah.', 'Gagal lagi serigalanya, kali ini gara-gara Doctor. Cupu amat.'],
    nobodyKilled: ['Semalem ndak ada yang mati. Lha serigalanya ngapain aja, ndak becus.'],
    everyoneAlive: ['Walah, kok masih lengkap semua? Serigalanya ndak guna.'],
    nobodyKilledAgain: ['Serigalanya ndak makan lagi. Niat main ndak sih, sialan?', 'Alamak, ndak ada yang dimakan lagi. Serigala kok bego.'],
    discussion: ['Ayo, siapa serigalanya? Waktunya {seconds} detik, otaknya dipake.', 'Silakan bacot {seconds} detik. Ada yang ngibul di sini, cari sampe ketemu.'],
    warning: ['Sisa {seconds} detik. Yang mau nuduh buruan, jangan cupu.', 'Tinggal {seconds} detik. Kalo tau sesuatu ya ngomong, jangan planga-plongo.'],
    quiet: ['Sisa {seconds} detik. Semenit pertama cuma {count}, ini pada main apa tidur?', 'Alamak, semenit pertama cuma {count}. Punya mulut dipake toh, sisa {seconds} detik.'],
    vote: ['Waktunya bakar orang. Vote di DM, {seconds} detik, jangan lelet.', 'Udah, vote sana di DM. Waktunya {seconds} detik, jangan kebanyakan mikir.'],
    voted: ['{voter} vote {target}.', '{voter} nuduh {target}.', '{voter} yakin banget {target} biang keroknya.', 'Amboi, {voter} vote {target}.', '{voter} nuduh {target}. Ayo jawab, jangan kabur.'],
    votedNobody: ['{voter} ndak milih siapa-siapa. Cupu amat.', '{voter} ndak milih siapa-siapa. Terus ngapain ikut main?'],
    changedVote: ['Walah, {voter} pindah ke {target}. Plin-plan amat, kampret.', '{voter} ganti jadi {target}. Yang bener yang mana toh?'],
    changedToNobody: ['{voter} batal vote. Dasar cupu.'],
    burnedVillage: ['Walah, {name} ternyata {role} loh ya. Matanya dipake toh.', 'Alamak, {name} itu {role}. Bego amat kalian.'],
    burnedVillageAgain: ['{name} itu {role}. Salah lagi, detektif abal-abal emang.', 'Alamak, {name} ternyata {role}. Kalian ini bisa main ndak sih?'],
    burnedVillageFedUp: [
      '{name} juga {role}. Udah {count} orang ndak salah kalian bakar, begonya kok ndak abis-abis.',
      'Walah, {name} {role} juga. Sak karepmu lah, capek aku sama orang bego.'
    ],
    burnedWolf: ['Amboi, {name} beneran Werewolf. Tumben otaknya jalan.', 'Nah, {name} ternyata Werewolf. Ada gunanya juga kalian.'],
    tie: ['Seri, jadi ndak ada yang dibakar. Payah.', 'Malah seri. Ndak ada yang dibakar, ndak guna.'],
    tieAgain: ['Seri lagi. Milih satu orang aja ndak becus.', 'Alamak, seri lagi. Mau sampe kapan ini, lelet amat.'],
    choseNobody: ['Kalian milih ndak bakar siapa-siapa. Cupu, serigalanya seneng itu.'],
    noVotes: ['Walah, ndak ada yang vote satu pun. Aku main sendiri ini, sialan?'],
    removed: ['{name} dua kali ndak vote, ndak guna, jadi aku tendang. Dia {role}.', '{name} dua kali ndak vote. Aku tendang aja si kampret, ternyata {role}.'],
    villageWins: ['Desa menang, serigalanya abis. Orang bego bisa menang juga ternyata.', 'Amboi, desa menang loh ya. Hoki doang itu.'],
    villageWinsClean: ['Desa menang dan ndak salah bakar sekali pun. Amboi, kirain bego semua.'],
    villageWinsAfterBurning: ['Desa menang loh ya, tapi udah bakar {count} orang ndak salah. Menang kok malu-maluin.'],
    villageWinsAfterNoBurns: ['Desa menang juga akhirnya, padahal {count} kali vote ndak ada hasilnya. Lelet amat.'],
    wolvesWin: ['Serigala menang. Alamak, dikibulin kok ya percaya aja, bego.', 'Walah, serigalanya yang menang. Payah kalian, ndak becus.'],
    wolvesWinHelped: ['Serigala menang. Lha wong {count} orang ndak salah malah kalian bakar sendiri, bego.'],
    wolvesWinHungry: ['Amboi, serigala cupu gini kok menang, padahal {count} malem ndak dapet mangsa.'],
    abandoned: ['Ndak ada yang main lagi, jadi ndak ada yang menang. Kalo ndak niat ya jangan ngajak, kampret.']
  },
  blame: ['Yang pertama vote {voter}, salahin aja dia.', 'Nah loh, {voter} tuh yang pertama vote.'],
  eaten: ['Walah, mampus kamu dimakan serigala. Udah, nonton aja.', 'Alamak, semalem kamu dimakan serigala. Rasain.'],
  dms: {
    pack: 'Temen serigalamu {names}.',
    wolfPicked: '{name} mau makan {target}.',
    wolvesSplit: 'Pilihan kalian beda-beda, payah. Udah, aku pilihin {target}.',
    seerWolf: 'Alamak, {target} itu Werewolf, sialan.',
    seerOther: '{target} cuma {role}.'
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
    joined: 'Udah, kamu masuk. Tinggal nunggu yang lain, lama amat.',
    openDm: '{name}, aku ndak bisa DM kamu. Pencet Start dulu di DM-ku, terus coba /newgame lagi.',
    openDmButton: 'Buka DM',
    hosting: 'Kamu host-nya di {group}. Kalo orangnya udah cukup, ketik /startgame di sana.',
    busy: 'Di sini masih ada yang main, sialan. Kelarin dulu yang itu.',
    none: 'Ndak ada yang main. Ketik /newgame dulu.',
    reminder: 'Sisa {time} buat gabung. Baru {count} orang, padahal minimal {min}. Kalo temenmu lelet, pake /extend.',
    reminderReady: 'Sisa {time} buat gabung. Udah {count} orang, bentar lagi mulai.',
    extended: 'Walah, ya udah, aku tambahin 30 detik. Temenmu lelet amat.',
    hostChanged: 'Host-nya keluar, jadi sekarang {name} yang jadi host.',
    started: 'Udah aku tutup, telat.',
    closed: {
      cancelled: 'Ndak jadi main, host-nya cupu.',
      'not-enough-players': 'Ndak jadi main. Yang masuk cuma {count} orang, padahal minimal {min}. Cari temen dulu, terus /newgame lagi.',
      empty: 'Alamak, kok kabur semua? Ndak jadi main, dasar cupu.'
    }
  },
  errors: {
    'wrong-phase': 'Sekarang ndak bisa, sabar kenapa sih.',
    stale: 'Telat, udah lewat. Lelet sih.',
    'already-joined': 'Walah, kamu itu udah masuk, bego.',
    'not-joined': 'Kamu ndak ikut main kok.',
    'not-host': 'Bukan host kok ngatur.',
    'not-enough-players': 'Orangnya kurang, minimal 4. Bisa ngitung ndak?',
    'max-extended': 'Udah mentok 5 menit. Seret temenmu ke sini, jangan gangguin aku.',
    'extended-too-soon': 'Baru aja ditambahin, jangan ngelunjak.',
    dead: 'Udah mampus kok masih ikut-ikutan.',
    'no-night-action': 'Kamu ndak ada kerjaan, tidur sana.',
    'invalid-target': 'Yang itu ndak bisa dipilih.',
    'same-protection': 'Semalem udah yang itu, sekarang yang lain.'
  },
  rules: [
    'Tiap malem serigala makan satu orang. Tiap siang desa bakar satu orang.',
    '',
    'Seer bisa tau role satu orang tiap malem.',
    'Doctor jagain satu orang tiap malem, ndak boleh orang yang sama dua malem berturut-turut.',
    'Villager ndak bisa apa-apa, kerjaannya bacot aja.',
    '',
    'Desa menang kalo semua serigala mati. Serigala menang kalo jumlahnya udah setengah dari yang masih hidup.',
    'Dua kali berturut-turut ndak vote, aku tendang.'
  ].join('\n'),
  guide: {
    menu: 'Mau tau role yang mana? Dibaca, abis ini jangan nanya lagi.',
    back: 'Balik ke daftar role',
    villagerAmount: 'Kalo ndak dapet role lain, ya berarti kamu Villager.',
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
        'Siangnya ikut ngomong sama vote, jangan diem aja. Liat siapa yang nuduh tanpa bukti dan siapa yang belain orang yang sama terus. Kalo ada yang mati, role-nya ketauan, jadi scroll ke atas dan cek dia ngomong apa sama siapa yang vote dia.'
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
        'Kalo nemu serigala ya bilang, jangan sampe kamu mati duluan. Role-mu ketauan pas kamu mati, jadi mereka bakal tau kamu ndak ngibul. Tapi kalo ngomongnya buru-buru, siap-siap aja malemnya dimakan.'
      ].join('\n'),
      doctor: [
        'Kamu di pihak desa. Kerjaanmu jagain orang biar ndak dimakan.',
        'Tiap malem pilih satu orang. Kalo serigala nyerang dia, ndak ada yang mati.',
        '',
        'Jagain diri sendiri boleh, tapi ndak boleh orang yang sama dua malem berturut-turut. Tebak aja siapa yang diincer serigala. Biasanya yang udah tau siapa mereka.'
      ].join('\n')
    }
  },
  settings: {
    current: 'Aku emang gini ngomongnya, jangan baperan. Admin boleh ganti, tapi tunggu yang main selesai dulu.',
    rude: 'Kasar lucu',
    polite: 'Sopan',
    adminOnly: 'Bukan admin kok ngatur.',
    locked: 'Masih main kok mau diganti. Kelarin dulu.'
  }
}

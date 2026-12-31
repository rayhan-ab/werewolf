import type { Texts } from '../texts'

// Bahasa Indonesia, gua and lo, the way people in Jakarta talk down to a friend who plays badly. The Ngawi way of talking is for the polite tone, because it sounds too friendly here.
// It has its own lines and is not a translation of the English ones, so do not "sync" them. No colons in the middle of a sentence.
// Funny rude, like a friend who is running out of patience with how people play. React to what happened and do not add a joke on top. Mild words are fine, real swear words are not. Only insult people for something they just did, never for joining, getting a role or asking for help. Never mock who they are (race, religion, gender, sexuality, disability).
export const rude: Texts = {
  words: { and: 'dan', seconds: '{count} detik', minute: '1 menit', minutes: '{count} menit', message: '1 chat', messages: '{count} chat' },
  roleIntro: {
    villager: 'Lo Villager. Malem lo gak bisa apa-apa, jadi pas diskusi jangan diem doang.',
    werewolf: 'Lo Werewolf. Makanin orang terus ngibul, dan awas aja kalo sampe ketauan.',
    seer: 'Lo Seer. Tiap malem lo bisa liat role satu orang. Kalo udah tau ya cerita, jangan keburu mampus.',
    doctor: 'Lo Doctor. Tiap malem lo jagain satu orang, tapi gak boleh orang yang sama dua malem berturut-turut.'
  },
  lines: {
    started: ['Match mulai, yang main {count} orang. Baca role lo di DM, jangan dikit-dikit nanya gua.', '{count} orang ikut. Cek role lo di DM, terus sana saling ngibul.'],
    night: ['Malam {round}. Tidur lo semua, jangan bacot. Yang punya kerjaan, kerjain di DM.', 'Malam {round}. Tutup mulut, tidur. Yang ada tugas cek DM, jangan nunggu gua suruh dua kali.'],
    killed: [
      'Mampus, {name} dimakan serigala. Ternyata {role}.',
      'Pagi. {name} udah mampus dimakan serigala. Ternyata {role}.',
      '{name} jadi makanan serigala semalem. Padahal {role}, sialan.'
    ],
    saved: ['Serigalanya udah dateng, tapi diusir Doctor. Gak jadi ada yang mampus.', 'Harusnya semalem ada yang mampus. Hoki doang lo pada, bilang makasih sana ke Doctor.'],
    savedAgain: ['Serigalanya gagal lagi, diusir Doctor. Ampas banget.', 'Gagal lagi. Serigala kok kalah sama Doctor, cupu.'],
    nobodyKilled: ['Semalem gak ada yang mati. Woy serigala, lo ngapain aja, bego?'],
    everyoneAlive: ['Masih lengkap semua. Serigalanya gak guna banget, sumpah.'],
    nobodyKilledAgain: ['Serigalanya gak makan lagi. Kalo gak niat main, keluar aja lo.', 'Gak ada yang dimakan lagi. Disuruh milih satu orang aja gak becus, ampas.'],
    discussion: ['Buruan, siapa serigalanya? Waktu lo {seconds} detik, otaknya dipake.', 'Silakan bacot {seconds} detik. Ada yang ngibul di sini, cari sampe ketemu.'],
    warning: ['Sisa {seconds} detik. Yang mau nuduh buruan, jangan cupu.', 'Tinggal {seconds} detik. Tau sesuatu ya ngomong, jangan planga-plongo.'],
    quiet: ['Sisa {seconds} detik. Semenit pertama cuma {count}, lo pada main apa numpang doang?', 'Semenit pertama cuma {count}. Punya mulut dipake, woy. Sisa {seconds} detik.'],
    vote: ['Waktunya bakar orang. Vote di DM, {seconds} detik, jangan lelet.', 'Vote sana di DM. Waktu lo {seconds} detik, gak usah kebanyakan mikir.'],
    voted: ['{voter} vote {target}.', '{voter} nuduh {target}.', '{voter} yakin banget {target} biang keroknya.', '{voter} vote {target}. Jawab tuh, jangan kabur.'],
    votedNobody: ['{voter} gak milih siapa-siapa. Cupu, jadi beban doang.', '{voter} gak vote siapa-siapa. Terus ngapain ikut main, bego?'],
    changedVote: ['{voter} pindah ke {target}. Plin-plan amat lo, kampret.', '{voter} ganti jadi {target}. Gak punya pendirian.'],
    changedToNobody: ['{voter} batal vote. Nyali lo ke mana, cupu?'],
    burnedVillage: ['Walah, {name} ternyata {role}. Mata lo pada dipake dong.', 'Lo bakar {name}, padahal {role}. Bego banget.'],
    burnedVillageAgain: ['{name} itu {role}. Salah lagi, detektif abal-abal emang.', 'Salah lagi. {name} ternyata {role}, lo pada bisa main gak sih?'],
    burnedVillageFedUp: ['{name} juga {role}. Udah {count} orang gak salah lo bakar, otak lo semua ke mana?', '{name} {role} juga. Terserah lo lah, capek gua ngurusin orang bego.'],
    burnedWolf: ['{name} beneran Werewolf. Tumben otak lo jalan.', '{name} ternyata Werewolf. Ada gunanya juga lo pada.'],
    tie: ['Seri, jadi gak ada yang dibakar. Payah.', 'Malah seri. Gak ada yang dibakar, buang-buang waktu gua.'],
    tieAgain: ['Seri lagi. Milih satu orang aja gak becus, ampas semua.', 'Seri lagi, bego. Mau sampe kapan?'],
    choseNobody: ['Lo pada milih gak bakar siapa-siapa. Cupu, seneng tuh serigalanya.'],
    noVotes: ['Walah, gak ada yang vote satu pun. Gua main sendiri nih, sialan?'],
    removed: ['{name} dua kali gak vote, jadi gua tendang. Beban doang, dan dia {role}.', 'Dua kali gak vote, {name} gua tendang. Gak guna, ternyata {role}.'],
    villageWins: ['Desa menang, serigalanya abis. Orang bego bisa menang juga ternyata.', 'Desa menang. Jangan songong, itu hoki doang.'],
    villageWinsClean: ['Desa menang dan gak salah bakar sekali pun. Anjir, gua kira lo bego semua.'],
    villageWinsAfterBurning: ['Desa menang, tapi {count} orang gak salah lo bakar dulu. Menang kok malu-maluin.'],
    villageWinsAfterNoBurns: ['Desa menang juga akhirnya, padahal {count} kali vote gak ada hasilnya. Lelet banget lo pada.'],
    wolvesWin: ['Serigala menang. Dikibulin dari awal percaya aja, bego.', 'Serigala menang. Payah banget desanya, gak becus.'],
    wolvesWinHelped: ['Serigala menang. {count} orang gak salah malah lo bakar sendiri, otaknya di mana?'],
    wolvesWinHungry: ['Serigala menang, padahal {count} malem gak dapet mangsa. Kalah sama yang ampas begini, malu woy.'],
    abandoned: ['Udah gak ada yang main, jadi gak ada yang menang. Kalo gak niat ya gak usah ngajak, kampret.']
  },
  blame: ['Yang pertama vote {voter}, salahin aja dia.', 'Nah loh, {voter} tuh yang pertama vote.'],
  eaten: ['Mampus lo dimakan serigala. Udah, nonton aja.', 'Semalem lo dimakan serigala. Rasain.'],
  dms: {
    pack: 'Temen serigala lo {names}.',
    wolfPicked: '{name} mau makan {target}.',
    wolvesSplit: 'Pilihan lo pada beda-beda, gak becus. Udah, gua pilihin {target}.',
    seerWolf: 'Anjir, {target} itu Werewolf.',
    seerOther: '{target} cuma {role}.'
  },
  prompts: {
    werewolf: 'Mau makan siapa?',
    seer: 'Mau liat role siapa?',
    doctor: 'Mau jagain siapa?',
    vote: 'Mau bakar siapa?',
    protectedLastNight: 'Semalem lo udah jagain {name}, pilih yang lain.',
    nobody: 'Gak ada'
  },
  lobby: {
    open: 'Game baru. Pencet Gabung, buka DM gua, terus pencet Start. Gua tunggu 2 menit, butuhnya {min} sampe {max} orang.',
    join: 'Gabung',
    joined: 'Udah, lo masuk. Tinggal nunggu yang lain, lama amat.',
    openDm: '{name}, gua belum bisa DM lo. Pencet Start dulu di DM gua, terus coba /newgame lagi.',
    openDmButton: 'Buka DM',
    hosting: 'Lo host-nya di {group}. Kalo orangnya udah cukup, ketik /startgame di sana.',
    busy: 'Di sini masih ada yang main, sialan. Kelarin dulu yang itu.',
    none: 'Gak ada yang main. Ketik /newgame dulu.',
    reminder: 'Sisa {time} buat gabung. Baru {count} orang, padahal minimal {min}. Kalo temen lo lelet, pake /extend.',
    reminderReady: 'Sisa {time} buat gabung. Udah {count} orang, bentar lagi mulai.',
    extended: 'Ya udah, gua tambahin 30 detik. Temen lo lelet amat.',
    hostChanged: 'Host-nya keluar, jadi sekarang {name} yang jadi host.',
    started: 'Udah gua tutup, telat lo.',
    closed: {
      cancelled: 'Gak jadi main, host-nya cupu.',
      'not-enough-players': 'Gak jadi main. Yang masuk cuma {count} orang, padahal minimal {min}. Cari temen dulu, terus /newgame lagi.',
      empty: 'Kok kabur semua? Gak jadi main, dasar cupu.'
    }
  },
  errors: {
    'wrong-phase': 'Sekarang gak bisa, sabar kenapa sih.',
    stale: 'Telat, udah lewat. Lelet sih.',
    'already-joined': 'Lo udah masuk, bego. Jangan dipencet mulu.',
    'not-joined': 'Lo gak ikut main, minggir.',
    'not-host': 'Bukan host kok ngatur.',
    'not-enough-players': 'Orangnya kurang, minimal 4. Bisa ngitung gak sih lo?',
    'max-extended': 'Udah mentok 5 menit. Seret temen lo ke sini, jangan gangguin gua.',
    'extended-too-soon': 'Baru aja ditambahin, jangan ngelunjak.',
    dead: 'Lo udah mampus, ngapain masih ikut-ikutan?',
    'no-night-action': 'Lo gak ada kerjaan, tidur sana.',
    'invalid-target': 'Yang itu gak bisa dipilih.',
    'same-protection': 'Semalem udah yang itu, sekarang yang lain.'
  },
  rules: [
    'Tiap malem serigala makan satu orang. Tiap siang desa bakar satu orang.',
    '',
    'Seer bisa tau role satu orang tiap malem.',
    'Doctor jagain satu orang tiap malem, gak boleh orang yang sama dua malem berturut-turut.',
    'Villager gak bisa apa-apa, kerjaannya bacot aja.',
    '',
    'Desa menang kalo semua serigala mati. Serigala menang kalo jumlahnya udah setengah dari yang masih hidup.',
    'Dua kali berturut-turut gak vote, gua tendang.'
  ].join('\n'),
  guide: {
    menu: 'Mau tau role yang mana? Dibaca, abis ini jangan nanya lagi.',
    back: 'Balik ke daftar role',
    villagerAmount: 'Kalo gak dapet role lain, ya berarti lo Villager.',
    amounts: {
      always: 'Tiap match ada {amount} {role}.',
      fromPlayers: '{role} baru ada kalo yang main minimal {players} orang.',
      ranges: 'Ada {amount} {role} kalo yang main {from} sampe {to} orang, {rest}.',
      range: '{amount} kalo {from} sampe {to}'
    },
    roles: {
      villager: [
        'Lo di pihak desa dan gak punya kekuatan apa-apa.',
        'Malem ya tidur aja.',
        '',
        'Siangnya ikut ngomong sama vote, jangan diem aja. Liat siapa yang nuduh tanpa bukti dan siapa yang belain orang yang sama terus. Kalo ada yang mati, role-nya ketauan, jadi scroll ke atas dan cek dia ngomong apa sama siapa yang vote dia.'
      ].join('\n'),
      werewolf: [
        'Lo serigala. Malem makan orang, siangnya pura-pura jadi orang baik.',
        'Tiap malem lo sama serigala lain milih siapa yang dimakan.',
        '',
        'Lo tau siapa aja serigalanya, jadi jangan sampe keceplosan. Kalo pilihannya beda-beda, yang paling banyak dipilih yang dimakan, dan kalo seri gua pilih acak. Lo menang kalo setengah dari yang masih hidup itu serigala.'
      ].join('\n'),
      seer: [
        'Lo di pihak desa, dan lo bisa tau role orang.',
        'Tiap malem pilih satu orang, paginya gua kasih tau role-nya.',
        '',
        'Kalo nemu serigala ya bilang, jangan sampe lo mati duluan. Role lo ketauan pas lo mati, jadi mereka bakal tau lo gak ngibul. Tapi kalo ngomongnya buru-buru, siap-siap aja malemnya dimakan.'
      ].join('\n'),
      doctor: [
        'Lo di pihak desa. Kerjaan lo jagain orang biar gak dimakan.',
        'Tiap malem pilih satu orang. Kalo serigala nyerang dia, gak ada yang mati.',
        '',
        'Jagain diri sendiri boleh, tapi gak boleh orang yang sama dua malem berturut-turut. Tebak aja siapa yang diincer serigala. Biasanya yang udah tau siapa mereka.'
      ].join('\n')
    }
  },
  settings: {
    current: 'Gua emang gini ngomongnya, jangan baperan. Admin boleh ganti, tapi tunggu yang main selesai dulu.',
    rude: 'Kasar lucu',
    polite: 'Sopan',
    adminOnly: 'Bukan admin kok ngatur.',
    locked: 'Masih main kok mau diganti. Kelarin dulu.'
  }
}

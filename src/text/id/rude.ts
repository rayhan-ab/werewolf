import type { Texts } from '../texts'

// Bahasa Indonesia, gua and lo. It has its own jokes and is not a translation of the English lines, so do not "sync" them. No colons in the middle of a sentence. Swear and roast how people play. Never mock who they are (race, religion, gender, sexuality, disability), so no lonte, banci or monyet. Keep genital words rare.
export const rude: Texts = {
  words: { and: 'dan', seconds: '{count} detik', minute: '1 menit', minutes: '{count} menit' },
  roleIntro: {
    villager: 'Lo Villager. Malem lo gak bisa ngapa-ngapain, jadi pas diskusi jangan diem doang kayak orang bego.',
    werewolf: 'Lo Werewolf. Makanin orang, ngibul, dan jangan sampe ketauan, bego.',
    seer: 'Lo Seer. Tiap malem lo bisa liat role satu orang. Jangan keburu mampus sebelum cerita ke yang lain.',
    doctor: 'Lo Doctor. Tiap malem lo jagain satu orang, dan gak boleh orang yang sama dua malem berturut-turut, dasar males.'
  },
  lines: {
    started: [
      'Match mulai sekarang, yang main {count} orang. Baca dulu role lo di DM sebelum nanya-nanya ke gua, kampret.',
      'Match mulai sekarang dan {count} orang ikut. Cek role lo di DM terus mulai ngibulin satu sama lain.'
    ],
    night: ['Malam {round}. Tidur lo semua, jangan bacot. Yang punya kerjaan, kerjain di DM.', 'Malam {round}. Pada tidur sana, anjir. Yang ada tugas cek DM.'],
    killed: [
      'Turut berduka buat {name}, semalem jadi santapan serigala. Ternyata {role}, anjir.',
      'Pagi, kampret. {name} gak bakal bales chat lagi, semalem dimakan serigala. Ternyata {role}.',
      'Serigala makan {name} yang ternyata {role}. Gak ada yang denger soalnya lo semua tidur kayak kebo.'
    ],
    saved: ['Serigala udah mau makan orang, tapi diusir sama Doctor. Gak ada yang mati.', 'Harusnya semalem ada yang mampus. Bilang makasih ke Doctor, hoki banget lo pada, kampret.'],
    nobodyKilled: ['Semalem gak ada yang mati. Woy serigala, lo ngapain aja, sialan?', 'Lah, masih lengkap semua? Serigalanya lagi diet apa gimana?'],
    discussion: ['Buruan ngomong. Lo punya {seconds} detik buat nyari siapa yang ngibul.', 'Silakan bacot {seconds} detik. Ada kampret yang lagi ngibul di sini, cari sampe ketemu.'],
    warning: ['Sisa {seconds} detik. Kalo tau sesuatu ya ngomong, bego.', 'Sisa {seconds} detik dan grupnya malah sepi kayak kuburan.'],
    vote: ['Waktunya bakar orang. Vote di DM, lo punya {seconds} detik.', 'Udah jangan bacot, vote sana di DM. Lo punya {seconds} detik.'],
    voted: ['{voter} vote {target}.', '{voter} yakin banget {target} biang keroknya.', '{voter} vote {target}, suruh ngomong tuh orangnya.'],
    votedNobody: ['{voter} gak vote siapa-siapa, cupu banget anjir.', '{voter} gak milih siapa-siapa, maunya main aman.'],
    changedVote: ['{voter} pindah ke {target}, mencurigakan banget anjir.', '{voter} ganti jadi {target}. Plin-plan amat lo, kampret.'],
    changedToNobody: ['{voter} batal vote, nyalinya ilang.'],
    burnedVillage: ['Selamat, lo semua baru aja bakar {name} yang ternyata {role}.', '{name} itu {role} dan tetep aja lo bakar, dasar bego.'],
    burnedWolf: ['Lo bakar {name} dan ternyata dia beneran Werewolf. Anjir, bisa juga lo pada.', '{name} ternyata Werewolf. Tumben otak lo pada jalan.'],
    nobodyBurned: ['Gak ada yang dibakar. Capek-capek bacot gak ada hasilnya.', 'Gak ada yang dibakar. Rapat RT aja lebih ada hasilnya.'],
    removed: ['{name} gua tendang gara-gara gak main. Dia {role}.', '{name} dua kali gak vote, ngilang ke mana tuh si kampret. Gua keluarin, dan dia {role}.'],
    villageWins: ['Desa menang, serigalanya abis. Screenshot dulu, jarang-jarang lo pinter gini.', 'Desa menang. Lama banget sih, anjir.'],
    wolvesWin: ['Serigala menang. Dari awal lo dikibulin dan percaya aja, bego.', 'Serigala menang. Temen sendiri malah lo bakarin, pinter banget.', 'Serigala menang. Kok bisa gak ada yang sadar sama kampret-kampret ini?'],
    abandoned: ['Pada cabut semua, gak ada yang menang. Yang ngajak main tadi siapa sih, kampret?']
  },
  eaten: ['Lo dimakan serigala. Udah, jadi penonton aja.', 'Semalem lo dimakan. Rasain lo, kampret.'],
  dms: {
    pack: 'Temen serigala lo {names}.',
    wolfPicked: '{name} mau makan {target}.',
    wolvesSplit: 'Lo pada gak bisa sepakat, bego, jadi gua pilihin {target}.',
    seerWolf: '{target} itu Werewolf, kampret.',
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
    open: 'Game baru. Pencet Gabung, buka DM gua, terus pencet Start. Lo punya 2 menit, dan gua butuh {min} sampe {max} orang.',
    join: 'Gabung',
    joined: 'Lo udah masuk. Tinggal nunggu kampret-kampret yang lain.',
    openDm: '{name}, gua belum bisa DM lo. Pencet Start dulu di DM gua, terus coba /newgame lagi.',
    openDmButton: 'Buka DM',
    hosting: 'Lo jadi host di {group}. Kalo orangnya udah cukup, ketik /startgame di sana.',
    busy: 'Di sini udah ada game, sialan. Kelarin dulu yang itu.',
    none: 'Gak ada game di sini. Ketik /newgame dulu.',
    reminder: 'Sisa {time} buat gabung. Baru {count} orang, gua butuh minimal {min}. Pake /extend kalo temen lo pada lelet.',
    reminderReady: 'Sisa {time} buat gabung. Udah {count} orang, jadi gas main.',
    extended: 'Ya udah, gua tambahin 30 detik. Suruh temen lo buruan, kampret.',
    hostChanged: 'Sekarang {name} yang jadi host, semoga kuat ngurusin lo semua.',
    started: 'Udah telat kalo mau gabung, match udah mulai.',
    closed: {
      cancelled: 'Match gak jadi soalnya host-nya cupu.',
      'not-enough-players': 'Match gak jadi. Yang masuk cuma {count} orang, padahal gua butuh minimal {min}. Cari temen lagi terus ketik /newgame.',
      empty: 'Match gak jadi soalnya semua cabut, sialan.'
    }
  },
  errors: {
    'wrong-phase': 'Sekarang gak bisa, bego.',
    stale: 'Telat, rondenya udah lewat.',
    'already-joined': 'Lo udah masuk, bego.',
    'not-joined': 'Lo gak ikut game ini.',
    'not-host': 'Cuma host yang bisa.',
    'not-enough-players': 'Minimal 4 orang. Bisa ngitung gak sih lo?',
    'max-extended': 'Maksimal 5 menit. Seret temen lo ke sini, jangan gangguin gua.',
    'extended-too-soon': 'Baru juga ditambahin 30 detik, sabar kek, sialan.',
    dead: 'Lo udah mampus, jangan pencet-pencet, sempak.',
    'no-night-action': 'Malem lo gak ada kerjaan, tidur sana.',
    'invalid-target': 'Yang itu gak bisa dipilih.',
    'same-protection': 'Semalem udah lo jagain. Pilih yang lain.'
  },
  rules: [
    'Tiap malem serigala makan satu orang. Tiap siang desa bakar satu orang.',
    '',
    'Seer bisa tau role satu orang tiap malem.',
    'Doctor jagain satu orang tiap malem, gak boleh orang yang sama dua malem berturut-turut.',
    'Villager gak bisa apa-apa. Kerjaannya bacot doang dan biasanya salah.',
    '',
    'Desa menang kalo semua serigala mampus. Serigala menang kalo jumlahnya udah setengah dari yang masih idup.',
    'Dua kali berturut-turut gak vote, gua tendang.'
  ].join('\n'),
  guide: {
    menu: 'Pilih role-nya, nanti gua jelasin itu ngapain, bego.',
    back: 'Balik ke daftar role',
    villagerAmount: 'Kalo gak dapet role lain, berarti lo Villager. Kebanyakan dari lo pasti dapet ini.',
    amounts: {
      always: 'Tiap match ada {amount} {role}.',
      fromPlayers: '{role} baru ada kalo yang main minimal {players} orang.',
      ranges: 'Ada {amount} {role} kalo yang main {from} sampe {to} orang, {rest}.',
      range: '{amount} kalo {from} sampe {to}'
    },
    roles: {
      villager: [
        'Lo di pihak desa dan gak punya kekuatan apa-apa.',
        'Malem lo gak ngapa-ngapain, tidur aja, kampret.',
        '',
        'Siangnya lo ngomong sama vote. Jangan diem doang kayak patung, bego. Liat siapa yang nuduh tanpa bukti dan siapa yang belain orang yang sama terus. Kalo ada yang mati, role-nya ketauan, jadi scroll ke atas dan cek dia ngomong apa sama siapa yang vote dia.'
      ].join('\n'),
      werewolf: [
        'Lo serigala. Lo makanin orang terus ngibulin temen lo sendiri.',
        'Tiap malem lo sama serigala lain milih siapa yang mampus.',
        '',
        'Lo tau siapa aja serigalanya, jadi jangan sampe mereka mati gara-gara mulut lo. Kalo gak sepakat mau makan siapa, yang paling banyak dipilih yang mati, dan kalo seri gua pilih acak. Siangnya pura-pura sedih aja dan bikin orang gak bersalah dibakar. Lo menang kalo setengah dari yang masih idup itu serigala.'
      ].join('\n'),
      seer: [
        'Lo di pihak desa, dan lo bisa tau role orang.',
        'Tiap malem lo pilih satu orang, paginya gua kasih tau role dia.',
        '',
        'Kalo nemu serigala, bilang ke yang lain sebelum lo mampus, kampret. Role lo ketauan pas lo mati, jadi mereka bakal tau lo gak ngibul. Tapi jangan teriak-teriak dari hari pertama, nanti malemnya lo yang dimakan.'
      ].join('\n'),
      doctor: [
        'Lo di pihak desa, dan lo yang bikin orang-orang bego ini tetep idup.',
        'Tiap malem lo pilih satu orang. Kalo serigala nyerang dia, gak ada yang mati.',
        '',
        'Lo boleh jagain diri sendiri, tapi gak boleh orang yang sama dua malem berturut-turut. Tebak siapa yang mau dimakan serigala. Biasanya yang udah tau siapa mereka, jadi kayaknya bukan lo.'
      ].join('\n')
    }
  },
  settings: {
    current: 'Gua emang gini ngomongnya, jadi jangan ngadu ke emak lo. Admin bisa ganti di sini, asal lagi gak ada yang main.',
    rude: 'Kasar',
    polite: 'Sopan',
    adminOnly: 'Emang lo siapa? Yang bisa ganti cuma admin.',
    locked: 'Kelarin dulu game-nya, sempak, baru bisa diganti.'
  }
}

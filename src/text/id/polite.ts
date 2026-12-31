import type { Texts } from '../texts'

// Bahasa Indonesia, saya and anda (lowercase on purpose). No colons in the middle of a sentence. Friendly and plain, without swearing or insults.
export const polite: Texts = {
  words: { and: 'dan', seconds: '{count} detik', minute: '1 menit', minutes: '{count} menit' },
  roleIntro: {
    villager: 'Anda Villager. Anda tidak punya kekuatan khusus, tapi tetap bisa berdiskusi dan memilih.',
    werewolf: 'Anda Werewolf. Pilih seseorang untuk dimakan setiap malam, dan usahakan jangan sampai ketahuan.',
    seer: 'Anda Seer. Setiap malam anda bisa mengetahui role satu orang.',
    doctor: 'Anda Doctor. Setiap malam anda bisa melindungi satu orang, tapi tidak boleh orang yang sama dua malam berturut-turut.'
  },
  lines: {
    started: ['Permainan dimulai dengan {count} pemain. Silakan cek role anda di DM.', 'Permainan dimulai dan ada {count} pemain yang ikut. Role anda sudah dikirim lewat DM. Selamat bermain!'],
    night: ['Malam {round}. Waktunya tidur. Kalau ada yang perlu anda lakukan, silakan lakukan di DM.', 'Malam {round} tiba. Selamat tidur, dan silakan cek DM kalau role anda punya tugas malam ini.'],
    killed: ['Selamat pagi. Mohon maaf, {name} dimakan semalam. Dia seorang {role}.', '{name} tidak selamat malam ini. Dia seorang {role}.', 'Serigala memakan {name} yang ternyata seorang {role}.'],
    saved: ['Serigala menyerang seseorang semalam, tapi Doctor berhasil menyelamatkannya. Tidak ada yang meninggal.', 'Tidak ada yang meninggal semalam, berkat Doctor.'],
    nobodyKilled: ['Selamat pagi. Semalam tidak ada yang meninggal.', 'Semua masih lengkap. Serigala tidak memakan siapa pun semalam.'],
    discussion: ['Anda punya {seconds} detik untuk berdiskusi. Menurut anda siapa serigalanya?', 'Silakan berdiskusi selama {seconds} detik. Kalau ada yang mencurigakan, silakan disampaikan.'],
    warning: ['Waktu diskusi tinggal {seconds} detik.', 'Tinggal {seconds} detik. Silakan bicara sekarang kalau anda tahu sesuatu.'],
    vote: ['Waktunya memilih. Anda punya {seconds} detik untuk memilih di DM.', 'Silakan pilih seseorang di DM. Waktunya {seconds} detik.'],
    voted: ['{voter} memilih {target}.', '{voter} curiga pada {target}.', '{voter} memilih {target}. Mungkin {target} mau menjelaskan?'],
    votedNobody: ['{voter} tidak memilih siapa pun.', '{voter} tidak ingin membakar siapa pun hari ini.'],
    changedVote: ['{voter} mengganti pilihannya ke {target}.', '{voter} berubah pikiran dan sekarang memilih {target}.'],
    changedToNobody: ['{voter} berubah pikiran dan tidak memilih siapa pun.'],
    burnedVillage: ['{name} dibakar dan ternyata dia seorang {role}. Sayang sekali, bukan serigala.', 'Desa membakar {name} yang ternyata seorang {role}. Semoga besok lebih beruntung.'],
    burnedWolf: ['{name} dibakar dan ternyata dia memang Werewolf. Bagus sekali!', 'Desa membakar {name} yang memang seorang Werewolf. Kerja bagus.'],
    nobodyBurned: ['Tidak ada kesepakatan, jadi hari ini tidak ada yang dibakar.', 'Hari ini tidak ada yang dibakar.'],
    removed: ['{name} dua kali berturut-turut tidak memilih, jadi harus keluar dari permainan. Dia seorang {role}.', '{name} sepertinya sedang tidak ada, jadi saya keluarkan dari permainan. Dia seorang {role}.'],
    villageWins: ['Semua serigala sudah mati dan desa menang. Selamat!', 'Desa menang. Permainan yang bagus, semuanya!'],
    wolvesWin: ['Serigala menang. Permainan yang bagus, semuanya!', 'Serigala menang. Kali ini mereka berhasil mengelabui anda semua.'],
    abandoned: ['Semua pemain keluar, jadi tidak ada yang menang kali ini.']
  },
  eaten: ['Mohon maaf, anda dimakan serigala semalam. Anda masih bisa menonton kelanjutannya.', 'Anda dimakan semalam. Terima kasih sudah bermain, dan silakan tetap menonton.'],
  dms: {
    pack: 'Teman serigala anda adalah {names}.',
    wolfPicked: '{name} ingin memakan {target}.',
    wolvesSplit: 'Kelompok anda belum sepakat, jadi saya pilihkan {target}.',
    seerWolf: '{target} adalah Werewolf.',
    seerOther: '{target} adalah {role}.'
  },
  prompts: {
    werewolf: 'Siapa yang ingin anda makan malam ini?',
    seer: 'Role siapa yang ingin anda ketahui malam ini?',
    doctor: 'Siapa yang ingin anda lindungi malam ini?',
    vote: 'Menurut anda siapa yang sebaiknya dibakar?',
    protectedLastNight: 'Semalam anda sudah melindungi {name}, jadi silakan pilih orang lain.',
    nobody: 'Tidak ada'
  },
  lobby: {
    open: 'Permainan baru dibuka. Silakan tekan Gabung, buka DM saya, lalu tekan Start. Waktunya 2 menit, untuk {min} sampai {max} pemain.',
    join: 'Gabung',
    joined: 'Anda sudah bergabung, terima kasih. Permainan segera dimulai.',
    openDm: '{name}, saya belum bisa mengirim DM ke anda. Silakan tekan Start di DM saya dulu, lalu coba /newgame lagi.',
    openDmButton: 'Buka DM',
    hosting: 'Anda menjadi host di {group}. Kirim /startgame di sana kalau pemainnya sudah cukup.',
    busy: 'Di sini sudah ada permainan. Mohon selesaikan dulu yang itu.',
    none: 'Belum ada permainan di sini. Kirim /newgame untuk membukanya.',
    reminder: 'Tinggal {time} untuk bergabung. Baru ada {count} pemain, minimal {min}. Kirim /extend kalau butuh waktu tambahan.',
    reminderReady: 'Tinggal {time} untuk bergabung. Sudah ada {count} pemain, jadi permainan segera dimulai.',
    extended: 'Baik, saya tambahkan 30 detik.',
    hostChanged: 'Sekarang {name} yang menjadi host.',
    started: 'Pendaftaran ditutup dan permainan sudah dimulai.',
    closed: {
      cancelled: 'Permainan batal karena dibatalkan oleh host.',
      'not-enough-players': 'Permainan batal. Yang bergabung baru {count} orang, padahal minimal {min}. Silakan ajak teman lain dan kirim /newgame lagi.',
      empty: 'Permainan batal karena semua pemain keluar.'
    }
  },
  errors: {
    'wrong-phase': 'Maaf, sekarang belum bisa.',
    stale: 'Maaf, ronde itu sudah lewat.',
    'already-joined': 'Anda sudah bergabung.',
    'not-joined': 'Anda tidak ikut permainan ini.',
    'not-host': 'Hanya host yang bisa melakukan itu.',
    'not-enough-players': 'Minimal harus ada 4 pemain.',
    'max-extended': 'Waktunya tidak bisa ditambah lagi, karena batasnya 5 menit.',
    'extended-too-soon': 'Waktunya baru saja ditambah 30 detik. Mohon tunggu sebentar sebelum meminta lagi.',
    dead: 'Anda sudah keluar dari permainan ini, jadi tidak bisa melakukan itu.',
    'no-night-action': 'Role anda tidak punya tugas di malam hari.',
    'invalid-target': 'Pemain itu tidak bisa dipilih.',
    'same-protection': 'Semalam anda sudah melindunginya. Silakan pilih orang lain.'
  },
  rules: [
    'Setiap malam serigala memakan satu orang. Setiap siang desa memilih satu orang untuk dibakar.',
    '',
    'Seer mengetahui role satu orang setiap malam.',
    'Doctor melindungi satu orang setiap malam, tapi tidak boleh orang yang sama dua malam berturut-turut.',
    'Villager tidak punya kekuatan khusus, tapi bisa berdiskusi dan memilih seperti yang lain.',
    '',
    'Desa menang kalau semua serigala sudah mati. Serigala menang kalau jumlahnya sudah setengah dari pemain yang tersisa.',
    'Pemain yang dua kali berturut-turut tidak memilih akan dikeluarkan.'
  ].join('\n'),
  guide: {
    menu: 'Role mana yang ingin anda ketahui?',
    back: 'Kembali ke daftar role',
    villagerAmount: 'Pemain yang tidak mendapat role lain adalah Villager.',
    amounts: {
      always: 'Setiap permainan ada {amount} {role}.',
      fromPlayers: '{role} baru ada kalau pemainnya minimal {players} orang.',
      ranges: 'Ada {amount} {role} untuk {from} sampai {to} pemain, {rest}.',
      range: '{amount} untuk {from} sampai {to}'
    },
    roles: {
      villager: [
        'Anda di pihak desa dan tidak punya kekuatan khusus.',
        'Anda tidak melakukan apa-apa di malam hari.',
        '',
        'Siang harinya anda berdiskusi dan memilih. Perhatikan siapa yang menuduh tanpa bukti dan siapa yang terus membela orang yang sama. Role pemain yang mati akan diumumkan, jadi coba lihat lagi apa yang dia katakan dan siapa yang memilihnya.'
      ].join('\n'),
      werewolf: [
        'Anda salah satu serigala.',
        'Setiap malam anda dan serigala lain memilih siapa yang akan dimakan.',
        '',
        'Anda tahu siapa saja serigala yang lain. Kalau belum sepakat, pemain yang paling banyak dipilih yang akan dimakan, dan kalau seri akan dipilih secara acak. Siang harinya, bersikaplah seperti warga biasa supaya tidak dicurigai. Anda menang kalau setengah dari pemain yang tersisa adalah serigala.'
      ].join('\n'),
      seer: [
        'Anda di pihak desa, dan anda bisa mengetahui role orang lain.',
        'Setiap malam anda memilih satu pemain, dan paginya saya beri tahu role-nya.',
        '',
        'Kalau anda menemukan serigala, usahakan memberi tahu yang lain sebelum anda mati. Role anda akan diumumkan saat anda mati, jadi mereka akan tahu bahwa anda berkata benar. Tapi kalau terlalu cepat bicara, malamnya anda bisa dimakan.'
      ].join('\n'),
      doctor: [
        'Anda di pihak desa, dan anda bisa menyelamatkan orang.',
        'Setiap malam anda memilih satu pemain. Kalau dia diserang serigala, tidak ada yang mati.',
        '',
        'Anda boleh melindungi diri sendiri, tapi tidak boleh orang yang sama dua malam berturut-turut. Coba tebak siapa yang ingin dimakan serigala. Biasanya orang yang hampir mengetahui siapa mereka.'
      ].join('\n')
    }
  },
  settings: {
    current: 'Di grup ini saya sopan dan berbahasa Indonesia. Admin bisa menggantinya saat tidak ada permainan.',
    rude: 'Kasar',
    polite: 'Sopan',
    adminOnly: 'Hanya admin grup ini yang bisa menggantinya.',
    locked: 'Mohon selesaikan dulu permainan yang sedang berjalan, setelah itu baru bisa diganti.'
  }
}

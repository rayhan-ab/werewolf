import type { Texts } from '../texts'

// Basa Jawa krama, friendly and relaxed, never an insult. The only polite text that uses formal speech.
// It has its own lines and is not a translation of the English ones, so do not "sync" them. No colons in the middle of a sentence.
export const polite: Texts = {
  words: { and: 'kaliyan', seconds: '{count} detik', minute: '1 menit', minutes: '{count} menit', message: '1 chat', messages: '{count} chat' },
  roleIntro: {
    villager: 'Panjenengan Villager. Panjenengan boten gadhah kekiyatan khusus, nanging tetep saged rembagan lan milih.',
    werewolf: 'Panjenengan Werewolf. Saben dalu pilih satunggal tiyang kangge dipunmangsa, lan sampun ngantos konangan.',
    seer: 'Panjenengan Seer. Saben dalu panjenengan saged mangertosi role satunggal tiyang.',
    doctor: 'Panjenengan Doctor. Saben dalu panjenengan saged njagi satunggal tiyang, nanging boten pareng tiyang ingkang sami kalih dalu beruntun.'
  },
  lines: {
    started: [
      'Mangga dipunwiwiti. Ingkang dolanan {count} tiyang, role panjenengan wonten ing DM.',
      'Sampun kempal {count} tiyang, mangga dipunwiwiti. Role panjenengan sampun kula kintun wonten ing DM.'
    ],
    night: ['Dalu kaping {round}. Sugeng sare. Ingkang gadhah tugas, mangga mriksani DM.', 'Sampun dalu, dalu kaping {round}. Ingkang gadhah tugas, mangga dipunrampungaken wonten ing DM.'],
    killed: [
      'Sugeng enjing. Wau dalu {name} dipunmangsa srigala. Jebulipun {role}.',
      '{name} sampun boten wonten, dipunmangsa srigala wau dalu. Jebulipun {role}.',
      'Nyuwun pangapunten, {name} boten wilujeng wau dalu. Jebulipun {role}.'
    ],
    saved: ['Wau dalu srigalanipun dhateng, nanging dipunpapag Doctor. Boten wonten ingkang dipunmangsa.', 'Wau dalu boten wonten ingkang dipunmangsa, matur nuwun dhateng Doctor.'],
    savedAgain: ['Srigalanipun gagal malih, sapunika dipunpapag Doctor. Boten wonten ingkang dipunmangsa.'],
    nobodyKilled: ['Sugeng enjing. Wau dalu boten wonten ingkang dipunmangsa.'],
    everyoneAlive: ['Enjing punika sedaya taksih jangkep.'],
    nobodyKilledAgain: ['Sugeng enjing. Wau dalu srigalanipun boten mangsa malih.'],
    discussion: ['Mangga rembagan {seconds} detik. Kinten-kinten sinten srigalanipun?', 'Wekdalipun {seconds} detik. Ingkang gadhah panyana, mangga matur.'],
    warning: ['Kantun {seconds} detik.', '{seconds} detik malih. Menawi badhe matur, mangga sapunika.'],
    quiet: ['Kantun {seconds} detik. Menit kapisan nembe wonten {count}, mangga menawi badhe matur.'],
    vote: ['Sapunika milih. Mangga wonten ing DM, wekdalipun {seconds} detik.', 'Mangga milih sinten ingkang dipunobong wonten ing DM, {seconds} detik.'],
    voted: ['{voter} milih {target}.', '{voter} nyujanani {target}.', '{voter} milih {target}. Mangga {target}, kadospundi?'],
    votedNobody: ['{voter} boten milih sinten-sinten.', '{voter} mendel rumiyin, boten milih.'],
    changedVote: ['{voter} gantos milih {target}.', '{voter} boten sios, sapunika milih {target}.'],
    changedToNobody: ['{voter} boten sios milih.'],
    burnedVillage: ['{name} sampun dipunobong, jebulipun {role}. Klentu, nyuwun pangapunten.', 'Ingkang dipunobong {name}, jebulipun {role}.'],
    burnedVillageAgain: ['{name} jebulipun {role}. Klentu malih, nyuwun pangapunten.'],
    burnedVillageFedUp: ['{name} jebulipun {role}. Sampun {count} tiyang boten lepat ingkang dipunobong, mangga dipunpenggalih rumiyin.'],
    burnedWolf: ['Leres, {name} pancen Werewolf.', '{name} dipunobong lan pancen Werewolf. Sae sanget.'],
    tie: ['Asilipun sami, dados boten wonten ingkang dipunobong.'],
    tieAgain: ['Asilipun sami malih, dados boten wonten ingkang dipunobong.'],
    choseNobody: ['Dinten punika desa milih boten ngobong sinten-sinten.'],
    noVotes: ['Boten wonten ingkang milih, dados boten wonten ingkang dipunobong.'],
    removed: ['{name} kaping kalih boten milih, dados kula wedalaken. Jebulipun {role}.', '{name} ketingalipun nembe repot, dados kula wedalaken rumiyin. Jebulipun {role}.'],
    villageWins: ['Srigalanipun sampun telas, desa menang. Ndherek bingah!', 'Desa menang. Matur nuwun sampun dolanan sesarengan.'],
    villageWinsClean: ['Desa menang tanpa klentu ngobong. Sae sanget!'],
    villageWinsAfterBurning: ['Desa menang, sanadyan sampun ngobong {count} tiyang ingkang boten lepat. Ndherek bingah!'],
    villageWinsAfterNoBurns: ['Desa menang, sanadyan kaping {count} milih boten wonten asilipun. Ndherek bingah!'],
    wolvesWin: ['Srigalanipun ingkang menang. Matur nuwun sampun dolanan sesarengan.', 'Srigalanipun menang, pinter sanget anggenipun ethok-ethok.'],
    wolvesWinHelped: ['Srigalanipun menang, sasampunipun {count} tiyang ingkang boten lepat dipunobong.'],
    wolvesWinHungry: ['Srigalanipun menang, sanadyan {count} dalu boten pikantuk mangsa.'],
    abandoned: ['Sampun boten wonten ingkang dolanan, dados boten wonten ingkang menang.']
  },
  eaten: ['Nyuwun pangapunten, wau dalu panjenengan dipunmangsa srigala. Mangga mirsani kemawon.', 'Wau dalu panjenengan dipunmangsa srigala. Matur nuwun sampun tumut.'],
  dms: {
    pack: 'Kanca srigala panjenengan inggih punika {names}.',
    wolfPicked: '{name} kepengin mangsa {target}.',
    wolvesSplit: 'Pilihanipun beda-beda, dados kula pilihaken {target}.',
    seerWolf: '{target} punika Werewolf.',
    seerOther: '{target} punika {role}.'
  },
  prompts: {
    werewolf: 'Sinten ingkang badhe panjenengan mangsa dalu punika?',
    seer: 'Role sinten ingkang badhe panjenengan priksani dalu punika?',
    doctor: 'Sinten ingkang badhe panjenengan jagi dalu punika?',
    vote: 'Miturut panjenengan sinten ingkang prayoginipun dipunobong?',
    protectedLastNight: 'Wau dalu panjenengan sampun njagi {name}, dados mangga milih tiyang sanes.',
    nobody: 'Boten wonten'
  },
  lobby: {
    open: 'Dolanan enggal dipunbikak. Mangga pencet Tumut, bikak DM kula, lajeng pencet Start. Wekdalipun 2 menit, kangge {min} dumugi {max} pemain.',
    join: 'Tumut',
    joined: 'Panjenengan sampun tumut, matur nuwun. Dolananipun badhe dipunwiwiti.',
    openDm: '{name}, kula dereng saged ngintun DM dhateng panjenengan. Mangga pencet Start rumiyin wonten ing DM kula, lajeng cobi /newgame malih.',
    openDmButton: 'Bikak DM',
    hosting: 'Panjenengan dados host wonten ing {group}. Kintun /startgame wonten ing mrika menawi pemainipun sampun cekap.',
    busy: 'Wonten ing mriki sampun wonten dolanan. Mangga dipunrampungaken rumiyin.',
    none: 'Dereng wonten dolanan ing mriki. Kintun /newgame kangge mbikak.',
    reminder: 'Kantun {time} kangge tumut. Nembe {count} pemain, minimal {min}. Kintun /extend menawi betah wekdal tambahan.',
    reminderReady: 'Kantun {time} kangge tumut. Sampun wonten {count} pemain, dados dolananipun badhe dipunwiwiti.',
    extended: 'Inggih, kula tambahi 30 detik.',
    hostChanged: 'Host-ipun medal, dados sapunika {name} ingkang dados host.',
    started: 'Pendaftaran sampun dipuntutup lan dolananipun sampun dipunwiwiti.',
    closed: {
      cancelled: 'Dolananipun boten sios amargi dipunbatalaken dening host.',
      'not-enough-players': 'Dolananipun boten sios. Ingkang tumut nembe {count}, kamangka minimal {min}. Mangga ngajak kanca sanes lan kintun /newgame malih.',
      empty: 'Dolananipun boten sios amargi sedaya pemain medal.'
    }
  },
  errors: {
    'wrong-phase': 'Nyuwun pangapunten, sapunika dereng saged.',
    stale: 'Nyuwun pangapunten, ronde punika sampun kelangkung.',
    'already-joined': 'Panjenengan sampun tumut.',
    'not-joined': 'Panjenengan boten tumut dolanan punika.',
    'not-host': 'Namung host ingkang saged.',
    'not-enough-players': 'Minimal kedah wonten 4 pemain.',
    'max-extended': 'Wekdalipun boten saged dipuntambahi malih, amargi watesipun 5 menit.',
    'extended-too-soon': 'Wekdalipun nembe kemawon dipuntambahi 30 detik. Mangga dipunentosi sekedhap.',
    dead: 'Panjenengan sampun medal saking dolanan punika, dados boten saged.',
    'no-night-action': 'Role panjenengan boten gadhah tugas ing wanci dalu.',
    'invalid-target': 'Pemain punika boten saged dipunpilih.',
    'same-protection': 'Wau dalu sampun panjenengan jagi. Mangga milih tiyang sanes.'
  },
  rules: [
    'Saben dalu srigala mangsa satunggal tiyang. Saben siyang desa milih satunggal tiyang kangge dipunobong.',
    '',
    'Seer saged mangertosi role satunggal tiyang saben dalu.',
    'Doctor njagi satunggal tiyang saben dalu, nanging boten pareng tiyang ingkang sami kalih dalu beruntun.',
    'Villager boten gadhah kekiyatan khusus, nanging saged rembagan lan milih kados sanesipun.',
    '',
    'Desa menang menawi sedaya srigala sampun pejah. Srigala menang menawi cacahipun sampun setengahipun pemain ingkang taksih gesang.',
    'Pemain ingkang kaping kalih beruntun boten milih badhe dipunwedalaken.'
  ].join('\n'),
  guide: {
    menu: 'Role pundi ingkang badhe panjenengan priksani?',
    back: 'Wangsul dhateng daftar role',
    villagerAmount: 'Pemain ingkang boten angsal role sanes punika Villager.',
    amounts: {
      always: 'Saben dolanan wonten {amount} {role}.',
      fromPlayers: '{role} nembe wonten menawi pemainipun minimal {players}.',
      ranges: 'Wonten {amount} {role} kangge {from} dumugi {to} pemain, {rest}.',
      range: '{amount} kangge {from} dumugi {to}'
    },
    roles: {
      villager: [
        'Panjenengan tumut desa lan boten gadhah kekiyatan khusus.',
        'Panjenengan boten nindakaken punapa-punapa ing wanci dalu.',
        '',
        'Siyangipun panjenengan rembagan lan milih. Mangga dipungatosaken sinten ingkang nuduh tanpa bukti lan sinten ingkang terus mbelani tiyang ingkang sami. Role pemain ingkang seda badhe dipunumumaken, dados mangga dipunpriksani malih punapa ingkang dipunngendikakaken lan sinten ingkang milih piyambakipun.'
      ].join('\n'),
      werewolf: [
        'Panjenengan salah satunggaling srigala.',
        'Saben dalu panjenengan lan srigala sanesipun milih sinten ingkang badhe dipunmangsa.',
        '',
        'Panjenengan mangertos sinten kemawon srigala sanesipun. Menawi dereng sepakat, pemain ingkang paling kathah dipunpilih ingkang dipunmangsa, lan menawi seri badhe dipunpilih acak. Siyangipun, mangga tumindak kados warga limrah supados boten dipunsujanani. Panjenengan menang menawi setengahipun pemain ingkang taksih gesang punika srigala.'
      ].join('\n'),
      seer: [
        'Panjenengan tumut desa, lan panjenengan saged mangertosi role tiyang sanes.',
        'Saben dalu panjenengan milih satunggal pemain, lan enjingipun kula aturi pirsa role-ipun.',
        '',
        'Menawi panjenengan manggihaken srigala, mangga ngaturi pirsa sanesipun saderengipun panjenengan seda. Role panjenengan badhe dipunumumaken nalika seda, dados sedaya badhe mangertos bilih panjenengan leres. Nanging menawi kecepeten ngendika, dalunipun panjenengan saged dipunmangsa.'
      ].join('\n'),
      doctor: [
        'Panjenengan tumut desa, lan panjenengan saged nylametaken tiyang.',
        'Saben dalu panjenengan milih satunggal pemain. Menawi piyambakipun dipunserang srigala, boten wonten ingkang seda.',
        '',
        'Panjenengan pareng njagi dhiri pribadi, nanging boten pareng tiyang ingkang sami kalih dalu beruntun. Mangga dipunbatang sinten ingkang badhe dipunmangsa srigala. Limrahipun tiyang ingkang meh mangertos sinten srigalanipun.'
      ].join('\n')
    }
  },
  settings: {
    current: 'Wonten ing grup punika kula alus lan ngginakaken basa Jawi. Admin saged ngewahi nalika boten wonten dolanan.',
    rude: 'Kasar lucu',
    polite: 'Alus',
    adminOnly: 'Namung admin grup punika ingkang saged ngewahi.',
    locked: 'Mangga dipunrampungaken rumiyin dolananipun, saksampunipun nembe saged dipunewahi.'
  }
}

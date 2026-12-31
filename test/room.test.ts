import { beforeEach, describe, expect, it } from 'vitest'
import { polite } from '../src/text/en/polite'
import { rude } from '../src/text/en/rude'
import { polite as sopan } from '../src/text/id/polite'
import { rude as kasar } from '../src/text/id/rude'
import { FakeChat, GROUP } from './fakeTelegram'

const { eaten, errors: errorLines, lines, lobby: lobbyLines, prompts } = rude

let chat: FakeChat
beforeEach(() => {
  chat = new FakeChat()
})

/** Four real players, just started. */
async function startFour() {
  await chat.say('1', '/newgame')
  for (const id of ['2', '3', '4']) await chat.join(id)
  await chat.say('1', '/startgame')
}

/** Everyone who still has buttons in their newest prompt presses the first one. */
async function everyoneTaps() {
  const { game } = chat.state()
  const { phaseId } = game!
  for (const { id, alive, role } of game!.players) {
    if (id.startsWith('fake_') || !alive || (game!.phase === 'night' && role === 'villager')) continue
    if (chat.state().game?.phaseId === phaseId) await chat.tap(id)
  }
  if (chat.state().game?.phaseId === phaseId) await chat.skipPhase()
}

async function playToTheEnd() {
  for (let i = 0; i < 100 && chat.state().game; i++) {
    if (chat.state().game!.phase === 'night' || chat.state().game!.phase === 'vote') await everyoneTaps()
    else await chat.nextWake()
  }
  expect(chat.state().game).toBeNull()
}

describe('lobby', () => {
  it('opens a room with a Join link, and refuses a second one', async () => {
    await chat.say('1', '/newgame')
    expect(chat.group[0]!.buttons).toEqual([{ text: 'Join', url: `https://t.me/TestWolfBot?start=join_${GROUP}` }])
    expect(chat.group[0]!.text).toContain('1. @User1')
    await chat.say('2', '/newgame')
    expect(chat.group.at(-1)!.text).toBe(lobbyLines.busy)
  })

  it('asks the host to open the DM first when the bot cannot reach them', async () => {
    chat.blocked.add('1')
    await chat.say('1', '/newgame')
    expect(chat.group).toHaveLength(1)
    expect(chat.group[0]!.buttons[0]).toMatchObject({ text: lobbyLines.openDmButton })
    chat.blocked.clear()
    await chat.say('1', '/newgame')
    expect(chat.state().game?.phase).toBe('lobby')
  })

  it('groups quick joins into few edits, and shows everyone in the end', async () => {
    await chat.say('1', '/newgame')
    for (const id of ['2', '3', '4', '5', '6']) await chat.join(id)
    expect(chat.edits).toBe(0)
    await chat.nextWake()
    expect(chat.edits).toBe(1)
    expect(chat.group[0]!.text).toContain('6. @User6')
    expect(chat.state().game?.phase).toBe('lobby')
  })

  it('closes when the countdown ends without enough players, and can open again', async () => {
    await chat.say('1', '/newgame')
    await chat.skipPhase()
    expect(chat.group.at(-1)!.text).toMatch(/^The match doesn't start/)
    expect(chat.group[0]!.buttons).toEqual([])
    await chat.say('1', '/newgame')
    expect(chat.state()).toMatchObject({ matchId: 2, game: { phase: 'lobby' } })
  })

  it('reminds at 1 minute, 30 and 15 seconds, then deletes that and says the match does not start', async () => {
    await chat.say('1', '/newgame')
    for (const [time, text] of [[60_000, '1 minute left'], [90_000, '30 seconds left'], [105_000, '15 seconds left']] as const) {
      await chat.nextWake()
      expect(chat.time).toBe(time)
      expect(chat.group.at(-1)!.text).toContain(`${text} to join. 1 in, and I need at least 4.`)
    }
    await chat.nextWake()
    expect(chat.group.map(m => m.text)).toEqual([expect.stringContaining('New game'), expect.stringMatching(/^The match doesn't start\. Only 1 of you turned up/)])
  })

  it('reminds again after more time, starting at 2 minutes', async () => {
    await chat.say('1', '/newgame')
    await chat.say('1', '/extend')
    await chat.nextWake()
    expect(chat.time).toBe(30_000)
    expect(chat.group.at(-1)!.text).toContain('2 minutes left')
  })

  it('deletes the reminders and says the match starts', async () => {
    await chat.say('1', '/newgame')
    await chat.nextWake()
    for (const id of ['2', '3', '4']) await chat.join(id)
    await chat.skipPhase()
    const texts = chat.group.map(m => m.text)
    expect(texts.join()).not.toContain('left to join')
    expect(texts.some(text => /^The match starts now.* 4 /.test(text))).toBe(true)
  })

  it('answers spam once, then again after 10 seconds', async () => {
    await chat.say('1', '/newgame')
    for (let i = 0; i < 5; i++) await chat.say('1', '/extend')
    expect(chat.state().game!.deadline).toBe(150_000)
    const complaints = () => chat.group.filter(m => m.text === errorLines['extended-too-soon'])
    expect(complaints()).toHaveLength(1)
    chat.time += 10_000
    await chat.say('1', '/extend')
    expect(complaints()).toHaveLength(2)
  })

  it('tells people when a command does not apply', async () => {
    await chat.say('1', '/startgame')
    expect(chat.group.at(-1)!.text).toBe(lobbyLines.none)
    await chat.say('1', '/newgame')
    await chat.say('1', '/startgame')
    expect(chat.group.at(-1)!.text).toBe(errorLines['not-enough-players'])
  })
})

describe('match', () => {
  it('tags real players wherever the group sees their name, except the dead in the living list', async () => {
    await startFour()
    await playToTheEnd()
    const untagged = chat.group.flatMap(m => m.text.split('\n')).filter(line => /(?<!@)User\d/.test(line))
    for (const line of untagged) expect(line).toMatch(/^💀 User\d \(/)
    expect(chat.group.at(-1)!.tagged.sort()).toEqual(['1', '2', '3', '4'])
  })

  it('keeps roles and night prompts out of the group', async () => {
    await startFour()
    const { players } = chat.state().game!
    for (const { id, role } of players) {
      const prompted = chat.dms(id).some(m => m.buttons.length)
      expect(prompted).toBe(role !== 'villager')
    }
    expect(chat.group.map(m => m.text).join()).not.toMatch(/You're (a|the) /)
  })

  it('plays from start to finish with real players only', async () => {
    await startFour()
    await playToTheEnd()
    expect(chat.group.at(-1)!.text).toMatch(/🏆/)
    expect(chat.wakeTime).toBeNull()
  })

  it('tells the victim they were eaten, and announces the death apart from the discussion', async () => {
    await startFour()
    await everyoneTaps()
    const victim = chat.state().game!.players.find(p => !p.alive)!
    expect(eaten).toContain(chat.dms(victim.id).at(-1)!.text)
    const [death, discussion] = chat.group.slice(-2).map(m => m.text)
    expect(death).toContain(victim.name)
    expect(discussion).toContain('90 seconds')
    expect(discussion).not.toContain(victim.name)
  })

  it('tells the group about each vote in a new message, and tags both players', async () => {
    await startFour()
    await chat.skipPhase()
    await chat.skipPhase()
    const before = chat.group.length

    await chat.tap('1', 'User2')
    const [vote] = chat.group.slice(before)
    expect(vote!.text).toMatch(/@User1 .*@User2/)
    expect(vote!.tagged).toEqual(['1', '2'])

    await chat.tap('1', 'User2')
    chat.time += 5000
    await chat.tap('1', 'User3')
    expect(chat.group.slice(before).map(m => m.text)).toEqual([vote!.text, expect.stringMatching(/@User1 (flips|changes) to @User3/)])
  })

  it('puts votes that arrive together in one message, all before the result', async () => {
    await startFour()
    await chat.skipPhase()
    await chat.skipPhase()
    const before = chat.group.length
    for (const id of ['1', '2', '3', '4']) await chat.tap(id, prompts.nobody)
    const [first, rest, result] = chat.group.slice(before).map(m => m.text)
    expect(first).toContain('@User1')
    expect(rest!.split('\n')).toEqual([2, 3, 4].map(n => expect.stringContaining(`@User${n} `)))
    expect(lines.choseNobody.some(line => result!.startsWith(line))).toBe(true)
  })

  it('lists the living and the dead with their role after a vote', async () => {
    await startFour()
    await everyoneTaps()
    const victim = chat.state().game!.players.find(p => !p.alive)!
    await chat.skipPhase()
    for (const { id, alive } of chat.state().game!.players) if (alive) await chat.tap(id, prompts.nobody)
    expect(chat.group.at(-2)!.text).toMatch(new RegExp(`(🟢 @User\\d\\n){3}💀 ${victim.name} \\((Villager|Seer)\\)$`))
  })

  it('rejects a button from an earlier match', async () => {
    await startFour()
    const wolf = chat.state().game!.players.find(p => p.role === 'werewolf')!.id
    const index = chat.messages.findLastIndex(m => m.chatId === wolf && m.buttons.length)
    const [button] = chat.messages[index]!.buttons
    while (chat.state().game) await chat.skipPhase()
    expect(chat.state().game).toBeNull()

    await startFour()
    await chat.press(wolf, 'data' in button! ? button.data : '', index)
    expect(chat.toasts.at(-1)).toBe(errorLines.stale)
    expect(chat.state().game!.picks).toEqual({})
  })

  it('continues after a server restart', async () => {
    await startFour()
    const before = chat.state()
    chat.restart()
    await chat.nextWake()
    expect(chat.state().matchId).toBe(before.matchId)
    expect(chat.state().game!.phase).toBe('discussion')
  })

  it('handles taps that arrive at the same moment', async () => {
    await startFour()
    await chat.skipPhase()
    await chat.skipPhase()
    await Promise.all(['1', '2', '3', '4'].map(id => chat.tap(id, prompts.nobody)))
    expect(chat.state().game).toMatchObject({ phase: 'night', round: 2 })
  })
})

describe('discussion', () => {
  it('warns at 30 and 15 seconds', async () => {
    await startFour()
    await chat.skipPhase()
    const { deadline } = chat.state().game!

    for (const seconds of [30, 15]) {
      await chat.nextWake()
      expect(chat.time).toBe(deadline! - seconds * 1000)
      expect(chat.group.at(-1)!.text).toContain(`${seconds} seconds`)
    }
    await chat.nextWake()
    expect(chat.state().game!.phase).toBe('vote')
    expect(chat.group.some(m => /^(30|15) seconds/.test(m.text))).toBe(false)
  })

  it.each([
    [0, /0 messages/],
    [1, /1 message /],
    [3, /3 messages/],
    [4, null]
  ])('after %i messages in the first minute, only complains when it was quiet', async (count, complaint) => {
    await startFour()
    await chat.skipPhase()
    chat.chatter(count)
    await chat.nextWake()
    // Messages after the first minute, and the bot's own, do not count.
    chat.chatter(10)
    await chat.nextWake()
    const warning = chat.group.at(-1)!.text
    if (complaint) expect(warning).toMatch(complaint)
    else expect(warning).not.toMatch(/first minute/)
  })

  it('does not count its own answers as talk', async () => {
    await startFour()
    await chat.skipPhase()
    await chat.say('1', '/rules')
    chat.chatter(2)
    await chat.nextWake()
    await chat.nextWake()
    expect(chat.group.at(-1)!.text).toMatch(/[23] messages/)
  })

  it('continues a match that was saved before mistakes were counted', async () => {
    await startFour()
    const old = chat.state()
    const { tally, voteOrder, ...game } = old.game!
    chat.saveRaw({ ...old, game })
    await playToTheEnd()
    expect(chat.state().game).toBeNull()
  })

  it('sends one warning, not two, after waking up late', async () => {
    await startFour()
    await chat.skipPhase()
    const before = chat.group.length
    chat.time = chat.state().game!.deadline! - 5000
    await chat.nextWake()
    expect(chat.group.slice(before).map(m => m.text)).toEqual([expect.stringContaining('15 seconds')])
  })
})

describe('night prompts', () => {
  const prompt = (id: string) => chat.dms(id).at(-1)!

  /** Five players, so there is a doctor. Returns the one with this role. */
  async function startFive(role: string) {
    await chat.say('1', '/newgame')
    for (const id of ['2', '3', '4', '5']) await chat.join(id)
    await chat.say('1', '/startgame')
    return chat.state().game!.players.find(p => p.role === role)!.id
  }

  async function nextNight() {
    for (let i = 0; i < 3; i++) await chat.skipPhase()
  }

  it('tells the doctor why last night\'s player is missing', async () => {
    const doctor = await startFive('doctor')
    const name = prompt(doctor).buttons[0]!.text
    await chat.tap(doctor, name)
    await nextNight()
    expect(prompt(doctor).text).toContain(`You protected ${name} last night`)
    expect(prompt(doctor).buttons.map(b => b.text)).not.toContain(name)
  })

  it('tells the seer the exact role', async () => {
    const seer = await startFive('seer')
    const doctor = chat.state().game!.players.find(p => p.role === 'doctor')!
    await chat.tap(seer, doctor.name)
    await chat.skipPhase()
    expect(chat.dms(seer).map(m => m.text)).toContain(`${doctor.name} is just a Doctor.`)
  })

  it('lets the seer check the same player again', async () => {
    const seer = await startFive('seer')
    const name = prompt(seer).buttons[0]!.text
    await chat.tap(seer, name)
    await nextNight()
    expect(prompt(seer).buttons.map(b => b.text)).toContain(name)
  })
})

describe('fake players', () => {
  it('fills the room for the owner only', async () => {
    await chat.say('2', '/newgame')
    await chat.say('2', '/fill 5')
    expect(chat.state().game!.players).toHaveLength(1)
    await chat.say('1', '/fill 5')
    expect(chat.state().game!.players).toHaveLength(6)
  })

  it.each([2, 5, 10])('lets two real players finish a match with %i fake ones, without messaging the fakes', async count => {
    await chat.say('1', '/newgame')
    await chat.join('2')
    await chat.say('1', `/fill ${count}`)
    if (chat.state().game!.phase === 'lobby') await chat.say('1', '/startgame')
    await playToTheEnd()
    expect(chat.messages.filter(m => m.chatId.startsWith('fake_'))).toEqual([])
  })
})

describe('tone', () => {
  const RUDE = /\b(damn|idiots?|cowards?|dumb\w*|hell|useless|bloody|muppets?|numpties|plonkers?|pillocks?|sod|gits?|bugger\w*)\b/i

  it('lets an admin change it, and nobody else', async () => {
    chat.admins.add('1')
    await chat.say('2', '/settings')
    expect(chat.group.at(-1)).toMatchObject({ text: rude.settings.current, buttons: [{ text: '✅ English' }, { text: 'Bahasa Indonesia' }, { text: 'Basa Jawa' }, { text: '✅ Funny rude' }, { text: 'Polite' }] })

    await chat.pressInGroup('2', 'Polite')
    expect(chat.toasts.at(-1)).toBe(rude.settings.adminOnly)
    expect(chat.group.at(-1)!.text).toBe(rude.settings.current)

    await chat.pressInGroup('1', 'Polite')
    expect(chat.group.at(-1)).toMatchObject({ text: polite.settings.current, buttons: [{ text: '✅ English' }, { text: 'Bahasa Indonesia' }, { text: 'Basa Jawa' }, { text: 'Funny rude' }, { text: '✅ Polite' }] })
  })

  it('cannot change during a game, not even in the lobby', async () => {
    chat.admins.add('1')
    await chat.say('1', '/settings')
    const settings = chat.messages.length - 1
    await chat.say('1', '/newgame')
    const button = chat.messages[settings]!.buttons.at(-1)
    await chat.press('1', 'data' in button! ? button.data : '', settings, GROUP)
    expect(chat.toasts.at(-1)).toBe(rude.settings.locked)
    await chat.say('1', '/settings')
    expect(chat.group.at(-1)!.text).toBe(rude.settings.locked)
  })

  it('uses the group tone for /rules and /guide, also during a game', async () => {
    chat.admins.add('1')
    await chat.say('1', '/settings')
    await chat.pressInGroup('1', 'Polite')
    await startFour()
    await chat.say('2', '/rules')
    expect(chat.group.at(-1)!.text).toBe(polite.rules)
    await chat.say('2', '/guide')
    expect(chat.group.at(-1)!.text).toBe(polite.guide.menu)
    await chat.pressInGroup('2', 'Seer')
    expect(chat.group.at(-1)!.text).toContain(polite.guide.roles.seer)
  })

  it('stays polite in the group and in every DM for a whole game, also after a restart', async () => {
    chat.admins.add('1')
    await chat.say('1', '/settings')
    await chat.pressInGroup('1', 'Polite')
    chat.restart()
    const before = chat.messages.length
    await startFour()
    await playToTheEnd()
    for (const { text } of chat.messages.slice(before)) expect(text).not.toMatch(RUDE)
    const endings = Object.entries(polite.lines).filter(([key]) => /^(villageWins|wolvesWin)/.test(key)).flatMap(([, versions]) => versions)
    expect(endings.some(line => chat.group.at(-1)!.text.startsWith(line.split('{')[0]!))).toBe(true)
  })

  it('changes language and tone separately, and speaks only Indonesian for a whole game', async () => {
    chat.admins.add('1')
    await chat.say('1', '/settings')
    await chat.pressInGroup('1', 'Bahasa Indonesia')
    expect(chat.group.at(-1)!.text).toBe(kasar.settings.current)
    await chat.pressInGroup('1', 'Sopan')
    expect(chat.group.at(-1)!.text).toBe(sopan.settings.current)

    const before = chat.messages.length
    await startFour()
    await playToTheEnd()
    for (const { text } of chat.messages.slice(before)) expect(text).not.toMatch(/\b(the|you|your|and|seconds|minutes?|nobody|who)\b/i)
  })

  it('is polite and English in a new group', async () => {
    chat = new FakeChat(null)
    await chat.say('1', '/newgame')
    expect(chat.group[0]!.text).toMatch(/^Who wants to play Werewolf\?/)
  })

  it('keeps the tone of a group that chose it before languages existed', async () => {
    chat.saveRaw({ matchId: 3, tone: 'rude' })
    await chat.say('1', '/rules')
    expect(chat.group.at(-1)!.text).toBe(rude.rules)
  })
})

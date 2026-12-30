import { beforeEach, describe, expect, it } from 'vitest'
import { errorLines, lobbyLines } from '../src/text/lines'
import { FakeChat, GROUP } from './fakeTelegram'

let chat: FakeChat
beforeEach(() => {
  chat = new FakeChat()
})

describe('lobby', () => {
  it('opens a room with a Join link, and refuses a second one', async () => {
    await chat.say('1', '/newgame')
    expect(chat.group[0]!.buttons).toEqual([{ text: 'Join', url: `https://t.me/TestWolfBot?start=join_${GROUP}` }])
    expect(chat.group[0]!.text).toContain('1. User1')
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
    expect(chat.group[0]!.text).toContain('6. User6')
    expect(chat.state().game?.phase).toBe('lobby')
  })

  it('closes when the countdown ends without enough players, and can open again', async () => {
    await chat.say('1', '/newgame')
    await chat.nextWake()
    expect(chat.group[0]!.text).toContain(lobbyLines.closed['not-enough-players'])
    expect(chat.group[0]!.buttons).toEqual([])
    await chat.say('1', '/newgame')
    expect(chat.state()).toMatchObject({ matchId: 2, game: { phase: 'lobby' } })
  })

  it('tells people when a command does not apply', async () => {
    await chat.say('1', '/startgame')
    expect(chat.group.at(-1)!.text).toBe(lobbyLines.none)
    await chat.say('1', '/newgame')
    await chat.say('1', '/startgame')
    expect(chat.group.at(-1)!.text).toBe(errorLines['not-enough-players'])
  })
})

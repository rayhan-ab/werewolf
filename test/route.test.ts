import { describe, expect, it } from 'vitest'
import { pickData, route } from '../src/telegram/route'

const from = { id: 7, first_name: 'Rayhan' }
const say = (text: string, type = 'group', id = -5) => route({ message: { chat: { id, type }, from, text } }, 'WolfBot')

describe('route', () => {
  it('sends group commands to that group, with or without the bot name', () => {
    const request = { type: 'command', command: 'newgame', argument: '', user: { id: '7', name: 'Rayhan' } }
    expect(say('/newgame')).toEqual({ to: 'room', chatId: '-5', request })
    expect(say('/newgame@wolfbot')).toEqual({ to: 'room', chatId: '-5', request })
  })

  it('ignores commands for other bots, normal chat and unknown commands', () => {
    for (const text of ['/newgame@OtherBot', 'I think it is Bryan', '/weather']) expect(say(text)).toEqual({ to: 'nowhere' })
  })

  it('turns the Join link into a join for the right group', () => {
    expect(say('/start join_-100123', 'private', 7)).toMatchObject({ to: 'room', chatId: '-100123', request: { type: 'join' } })
    expect(say('/start', 'private', 7)).toEqual({ to: 'reply', chatId: '7', reply: 'hello' })
    expect(say('/newgame', 'private', 7)).toEqual({ to: 'reply', chatId: '7', reply: 'group-only' })
  })

  it('reads its own button data back, and ignores broken data', () => {
    const tap = (data: string) => route({ callback_query: { id: 'c', from, data, message: { message_id: 3 } } }, 'WolfBot')
    expect(tap(pickData('-100123', 2, 9, '42'))).toMatchObject({
      chatId: '-100123',
      request: { type: 'pick', matchId: 2, phaseId: 9, targetId: '42', messageId: 3 }
    })
    expect(tap(pickData('-100123', 2, 9, null))).toMatchObject({ request: { targetId: null } })
    expect(tap('p:nonsense')).toEqual({ to: 'nowhere' })
  })
})

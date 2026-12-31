import { describe, expect, it } from 'vitest'
import { guide, guideData, ROLES } from '../src/telegram/guide'
import { pickData, route } from '../src/telegram/route'
import { rude } from '../src/text/en/rude'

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
    const tap = (data: string, id = 7) => route({ callback_query: { id: 'c', from, data, message: { message_id: 3, chat: { id, type: 'private' } } } }, 'WolfBot')
    expect(tap(pickData('-100123', 2, 9, '42'))).toMatchObject({
      chatId: '-100123',
      request: { type: 'pick', matchId: 2, phaseId: 9, targetId: '42', messageId: 3 }
    })
    expect(tap(pickData('-100123', 2, 9, null))).toMatchObject({ request: { targetId: null } })
    expect(tap('p:nonsense')).toEqual({ to: 'nowhere' })
  })

  it('opens the guide in a DM, but leaves it to the room in a group, because groups have settings', () => {
    expect(say('/guide', 'private', 7)).toEqual({ to: 'guide', chatId: '7', topic: null })
    expect(say('/rules', 'private', 7)).toEqual({ to: 'reply', chatId: '7', reply: 'rules' })
    expect(say('/guide')).toMatchObject({ to: 'room', chatId: '-5', request: { type: 'command', command: 'guide' } })

    const tap = (type: string, id: number) =>
      route({ callback_query: { id: 'c', from, data: guideData('seer'), message: { message_id: 3, chat: { id, type } } } }, 'WolfBot')
    expect(tap('private', 7)).toEqual({ to: 'guide', chatId: '7', topic: 'seer', tap: { callbackId: 'c', messageId: 3 } })
    expect(tap('group', -5)).toEqual({ to: 'room', chatId: '-5', request: { type: 'guide', topic: 'seer', callbackId: 'c', messageId: 3 } })
  })
})

describe('guide', () => {
  it('lists every role, and every page leads back to the list', () => {
    expect(guide(null, rude).buttons.map(b => b.text)).toEqual(['Villager', 'Werewolf', 'Seer', 'Doctor'])
    for (const role of ROLES) expect(guide(role, rude).buttons).toEqual([{ text: 'Back to roles', data: guideData(null) }])
  })

  it('shows the real role split', () => {
    expect(guide('werewolf', rude).text).toContain('A match has 1 Werewolf with 4 to 6 players, 2 with 7 to 9 and 3 with 10 to 12.')
    expect(guide('seer', rude).text).toContain('Every match has 1 Seer.')
    expect(guide('doctor', rude).text).toContain('A match needs at least 5 players to have a Doctor.')
  })
})

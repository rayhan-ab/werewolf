import { Room, type RoomData, type RoomStore } from '../src/telegram/room'
import { type RoomRequest, route } from '../src/telegram/route'
import type { Button, Telegram } from '../src/telegram/types'
import { toHtml, toPlain } from '../src/text/tag'

export const GROUP = '-1001234567890'
export const BOT = 'TestWolfBot'
export const OWNER = '1'

interface Sent {
  chatId: string
  text: string
  buttons: Button[]
  /** Ids of the users this message notifies. */
  tagged: string[]
  removed?: boolean
}

/** A Telegram group in memory: records every message, and lets a test press buttons and move the clock. */
export class FakeChat {
  messages: Sent[] = []
  edits = 0
  toasts: (string | undefined)[] = []
  blocked = new Set<string>()
  admins = new Set<string>()
  time = 0
  wakeTime: number | null = null
  room: Room
  private saved: string | undefined

  /** Rude by default, because that is what most tests compare with. */
  constructor(saved: object | null = { voice: { language: 'en', tone: 'rude' } }) {
    if (saved) this.saved = JSON.stringify(saved)
    this.room = this.open()
  }

  /** Starts over from what was saved, like a server restart. */
  restart() {
    this.room = this.open()
  }

  /** Puts data from an older version in storage, then starts from it. */
  saveRaw(data: object) {
    this.saved = JSON.stringify(data)
    this.restart()
  }

  say(userId: string, text: string) {
    return this.deliver({ message: { chat: { id: Number(GROUP), type: 'supergroup', title: 'Test' }, from: from(userId), text } })
  }

  join(userId: string) {
    return this.deliver({ message: { chat: { id: Number(userId), type: 'private' }, from: from(userId), text: `/start join_${GROUP}` } })
  }

  /** Presses a button on the newest message with buttons in the user's DM. */
  async tap(userId: string, label?: string) {
    const index = this.messages.findLastIndex(m => m.chatId === userId && m.buttons.length)
    const button = this.messages[index]?.buttons.find(b => label === undefined || b.text === label)
    if (!button || !('data' in button)) throw new Error(`No button ${label} for ${userId}`)
    await this.press(userId, button.data, index)
  }

  /** Presses a button on a message in the group. */
  pressInGroup(userId: string, label: string) {
    const index = this.messages.findLastIndex(m => m.chatId === GROUP && m.buttons.length)
    const button = this.messages[index]!.buttons.find(b => b.text.endsWith(label))
    if (!button || !('data' in button)) throw new Error(`No button ${label} in the group`)
    const message = { message_id: index, chat: { id: Number(GROUP), type: 'supergroup' } }
    return this.deliver({ callback_query: { id: 'tap', from: from(userId), data: button.data, message } })
  }

  press(userId: string, data: string, messageId: number, chatId = userId) {
    return this.deliver({ callback_query: { id: 'tap', from: from(userId), data, message: { message_id: messageId, chat: { id: Number(chatId), type: chatId === GROUP ? 'supergroup' : 'private' } } } })
  }

  /** Jumps to the next time the room asked to be woken. */
  async nextWake() {
    if (this.wakeTime === null) throw new Error('The room is not waiting for anything')
    this.time = Math.max(this.time, this.wakeTime)
    this.wakeTime = null
    await this.room.wake()
  }

  /** Messages between players, which the bot never receives. */
  chatter(count: number) {
    for (let i = 0; i < count; i++) this.messages.push(read(GROUP, 'hello', []))
  }

  /** Lets time run until the current phase is over. */
  async skipPhase() {
    const { phaseId } = this.state().game!
    while (this.state().game?.phaseId === phaseId) await this.nextWake()
  }

  get group() {
    return this.messages.filter(m => m.chatId === GROUP && !m.removed)
  }

  dms(userId: string) {
    return this.messages.filter(m => m.chatId === userId)
  }

  state(): RoomData {
    return JSON.parse(this.saved!) as RoomData
  }

  private async deliver(update: Parameters<typeof route>[0]) {
    const target = route(update, BOT)
    if (target.to !== 'room') throw new Error('Not meant for a room')
    await this.room.handle(target.request as RoomRequest, 'Test')
  }

  private open(): Room {
    const telegram: Telegram = {
      send: async (chatId, text, buttons = []) => {
        if (this.blocked.has(chatId)) return null
        for (const b of buttons) if ('data' in b && Buffer.byteLength(b.data) > 64) throw new Error('Button data is too long')
        return this.messages.push(read(chatId, text, buttons)) - 1
      },
      edit: async (chatId, messageId, text, buttons = []) => {
        if (this.messages[messageId]?.chatId !== chatId) throw new Error('Edited a message from another chat')
        this.messages[messageId] = read(chatId, text, buttons)
        this.edits++
      },
      remove: async (chatId, messageIds) => {
        for (const id of messageIds) {
          if (this.messages[id]?.chatId !== chatId) throw new Error('Removed a message from another chat')
          this.messages[id].removed = true
        }
      },
      isAdmin: async (_, userId) => this.admins.has(userId),
      toast: async (_, text) => void this.toasts.push(text)
    }
    const store: RoomStore = {
      load: async () => (this.saved ? (JSON.parse(this.saved) as RoomData) : undefined),
      save: async data => void (this.saved = JSON.stringify(data)),
      wakeAt: async time => void (this.wakeTime = time)
    }
    return new Room({ chatId: GROUP, botUsername: BOT, ownerId: OWNER, telegram, store, now: () => this.time, rng: Math.random })
  }
}

const read = (chatId: string, text: string, buttons: Button[]): Sent => ({
  chatId,
  text: toPlain(text),
  buttons,
  tagged: [...toHtml(text).matchAll(/tg:\/\/user\?id=(\d+)/g)].map(match => match[1]!)
})

const from = (id: string) => ({ id: Number(id), first_name: `User${id}` })

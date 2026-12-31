import { DurableObject } from 'cloudflare:workers'
import { telegramApi } from './telegram/api'
import { guide } from './telegram/guide'
import { Room, type RoomData } from './telegram/room'
import { type RoomRequest, type Route, route } from './telegram/route'
import type { Update } from './telegram/types'
import { infoLines } from './text/lines'
import { DEFAULT_VOICE, textsFor } from './text/texts'

export interface Env {
  ROOMS: DurableObjectNamespace<GroupRoom>
  TELEGRAM_BOT_TOKEN: string
  /** Telegram sends this back with every update, which proves the update is real. */
  TELEGRAM_WEBHOOK_SECRET: string
  TELEGRAM_BOT_USERNAME: string
  TELEGRAM_OWNER_ID?: string
  /** Only set in local tests, to talk to a fake Telegram. */
  TELEGRAM_API_URL?: string
}

const api = (env: Env) => telegramApi(env.TELEGRAM_BOT_TOKEN, env.TELEGRAM_API_URL)

async function showGuide({ chatId, topic, tap }: Extract<Route, { to: 'guide' }>, env: Env) {
  const { text, buttons } = guide(topic, textsFor(DEFAULT_VOICE))
  if (!tap) return void (await api(env).send(chatId, text, buttons))
  await Promise.all([api(env).toast(tap.callbackId), api(env).edit(chatId, tap.messageId, text, buttons)])
}

/** One object per Telegram group. Its alarm is the timer for every phase. */
export class GroupRoom extends DurableObject<Env> {
  private room: Room | undefined

  async handle(chatId: string, request: RoomRequest, chatTitle?: string) {
    await this.ctx.storage.put('chatId', chatId)
    await this.open(chatId).handle(request, chatTitle)
  }

  override async alarm() {
    const chatId = await this.ctx.storage.get<string>('chatId')
    if (chatId) await this.open(chatId).wake()
  }

  private open(chatId: string): Room {
    const { storage } = this.ctx
    this.room ??= new Room({
      chatId,
      botUsername: this.env.TELEGRAM_BOT_USERNAME,
      ownerId: this.env.TELEGRAM_OWNER_ID,
      telegram: api(this.env),
      store: {
        load: () => storage.get<RoomData>('room'),
        save: data => storage.put('room', data),
        wakeAt: time => (time === null ? storage.deleteAlarm() : storage.setAlarm(time))
      },
      now: () => Date.now(),
      rng: () => crypto.getRandomValues(new Uint32Array(1))[0]! / 2 ** 32
    })
    return this.room
  }
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST' || new URL(request.url).pathname !== '/telegram') return new Response('Not found', { status: 404 })
    if (!env.TELEGRAM_WEBHOOK_SECRET || request.headers.get('x-telegram-bot-api-secret-token') !== env.TELEGRAM_WEBHOOK_SECRET) {
      return new Response('Forbidden', { status: 403 })
    }

    // Always answer 200 after this point. Telegram resends updates that fail, and a broken one would come back forever.
    try {
      const update = await request.json<Update>()
      const target = route(update, env.TELEGRAM_BOT_USERNAME)
      if (target.to === 'reply') await api(env).send(target.chatId, target.reply === 'rules' ? textsFor(DEFAULT_VOICE).rules : infoLines[target.reply])
      if (target.to === 'guide') await showGuide(target, env)
      if (target.to === 'room') {
        await env.ROOMS.get(env.ROOMS.idFromName(target.chatId)).handle(target.chatId, target.request, update.message?.chat.title)
      }
    } catch (error) {
      console.error('Update failed', error)
    }
    return new Response('ok')
  }
} satisfies ExportedHandler<Env>

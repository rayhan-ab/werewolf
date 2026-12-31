import type { Role } from '../engine/types'
import { LANGUAGES, TONES, type Voice } from '../text/texts'
import { ROLES } from './guide'
import type { Update, User } from './types'

export type GroupCommand = 'newgame' | 'extend' | 'startgame' | 'cancel' | 'leave' | 'settings' | 'rules' | 'guide' | 'fill'

export type RoomRequest =
  | { type: 'command'; command: GroupCommand; argument: string; user: User }
  | { type: 'join'; user: User }
  | { type: 'guide'; topic: Role | null; callbackId: string; messageId: number }
  | { type: 'voice'; user: User; change: Partial<Voice>; callbackId: string; messageId: number }
  | { type: 'pick'; user: User; matchId: number; phaseId: number; targetId: string | null; callbackId: string; messageId: number }

export type Route =
  | { to: 'room'; chatId: string; request: RoomRequest }
  | { to: 'reply'; chatId: string; reply: 'hello' | 'rules' | 'group-only' }
  | { to: 'guide'; chatId: string; topic: Role | null; tap?: { callbackId: string; messageId: number } }
  | { to: 'nowhere' }

const GROUP_COMMANDS: readonly string[] = ['newgame', 'extend', 'startgame', 'cancel', 'leave', 'settings', 'rules', 'guide', 'fill'] satisfies GroupCommand[]
const NOWHERE: Route = { to: 'nowhere' }

export const joinLink = (botUsername: string, chatId: string) => `https://t.me/${botUsername}?start=join_${chatId}`

/** Button data is limited to 64 bytes. The match and phase make old buttons harmless. */
export const pickData = (chatId: string, matchId: number, phaseId: number, targetId: string | null) =>
  `p:${chatId}:${matchId}:${phaseId}:${targetId ?? ''}`

export const voiceData = ({ language, tone }: Partial<Voice>) => `v:${language ?? tone}`

/** Decides which group's room an update belongs to, if any. */
export function route(update: Update, botUsername: string): Route {
  if (update.callback_query) return routeTap(update.callback_query)

  const { message } = update
  if (!message?.from || !message.text) return NOWHERE
  const match = /^\/([a-z]+)(?:@(\w+))?(?:\s+(.*))?$/s.exec(message.text)
  if (!match) return NOWHERE
  const [, command = '', addressee, argument = ''] = match
  if (addressee && addressee.toLowerCase() !== botUsername.toLowerCase()) return NOWHERE

  const user = toUser(message.from)
  const chatId = String(message.chat.id)
  if (message.chat.type === 'private') {
    if (command === 'guide') return { to: 'guide', chatId, topic: null }
    if (command === 'rules') return { to: 'reply', chatId, reply: 'rules' }
    const joining = /^join_(-\d+)$/.exec(argument)
    if (command === 'start' && joining) return { to: 'room', chatId: joining[1]!, request: { type: 'join', user } }
    if (command === 'start') return { to: 'reply', chatId, reply: 'hello' }
    return GROUP_COMMANDS.includes(command) ? { to: 'reply', chatId, reply: 'group-only' } : NOWHERE
  }

  if (message.chat.type !== 'group' && message.chat.type !== 'supergroup') return NOWHERE
  if (!GROUP_COMMANDS.includes(command)) return NOWHERE
  return { to: 'room', chatId, request: { type: 'command', command: command as GroupCommand, argument: argument.trim(), user } }
}

function routeTap(tap: NonNullable<Update['callback_query']>): Route {
  if (!tap.message) return NOWHERE
  const page = /^g:(\w*)$/.exec(tap.data ?? '')
  if (page) {
    const topic = ROLES.find(role => role === page[1]) ?? null
    const chatId = String(tap.message.chat.id)
    const at = { callbackId: tap.id, messageId: tap.message.message_id }
    // A group has its own settings, which only its room knows.
    return tap.message.chat.type === 'private' ? { to: 'guide', chatId, topic, tap: at } : { to: 'room', chatId, request: { type: 'guide', topic, ...at } }
  }

  const choice = /^v:(\w+)$/.exec(tap.data ?? '')?.[1]
  const language = LANGUAGES.find(name => name === choice)
  const tone = TONES.find(name => name === choice)
  if (language || tone) {
    const change = language ? { language } : { tone }
    const request: RoomRequest = { type: 'voice', user: toUser(tap.from), change, callbackId: tap.id, messageId: tap.message.message_id }
    return { to: 'room', chatId: String(tap.message.chat.id), request }
  }

  const match = /^p:(-\d+):(\d+):(\d+):(\w*)$/.exec(tap.data ?? '')
  if (!match) return NOWHERE
  const [, chatId, matchId, phaseId, targetId] = match
  return {
    to: 'room',
    chatId: chatId!,
    request: {
      type: 'pick',
      user: toUser(tap.from),
      matchId: Number(matchId),
      phaseId: Number(phaseId),
      targetId: targetId || null,
      callbackId: tap.id,
      messageId: tap.message.message_id
    }
  }
}

const toUser = (from: { id: number; first_name: string }): User => ({ id: String(from.id), name: from.first_name.replace(/\p{Cc}/gu, '').trim().slice(0, 32) || 'Nameless' })

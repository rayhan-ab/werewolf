import { toHtml } from '../text/tag'
import type { Button, Telegram } from './types'

const MAX_WAIT_SECONDS = 10

interface Reply {
  ok: boolean
  description?: string
  result?: { message_id?: number } | { user: { id: number } }[]
  parameters?: { retry_after?: number }
}

export function telegramApi(token: string, baseUrl = 'https://api.telegram.org'): Telegram {
  async function call(method: string, body: object, retry: boolean): Promise<Reply> {
    const response = await fetch(`${baseUrl}/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    })
    const reply = (await response.json()) as Reply
    if (reply.ok) return reply

    const wait = reply.parameters?.retry_after
    if (retry && wait !== undefined && wait <= MAX_WAIT_SECONDS) {
      await new Promise(resolve => setTimeout(resolve, wait * 1000))
      return call(method, body, false)
    }
    console.warn(`Telegram ${method} failed: ${reply.description}`)
    return reply
  }

  // A failed call must never stop a match. The error is logged without the URL, because the URL holds the token.
  async function attempt(method: string, body: object, retry: boolean): Promise<Reply> {
    try {
      return await call(method, body, retry)
    } catch (error) {
      console.error(`Telegram ${method} could not be reached: ${error instanceof Error ? error.name : 'unknown error'}`)
      return { ok: false }
    }
  }

  return {
    async send(chatId, text, buttons) {
      const body = {
        chat_id: chatId,
        text: toHtml(text),
        parse_mode: 'HTML',
        reply_markup: keyboard(buttons)
      }
      const reply = await attempt('sendMessage', body, true)
      return reply.result && 'message_id' in reply.result ? (reply.result.message_id ?? null) : null
    },
    async edit(chatId, messageId, text, buttons) {
      await attempt('editMessageText', { chat_id: chatId, message_id: messageId, text: toHtml(text), parse_mode: 'HTML', reply_markup: keyboard(buttons) }, false)
    },
    async remove(chatId, messageIds) {
      await attempt('deleteMessages', { chat_id: chatId, message_ids: messageIds }, false)
    },
    async isAdmin(chatId, userId) {
      const { result } = await attempt('getChatAdministrators', { chat_id: chatId }, false)
      return Array.isArray(result) && result.some(admin => String(admin.user.id) === userId)
    },
    async toast(callbackId, text) {
      await attempt('answerCallbackQuery', { callback_query_id: callbackId, text }, false)
    }
  }
}

function keyboard(buttons: Button[] | undefined) {
  if (!buttons?.length) return undefined
  return { inline_keyboard: buttons.map(b => ['url' in b ? { text: b.text, url: b.url } : { text: b.text, callback_data: b.data }]) }
}

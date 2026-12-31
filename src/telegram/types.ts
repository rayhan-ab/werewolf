export type Button = { text: string; data: string } | { text: string; url: string }

/** What the game needs from Telegram. Tests use a fake one. */
export interface Telegram {
  /** Returns the new message's id, or null when Telegram refused it, for example because the player blocked the bot. */
  send(chatId: string, text: string, buttons?: Button[]): Promise<number | null>
  /** Leaving out buttons removes the ones already there. */
  edit(chatId: string, messageId: number, text: string, buttons?: Button[]): Promise<void>
  /** Removes the bot's own messages. This works without being an admin. */
  remove(chatId: string, messageIds: number[]): Promise<void>
  isAdmin(chatId: string, userId: string): Promise<boolean>
  /** Answers a button tap with a small popup. */
  toast(callbackId: string, text?: string): Promise<void>
}

export interface User {
  id: string
  name: string
}

interface RawUser {
  id: number
  first_name: string
}

interface RawChat {
  id: number
  type: string
  title?: string
}

/** The parts of a Telegram update the bot reads. */
export interface Update {
  message?: { chat: RawChat; from?: RawUser; text?: string }
  callback_query?: { id: string; from: RawUser; data?: string; message?: { message_id: number; chat: RawChat } }
}

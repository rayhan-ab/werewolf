import type { Player } from '../engine/types'

// Texts stay plain until they are sent. A tag travels inside them as "\u0001id\u0002@Name\u0003".
const TAG = /\u0001(\d+)\u0002([^\u0003]*)\u0003/g

/** Tags a real Telegram user, so they get a notification. Fake players have no account and stay plain. */
export const tag = ({ id, name }: Pick<Player, 'id' | 'name'>) => (/^\d+$/.test(id) ? `\u0001${id}\u0002@${name}\u0003` : name)

/** Escapes everything first, so a player name can never break the message or sneak in its own formatting. */
export const toHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(TAG, '<a href="tg://user?id=$1">$2</a>')

/** The text as people read it. */
export const toPlain = (text: string) => text.replace(TAG, '$2')

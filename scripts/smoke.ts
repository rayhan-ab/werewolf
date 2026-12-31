import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// Runs the real worker on the local Cloudflare runtime against a fake Telegram server. Usage: npm run smoke
const WORKER = 'http://127.0.0.1:8799'
const TELEGRAM_PORT = 8798
const GROUP = -100777

interface Call {
  method: string
  chat_id?: string
  message_id?: number
  text?: string
  reply_markup?: { inline_keyboard: { text: string; callback_data?: string }[][] }
}
const calls: Call[] = []

const telegram = createServer((request, response) => {
  let body = ''
  request.on('data', chunk => (body += chunk))
  request.on('end', () => {
    calls.push({ method: request.url!.split('/').at(-1)!, ...(JSON.parse(body) as object) })
    response.setHeader('content-type', 'application/json')
    response.end(JSON.stringify({ ok: true, result: { message_id: calls.length } }))
  })
})

const from = (id: number) => ({ id, first_name: `User${id}` })
const post = (update: object, secret = 'smoke-secret') =>
  fetch(`${WORKER}/telegram`, { method: 'POST', headers: { 'x-telegram-bot-api-secret-token': secret }, body: JSON.stringify(update) })
const say = (id: number, text: string) => post({ message: { chat: { id: GROUP, type: 'supergroup', title: 'Smoke' }, from: from(id), text } })

async function until<T>(what: string, check: () => T | undefined | false, seconds = 15): Promise<T> {
  for (const end = Date.now() + seconds * 1000; Date.now() < end; await new Promise(resolve => setTimeout(resolve, 200))) {
    const value = check()
    if (value) return value
  }
  throw new Error(`Timed out waiting for: ${what}`)
}

const storage = await mkdtemp(join(tmpdir(), 'werewolf-smoke-'))
await new Promise<void>(resolve => telegram.listen(TELEGRAM_PORT, '127.0.0.1', resolve))
const vars = {
  TELEGRAM_BOT_TOKEN: 'smoke-token',
  TELEGRAM_WEBHOOK_SECRET: 'smoke-secret',
  TELEGRAM_BOT_USERNAME: 'SmokeBot',
  TELEGRAM_OWNER_ID: '1',
  TELEGRAM_API_URL: `http://127.0.0.1:${TELEGRAM_PORT}`
}
const wrangler = spawn(
  process.execPath,
  [
    'node_modules/wrangler/bin/wrangler.js',
    'dev',
    '--ip=127.0.0.1',
    '--port=8799',
    `--persist-to=${storage}`,
    ...Object.entries(vars).flatMap(([key, value]) => ['--var', `${key}:${value}`])
  ],
  { env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' }, stdio: ['ignore', 'pipe', 'pipe'] }
)
let log = ''
wrangler.stdout.on('data', chunk => (log += chunk))
wrangler.stderr.on('data', chunk => (log += chunk))

try {
  await until('the worker to start', () => /Ready on/.test(log), 40)
  assert.equal((await post({}, 'wrong')).status, 403, 'an update without the secret is refused')

  await say(1, '/guide')
  await until('the guide menu', () => calls.find(c => c.method === 'sendMessage' && c.reply_markup?.inline_keyboard.length === 4))
  await post({ callback_query: { id: 'page', from: from(1), data: 'g:seer', message: { message_id: 1, chat: { id: GROUP, type: 'supergroup' } } } })
  await until('the Seer page', () => calls.find(c => c.method === 'editMessageText' && c.text?.startsWith('Seer')))

  await say(1, '/newgame')
  await until('the Join message', () => calls.find(c => c.method === 'sendMessage' && c.text?.startsWith('Who wants to play Werewolf?')))
  await post({ message: { chat: { id: 2, type: 'private' }, from: from(2), text: `/start join_${GROUP}` } })
  await until('the alarm to update the join list', () => calls.find(c => c.method === 'editMessageText' && c.text?.includes('2. <a href="tg://user?id=2">@User2</a>')))

  await say(1, '/fill 5')
  await say(1, '/startgame')
  await until('both role DMs', () => [1, 2].every(id => calls.some(c => c.chat_id === String(id) && /You're (a|the) /.test(c.text ?? ''))))

  // Real players with a night job press their first button. Everyone else is fake, so the night then ends.
  for (const id of [1, 2]) {
    const prompt = calls.findLast(c => c.chat_id === String(id) && c.reply_markup)
    const data = prompt?.reply_markup?.inline_keyboard[0]?.[0]?.callback_data
    if (data) await post({ callback_query: { id: 'tap', from: from(id), data, message: { message_id: 1, chat: { id, type: 'private' } } } })
  }
  await until('the morning message', () => calls.find(c => c.chat_id === String(GROUP) && /90 seconds/.test(c.text ?? '')))
  assert.doesNotMatch(log, /Update failed|Uncaught/)
  console.log(`Smoke test passed, ${calls.length} Telegram calls`)
} catch (error) {
  console.error(log.slice(-3000))
  throw error
} finally {
  wrangler.kill()
  telegram.close()
  await rm(storage, { recursive: true, force: true })
}

// Points Telegram at the deployed worker and sets the command menu.
// Usage: npm run connect -- https://werewolf.<account>.workers.dev
const [workerUrl] = process.argv.slice(2)
const { TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET } = process.env
if (!workerUrl?.startsWith('https://') || !TELEGRAM_BOT_TOKEN || !TELEGRAM_WEBHOOK_SECRET) {
  console.error('Needs the worker URL, plus TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET in .env')
  process.exit(1)
}

const everywhere = [
  { command: 'guide', description: 'See what each role does' },
  { command: 'rules', description: 'Read the short rules' }
]
const inGroups = [
  { command: 'newgame', description: 'Open a room for a new match' },
  { command: 'extend', description: 'Add 30 seconds before the match starts' },
  { command: 'startgame', description: 'Start now (host only)' },
  { command: 'leave', description: 'Leave the room before the match starts' },
  { command: 'cancel', description: 'Close the room (host only)' },
  { command: 'settings', description: 'Change my language, or make me rude or polite (admins only)' },
  ...everywhere
]

async function call(method: string, body: object) {
  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body)
  })
  const reply = (await response.json()) as { ok: boolean; description?: string }
  if (!reply.ok) throw new Error(`${method} failed: ${reply.description}`)
  console.log(`${method} done`)
}

await call('setMyCommands', { commands: everywhere })
await call('setMyCommands', { commands: inGroups, scope: { type: 'all_group_chats' } })
await call('setWebhook', {
  url: new URL('/telegram', workerUrl).href,
  secret_token: TELEGRAM_WEBHOOK_SECRET,
  allowed_updates: ['message', 'callback_query'],
  drop_pending_updates: true
})

export {}

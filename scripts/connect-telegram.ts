// Points Telegram at the deployed worker and sets the command menu.
// Usage: npm run connect -- https://werewolf.<account>.workers.dev
const [workerUrl] = process.argv.slice(2)
const { TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET } = process.env
if (!workerUrl?.startsWith('https://') || !TELEGRAM_BOT_TOKEN || !TELEGRAM_WEBHOOK_SECRET) {
  console.error('Needs the worker URL, plus TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET in .env')
  process.exit(1)
}

/** Each command with its description in English, and in Indonesian for people whose Telegram is in Indonesian. */
const inGroups = [
  ['newgame', 'Open a room for a new match', 'Buka permainan baru di grup ini'],
  ['extend', 'Add 30 seconds before the match starts', 'Tambah 30 detik sebelum permainan dimulai'],
  ['startgame', 'Start now (host only)', 'Mulai sekarang (khusus host)'],
  ['leave', 'Leave the room before the match starts', 'Keluar sebelum permainan dimulai'],
  ['cancel', 'Close the room (host only)', 'Batalkan permainan (khusus host)'],
  ['settings', 'Change my language, or make me funny rude or polite (admins only)', 'Ganti bahasa saya, atau buat saya kasar lucu atau sopan (khusus admin)'],
  ['guide', 'See what each role does', 'Lihat penjelasan setiap role'],
  ['rules', 'Read the short rules', 'Baca aturan singkatnya']
] as const
const everywhere = inGroups.filter(([command]) => command === 'guide' || command === 'rules')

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

for (const language_code of ['', 'id']) {
  const menu = (commands: readonly (typeof inGroups)[number][]) =>
    commands.map(([command, english, indonesian]) => ({ command, description: language_code === 'id' ? indonesian : english }))
  await call('setMyCommands', { commands: menu(everywhere), language_code })
  await call('setMyCommands', { commands: menu(inGroups), scope: { type: 'all_group_chats' }, language_code })
}
await call('setWebhook', {
  url: new URL('/telegram', workerUrl).href,
  secret_token: TELEGRAM_WEBHOOK_SECRET,
  allowed_updates: ['message', 'callback_query'],
  drop_pending_updates: true
})

export {}

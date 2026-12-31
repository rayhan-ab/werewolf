import type { Role } from './types'

const SECOND = 1000

export const MIN_PLAYERS = 4
export const MAX_PLAYERS = 12
export const MAX_MISSED_VOTES = 2

export const LOBBY_MS = 120 * SECOND
export const EXTEND_MS = 30 * SECOND
/** The wait between two extensions, whoever asks. */
export const EXTEND_GAP_MS = 20 * SECOND
export const LOBBY_MAX_MS = 300 * SECOND
export const NIGHT_MS = 45 * SECOND
/** The pause between the last night pick and the morning, so nobody dies the moment night falls. */
export const DAWN_MS = 5 * SECOND
export const DISCUSSION_MS = 90 * SECOND
export const VOTE_MS = 45 * SECOND
/** Time left in a phase when the group gets a reminder. */
export const REMINDERS_MS = {
  lobby: [120 * SECOND, 60 * SECOND, 30 * SECOND, 15 * SECOND],
  discussion: [30 * SECOND, 15 * SECOND]
}

export function rolesFor(count: number): Role[] {
  if (count < MIN_PLAYERS || count > MAX_PLAYERS) throw new RangeError(`No role split for ${count} players`)

  const wolves = count >= 10 ? 3 : count >= 7 ? 2 : 1
  const roles: Role[] = [...Array<Role>(wolves).fill('werewolf'), 'seer']
  if (count >= 5) roles.push('doctor')
  while (roles.length < count) roles.push('villager')
  return roles
}

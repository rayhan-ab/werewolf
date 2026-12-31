import type { ErrorCode, GameEvent, Role } from '../engine/types'

/** Several versions of one line. The bot picks one at random. */
type Versions = readonly [string, ...string[]]

type LineKey =
  | 'started'
  | 'night'
  | 'killed'
  | 'saved'
  | 'nobodyKilled'
  | 'discussion'
  | 'warning'
  | 'vote'
  | 'voted'
  | 'votedNobody'
  | 'changedVote'
  | 'burnedVillage'
  | 'burnedWolf'
  | 'nobodyBurned'
  | 'removed'
  | 'villageWins'
  | 'wolvesWin'
  | 'abandoned'

type CloseReason = Extract<GameEvent, { type: 'closed' }>['reason']

/** Everything the bot says in a group and its games, in one language and tone. */
export interface Texts {
  roleIntro: Record<Role, string>
  lines: Record<LineKey, Versions>
  /** Sent to the victim only. */
  eaten: Versions
  dms: Record<'pack' | 'wolfPicked' | 'wolvesSplit' | 'seerWolf' | 'seerSafe', string>
  prompts: Record<'werewolf' | 'seer' | 'doctor' | 'vote' | 'protectedLastNight' | 'nobody', string>
  lobby: Record<
    | 'open'
    | 'join'
    | 'joined'
    | 'openDm'
    | 'openDmButton'
    | 'hosting'
    | 'busy'
    | 'none'
    | 'reminder'
    | 'reminderReady'
    | 'extended'
    | 'hostChanged'
    | 'started',
    string
  > & { closed: Record<CloseReason, string> }
  errors: Record<ErrorCode, string>
}

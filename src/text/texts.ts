import type { ErrorCode, GameEvent, Role } from '../engine/types'
import { polite } from './en/polite'
import { rude } from './en/rude'

export const TONES = ['rude', 'polite'] as const
export type Tone = (typeof TONES)[number]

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
  settings: Record<'current' | 'adminOnly' | 'locked', string>
}

export const toneNames: Record<Tone, string> = { rude: 'Rude', polite: 'Polite' }

const english: Record<Tone, Texts> = { rude, polite }

export const textsFor = (tone: Tone): Texts => english[tone]

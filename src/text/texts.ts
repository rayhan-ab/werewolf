import type { ErrorCode, GameEvent, Role } from '../engine/types'
import * as enPolite from './en/polite'
import * as enRude from './en/rude'
import * as idPolite from './id/polite'
import * as idRude from './id/rude'
import * as jvPolite from './jv/polite'
import * as jvRude from './jv/rude'

export const LANGUAGES = ['en', 'id', 'jv'] as const
export type Language = (typeof LANGUAGES)[number]

export const TONES = ['rude', 'polite'] as const
export type Tone = (typeof TONES)[number]

/** How the bot talks in a group. */
export interface Voice {
  language: Language
  tone: Tone
}

/** Several versions of one line. The bot picks one at random. */
type Versions = readonly [string, ...string[]]

/** Which one fits is decided in narrate.ts. A line must be true every time its key is used, so it never guesses who was talking or who was quiet. */
type LineKey =
  | 'started'
  | 'night'
  | 'killed'
  | 'saved'
  /** The Doctor saved someone, and it is not the first night without a kill. */
  | 'savedAgain'
  | 'nobodyKilled'
  /** Extra versions of `nobodyKilled` for when nobody has died yet. */
  | 'everyoneAlive'
  /** The wolves forgot to pick, and not for the first time. */
  | 'nobodyKilledAgain'
  | 'discussion'
  | 'warning'
  /** Hardly any messages in the first minute of the discussion. */
  | 'quiet'
  | 'vote'
  | 'voted'
  | 'votedNobody'
  | 'changedVote'
  | 'changedToNobody'
  | 'burnedVillage'
  /** The second innocent player. */
  | 'burnedVillageAgain'
  /** The third innocent player and later. */
  | 'burnedVillageFedUp'
  | 'burnedWolf'
  | 'tie'
  | 'tieAgain'
  /** "Nobody" got the most votes. */
  | 'choseNobody'
  | 'noVotes'
  | 'removed'
  | 'villageWins'
  /** Every wolf was burned, and no innocent player was. */
  | 'villageWinsClean'
  /** Burned {count} innocent players first, at least 2. */
  | 'villageWinsAfterBurning'
  /** Burned nobody in {count} votes, at least 2. */
  | 'villageWinsAfterNoBurns'
  | 'wolvesWin'
  /** The village burned {count} innocent players, at least 2. */
  | 'wolvesWinHelped'
  /** Nobody died in {count} nights, at least 2. */
  | 'wolvesWinHungry'
  | 'abandoned'

type CloseReason = Extract<GameEvent, { type: 'closed' }>['reason']

/** Everything the bot says in a group and its games, in one language and tone. */
export interface Texts {
  /** Small words the code puts together itself. */
  words: Record<'and' | 'seconds' | 'minute' | 'minutes' | 'message' | 'messages', string>
  roleIntro: Record<Role, string>
  lines: Record<LineKey, Versions>
  /** Names who voted first for an innocent player. Only the rude tone does that. */
  blame?: Versions
  /** Sent to the victim only. */
  eaten: Versions
  dms: Record<'pack' | 'wolfPicked' | 'wolvesSplit' | 'seerWolf' | 'seerOther', string>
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
  rules: string
  guide: Record<'menu' | 'back' | 'villagerAmount', string> & {
    amounts: Record<'always' | 'fromPlayers' | 'ranges' | 'range', string>
    roles: Record<Role, string>
  }
  settings: Record<'current' | Tone | 'adminOnly' | 'locked', string>
}

/** Each in its own language, so people find theirs. */
export const languageNames: Record<Language, string> = { en: 'English', id: 'Bahasa Indonesia', jv: 'Basa Jawa' }

const packs: Record<Language, Record<Tone, Texts>> = {
  en: { rude: enRude.rude, polite: enPolite.polite },
  id: { rude: idRude.rude, polite: idPolite.polite },
  jv: { rude: jvRude.rude, polite: jvPolite.polite }
}

/** Used in new groups, and always in the bot's own DM, where no group's settings apply. */
export const DEFAULT_VOICE: Voice = { language: 'en', tone: 'polite' }

export const textsFor = ({ language, tone }: Voice): Texts => packs[language][tone]

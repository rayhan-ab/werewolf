import { describe, expect, it } from 'vitest'
import { DEFAULT_VOICE, LANGUAGES, textsFor, TONES } from '../src/text/texts'

/** Every text by its path, for example "lines.killed". Versions of one line are kept together. */
function flatten(value: unknown, path = ''): [string, string[]][] {
  if (typeof value === 'string') return [[path, [value]]]
  if (Array.isArray(value)) return [[path, value as string[]]]
  return Object.entries(value as object).flatMap(([key, child]) => flatten(child, path ? `${path}.${key}` : key))
}
const blanksIn = (texts: string[]) => new Set(texts.join().match(/\{\w+\}/g))

/** Too strong for any tone. */
const SWEARING = {
  en: /\b(\w*fuck\w*|\w*shit\w*|ass|assholes?|arse\w*|bastards?|wank\w*|bollocks|dick\w*|cock\w*|piss\w*|twats?|cunts?|bitch\w*)\b/i,
  id: /\b(anjing|bangsat\w*|gobl[oa][kg]|tolol|kimak|pantek|ngentot|kontol|memek|bajingan|babi)\b/i,
  jv: /\b(w?asu|su|jancok|bajingan|goblok|kegobloken|ndlogok)\b/i
}

/** Fine when funny rude, never when polite. */
const MILD = {
  en: /\b(damn|idiots?|cowards?|bloody|muppets?|numpties|plonkers?|pillocks?|sod|gits?|bugger\w*|toss)\b/i,
  id: /\b(anjir|bego|ampas|beban|payah|kampret\w*|bacot|mampus|cupu|sialan|sempak)\b/i,
  jv: /\b(bajigur|pekok|jangkrik|kampret|cangkem\w*|modar)\b/i
}

const voices = LANGUAGES.flatMap(language => TONES.map(tone => ({ language, tone })))

describe.each(voices)('$language $tone texts', voice => {
  const all = flatten(textsFor(voice))
  const original = new Map(flatten(textsFor(DEFAULT_VOICE)))

  it('fill in the same blanks as the original', () => {
    for (const [path, versions] of all) {
      // Only the rude tone names who voted first.
      if (path === 'blame') {
        expect(voice.tone).toBe('rude')
        for (const text of versions) expect(text).toContain('{voter}')
        continue
      }
      const known = blanksIn(original.get(path)!)
      const used = blanksIn(versions)
      expect([path, [...used].sort()]).toEqual([path, [...known].sort()])
    }
  })

  it('have no colon in the middle of a sentence', () => {
    for (const [, versions] of all) for (const text of versions) expect(text).not.toMatch(/\w: /)
  })

  it('never mock who someone is', () => {
    const text = all.flatMap(([, versions]) => versions).join('\n')
    expect(text).not.toMatch(/\b(lonte|perek|banci|bencong|monyet|autis|idiot|cacat|picek|budheg)\b/i)
  })

  it('never swear, and use mild words only when rude', () => {
    const texts = all.flatMap(([, versions]) => versions)
    expect(texts.filter(text => SWEARING[voice.language].test(text))).toEqual([])
    if (voice.tone === 'polite') expect(texts.filter(text => MILD[voice.language].test(text))).toEqual([])
  })
})

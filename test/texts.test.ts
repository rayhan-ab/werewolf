import { describe, expect, it } from 'vitest'
import { DEFAULT_VOICE, LANGUAGES, textsFor, TONES } from '../src/text/texts'

/** Every text by its path, for example "lines.killed". Versions of one line are kept together. */
function flatten(value: unknown, path = ''): [string, string[]][] {
  if (typeof value === 'string') return [[path, [value]]]
  if (Array.isArray(value)) return [[path, value as string[]]]
  return Object.entries(value as object).flatMap(([key, child]) => flatten(child, path ? `${path}.${key}` : key))
}
const blanksIn = (texts: string[]) => new Set(texts.join().match(/\{\w+\}/g))

const SWEARING = {
  en: /\b(damn\w*|rubbish\w*|rubbish|backside\w*|backside|damn|idiots?|gits?|cowards?|bloody|plonkers?|rubbish|muppets?|pillocks?|sod|numpties?|gits?)\b/i,
  id: /\b(anjir|anjir|kampret|bego|bego|bego|sialan|sialan|kampret|bacot|mampus|sialan|cupu|kampret|sialan|kampret|sialan|kampret|sempak)\b/i,
  jv: /\b(w?bajigur|cah|jangkrik|kampret|bajigur|bego|kepinteren|pekok|pekok|jangkrik|kampret|cangkem\w*|modar)\b/i
}

const voices = LANGUAGES.flatMap(language => TONES.map(tone => ({ language, tone })))

describe.each(voices)('$language $tone texts', voice => {
  const all = flatten(textsFor(voice))
  const original = new Map(flatten(textsFor(DEFAULT_VOICE)))

  it('fill in the same blanks as the original', () => {
    for (const [path, versions] of all) {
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

  it('swear only when rude', () => {
    const swearing = all.flatMap(([, versions]) => versions).filter(text => SWEARING[voice.language].test(text))
    if (voice.tone === 'polite') expect(swearing).toEqual([])
    else expect(swearing.length).toBeGreaterThan(15)
  })
})

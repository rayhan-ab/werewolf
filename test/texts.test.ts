import { describe, expect, it } from 'vitest'
import { textsFor, TONES } from '../src/text/texts'

/** Every text by its path, for example "lines.killed". Versions of one line are kept together. */
function flatten(value: unknown, path = ''): [string, string[]][] {
  if (typeof value === 'string') return [[path, [value]]]
  if (Array.isArray(value)) return [[path, value as string[]]]
  return Object.entries(value as object).flatMap(([key, child]) => flatten(child, path ? `${path}.${key}` : key))
}
const blanks = (text: string) => [...new Set(text.match(/\{\w+\}/g))].sort().join()

describe.each(TONES.filter(tone => tone !== 'rude'))('%s texts', tone => {
  const original = new Map(flatten(textsFor('rude')))

  it.each(flatten(textsFor(tone)))('%s only uses blanks the bot fills in', (path, versions) => {
    const known = original.get(path)!.join()
    for (const text of versions) for (const blank of text.match(/\{\w+\}/g) ?? []) expect(known).toContain(blank)
    expect(versions.some(text => blanks(text) === blanks(original.get(path)![0]!))).toBe(true)
  })
})

it.each(TONES)('%s texts have no colon in the middle of a sentence', tone => {
  for (const [, versions] of flatten(textsFor(tone))) for (const text of versions) expect(text).not.toMatch(/\w: /)
})

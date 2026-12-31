import { describe, expect, it } from 'vitest'
import { tag, toHtml, toPlain } from '../src/text/tag'

describe('tag', () => {
  it('links a real player, and leaves a fake one plain', () => {
    expect(toHtml(`${tag({ id: '42', name: 'Hana' })} is dead.`)).toBe('<a href="tg://user?id=42">@Hana</a> is dead.')
    expect(toPlain(`${tag({ id: '42', name: 'Hana' })} is dead.`)).toBe('@Hana is dead.')
    expect(tag({ id: 'fake_Raka', name: 'Raka' })).toBe('Raka')
  })

  it('escapes names, inside and outside a tag', () => {
    expect(toHtml(tag({ id: '42', name: '<b>&' }))).toBe('<a href="tg://user?id=42">@&lt;b&gt;&amp;</a>')
    expect(toHtml('1 < 2 & <a href="x">')).toBe('1 &lt; 2 &amp; &lt;a href="x"&gt;')
  })
})

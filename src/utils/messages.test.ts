import { describe, expect, it } from 'vitest'
import { formatWish, getMessage, messages } from './messages'
import type { WishDetails } from '../types'

const details: WishDetails = {
  name: 'Amina',
  relation: 'Friend',
  language: 'Roman Urdu',
  tone: 'Friendly',
  note: 'Hamesha khush raho!',
}

describe('wish message generation', () => {
  it('picks a language-matched wish that is not in the recent five', () => {
    const recent = messages
      .filter((message) => message.language === 'Mix')
      .slice(0, 5)
      .map((message) => message.text)
    const wish = getMessage('Mix', recent, () => 0)

    expect(messages.find((message) => message.text === wish)?.language).toBe('Mix')
    expect(recent).not.toContain(wish)
  })

  it('formats the chosen name, relation, tone, and optional note into the greeting', () => {
    const formatted = formatWish(details, 'Khushiyan milti rahein.')

    expect(formatted).toContain('Mere pyare dost, Amina!')
    expect(formatted).toContain('Dher sara pyaar,')
    expect(formatted).toContain('Hamesha khush raho!')
  })
})

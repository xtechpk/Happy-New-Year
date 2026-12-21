export type Language = 'English' | 'Roman Urdu' | 'Mix'
export type Tone = 'Formal' | 'Friendly' | 'Funny' | 'Emotional' | 'Shayari-style'
export type Relation = 'Friend' | 'Family' | 'Partner' | 'Boss/Colleague' | 'Teacher' | 'Custom'
export type ThemeName = 'fireworks' | 'snowflakes' | 'aurora' | 'glitter'

export interface WishDetails {
  name: string
  relation: Relation
  language: Language
  tone: Tone
  note: string
}

export interface WishMessage {
  language: Language
  text: string
}

export interface Resolution {
  id: string
  text: string
}

export type ThemePreference = 'light' | 'dark' | 'system'

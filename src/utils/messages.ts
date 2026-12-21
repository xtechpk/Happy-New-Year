import type { Language, Relation, Tone, WishDetails, WishMessage } from '../types'

export const messages: WishMessage[] = [
  {
    language: 'English',
    text: 'May the new year bring you joy, good health, and beautiful beginnings.',
  },
  {
    language: 'English',
    text: 'Here is to fresh starts, brave dreams, and a year full of wonderful surprises.',
  },
  {
    language: 'English',
    text: 'Wishing you twelve months of laughter, love, and moments worth remembering.',
  },
  {
    language: 'English',
    text: 'May every day of 2027 bring you one step closer to what makes you happy.',
  },
  {
    language: 'English',
    text: 'May your home be filled with warmth and your heart with hope this year.',
  },
  {
    language: 'English',
    text: 'A new chapter begins! Wishing you success, peace, and plenty of reasons to smile.',
  },
  {
    language: 'English',
    text: 'May your hard work bloom into success and your kind heart find happiness.',
  },
  {
    language: 'English',
    text: 'Wishing you bright mornings, peaceful evenings, and a truly magical year.',
  },
  {
    language: 'English',
    text: 'May 2027 be your most adventurous, joyful, and fulfilling year yet.',
  },
  {
    language: 'English',
    text: 'Sending you love and the very best wishes for a sparkling New Year.',
  },
  {
    language: 'Roman Urdu',
    text: 'Naya saal aap ke liye khushiyan, sehat aur khoobsurat shuruaat laaye.',
  },
  {
    language: 'Roman Urdu',
    text: 'Dua hai 2027 aap ke har khwab ko haqeeqat ke qareeb le aaye.',
  },
  {
    language: 'Roman Urdu',
    text: 'Har din muskurahat, har pal sukoon aur har qadam kamyabi mile.',
  },
  {
    language: 'Roman Urdu',
    text: 'Naye saal mein aap ki zindagi mohabbat aur roshni se bhar jaye.',
  },
  {
    language: 'Roman Urdu',
    text: 'Aap ke ghar mein barkat ho aur dil mein umeed hamesha zinda rahe.',
  },
  {
    language: 'Roman Urdu',
    text: 'Nayi manzilein, naye irade aur dher sari khushiyan aap ka intezar kar rahi hain.',
  },
  { language: 'Roman Urdu', text: 'Aane wala har lamha aap ke liye yaadgar aur dilkash ho.' },
  {
    language: 'Roman Urdu',
    text: 'Aap ki mehnat rang laaye aur har dua qubool ho. Naya saal mubarak!',
  },
  {
    language: 'Roman Urdu',
    text: '2027 aap ke liye taraqqi, sukoon aur pyari si hairaniyan laaye.',
  },
  {
    language: 'Roman Urdu',
    text: 'Naya saal mubarak! Hansi, mohabbat aur kamyabi aap ka saath dein.',
  },
  {
    language: 'Mix',
    text: 'Naya saal brings fresh hopes, bright days, aur bohat sari khushiyan!',
  },
  {
    language: 'Mix',
    text: 'May 2027 aap ke liye success, sukoon aur beautiful memories laaye.',
  },
  { language: 'Mix', text: 'New year, new dreams — aap ka har din khushi se roshan ho.' },
  { language: 'Mix', text: 'Wishing you love, laughter aur aap ke tamam khwabon ki takmeel.' },
  { language: 'Mix', text: 'A fresh chapter shuru ho raha hai — may it be your best one yet!' },
  {
    language: 'Mix',
    text: 'Aap ki zindagi good vibes, great health aur endless smiles se bhar jaye.',
  },
  { language: 'Mix', text: 'May every new day aap ko apni manzil ke aur qareeb le aaye.' },
  { language: 'Mix', text: 'Cheers to naye iraday, big wins aur dil se nikli hui khushiyan!' },
  { language: 'Mix', text: 'May your home be full of pyaar and your heart full of umeed.' },
  { language: 'Mix', text: '2027 aap ke liye magical moments aur wonderful surprises laaye!' },
]

const relationGreetings: Record<Relation, Record<Language, string>> = {
  Friend: { English: 'Dear friend', 'Roman Urdu': 'Mere pyare dost', Mix: 'Hey dost' },
  Family: {
    English: 'To my dear family',
    'Roman Urdu': 'Mere azeez ghar walon',
    Mix: 'Dear family',
  },
  Partner: {
    English: 'To my favourite person',
    'Roman Urdu': 'Mere dil ke qareeb',
    Mix: 'My favourite person',
  },
  'Boss/Colleague': {
    English: 'Dear colleague',
    'Roman Urdu': 'Mohtaram saathi',
    Mix: 'Dear colleague',
  },
  Teacher: { English: 'Dear teacher', 'Roman Urdu': 'Mohtaram ustad', Mix: 'Dear teacher' },
  Custom: { English: 'Dear', 'Roman Urdu': 'Aziz', Mix: 'Dear' },
}

const toneOpenings: Record<Tone, Record<Language, string>> = {
  Formal: {
    English: 'With warm regards,',
    'Roman Urdu': 'Nek tamannao ke saath,',
    Mix: 'Warm regards,',
  },
  Friendly: {
    English: 'Sending you a big hug,',
    'Roman Urdu': 'Dher sara pyaar,',
    Mix: 'Big hugs aur pyaar,',
  },
  Funny: {
    English: 'New year, same amazing you!',
    'Roman Urdu': 'Naya saal, wohi zabardast aap!',
    Mix: 'New year, same superstar!',
  },
  Emotional: {
    English: 'You make every year brighter,',
    'Roman Urdu': 'Aap har saal ko roshan karte hain,',
    Mix: 'You make har saal special,',
  },
  'Shayari-style': {
    English: 'New dreams bloom beneath the stars,',
    'Roman Urdu': 'Naye khwab sitaron tale sajain,',
    Mix: 'Naye khwab, shining stars,',
  },
}

export function formatWish(details: WishDetails, text: string): string {
  const { name, relation, language, tone, note } = details
  const greeting = relationGreetings[relation][language]
  const opening = toneOpenings[tone][language]
  const personalNote = note.trim() ? `\n\n${note.trim()}` : ''
  return `${greeting}, ${name}!\n\n${opening} ${text}${personalNote}`
}

export function getMessage(
  language: Language,
  recentMessages: string[],
  random: () => number = Math.random,
): string {
  const available = messages.filter(
    (message) => message.language === language && !recentMessages.includes(message.text),
  )
  const choices =
    available.length > 0 ? available : messages.filter((item) => item.language === language)
  const index = Math.min(choices.length - 1, Math.floor(random() * choices.length))
  return choices[index]?.text ?? messages[0]!.text
}

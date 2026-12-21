# Happy New Year 2027

A mobile-first, frontend-only greeting app for making, sharing, and downloading personalized New Year cards. Built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and canvas-confetti.

## Features

- Local-time 2027 countdown with an automatic celebration state.
- Personalized greeting cards with English, Roman Urdu, and Mix messages.
- Card themes, share-sheet and social fallbacks, and PNG downloads.
- Browser-local resolution notes, system-aware light/dark theme, and opt-in music.
- Reduced-motion support, keyboard focus styles, and an installable offline PWA.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

## Quality checks

```bash
npm test
npm run lint
npm run format:check
```

## Deploy to Vercel

1. Import this project into Vercel, or connect its Git repository.
2. Keep the framework preset as **Vite**.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy. The SPA rewrite is configured in `vercel.json`; no environment variables are needed.

## Add background music

A soft, original New Year waltz instrumental is included at `src/assets/music/new-year.mp3`. It loops only after the visitor taps the music button. Replace it with an MP3 you are licensed to use if you prefer another track. Volume and mute preferences are saved in local storage when available.

## Edit greeting messages

Edit `src/utils/messages.ts`. Add entries to the `messages` array with one of the `English`, `Roman Urdu`, or `Mix` language values. The greeting formatter uses the selected relation and tone, and keeps recently used messages out of the next five picks.

## Personalization

The footer credits Ali Hassan. Replace `https://example.com/` in `public/sitemap.xml` with the deployed site URL before publishing.

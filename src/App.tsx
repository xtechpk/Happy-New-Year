import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { lazy, Suspense, useEffect, useState, type MouseEvent } from 'react'
import { Hero } from './components/Hero'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Toast } from './components/Toast'
import { useReducedMotionPreference } from './hooks/useReducedMotion'
import type { ThemePreference } from './types'
import { readStorage, writeStorage } from './utils/storage'

const Countdown = lazy(() =>
  import('./components/Countdown').then((module) => ({ default: module.Countdown })),
)
const WishExperience = lazy(() =>
  import('./components/WishExperience').then((module) => ({ default: module.WishExperience })),
)
const CelebrationActivities = lazy(() =>
  import('./components/CelebrationActivities').then((module) => ({
    default: module.CelebrationActivities,
  })),
)
const ResolutionWall = lazy(() =>
  import('./components/ResolutionWall').then((module) => ({ default: module.ResolutionWall })),
)
const musicFiles = import.meta.glob<string>('./assets/music/*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
})

type Theme = 'light' | 'dark'

function getInitialPreference(): ThemePreference {
  const saved = readStorage<ThemePreference>('nye-2027-theme', 'system')
  return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
}

function LoadingFallback() {
  return (
    <div className="section-loading" aria-label="Loading section">
      <span className="loading-dot" />
      <span className="loading-dot" />
      <span className="loading-dot" />
    </div>
  )
}

function AppContent() {
  const reducedMotion = useReducedMotionPreference()
  const [themePreference, setThemePreference] = useState(getInitialPreference)
  const [systemTheme, setSystemTheme] = useState<Theme>(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )
  const theme = themePreference === 'system' ? systemTheme : themePreference
  const [toast, setToast] = useState('')
  const [showSplash, setShowSplash] = useState(true)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [musicEnabled, setMusicEnabled] = useState(false)
  const [musicMuted, setMusicMuted] = useState(() => {
    const saved = readStorage<unknown>('nye-2027-music-muted', true)
    return typeof saved === 'boolean' ? saved : true
  })
  const [volume, setVolume] = useState(() => {
    const saved = readStorage<number>('nye-2027-music-volume', 0.22)
    return Number.isFinite(saved) ? Math.min(1, Math.max(0, saved)) : 0.22
  })

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 850)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystemTheme(query.matches ? 'dark' : 'light')
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#17112f' : '#fff8ee')
  }, [theme])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3400)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 560)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleTheme = () => {
    const next: ThemePreference = theme === 'dark' ? 'light' : 'dark'
    setThemePreference(next)
    if (!writeStorage('nye-2027-theme', next))
      setToast('Theme save nahi ho saka; browser storage check karein.')
  }

  const toggleMusic = async () => {
    if (musicEnabled) {
      document.querySelector<HTMLAudioElement>('#background-music')?.pause()
      setMusicEnabled(false)
      setMusicMuted(true)
      if (!writeStorage('nye-2027-music-muted', true)) {
        setToast('Music preference save nahi ho saka.')
      }
      return
    }
    const musicUrl = musicFiles['./assets/music/new-year.mp3']
    if (!musicUrl) {
      setToast('Happy New Year instrumental tayyar nahi. MP3 file check karein.')
      return
    }
    let audio = document.querySelector<HTMLAudioElement>('#background-music')
    if (!audio) {
      audio = document.createElement('audio')
      audio.id = 'background-music'
      audio.src = musicUrl
      audio.loop = true
      document.body.append(audio)
    }
    audio.volume = volume
    try {
      await audio.play()
      setMusicEnabled(true)
      setMusicMuted(false)
      if (!writeStorage('nye-2027-music-muted', false)) {
        setToast('Music preference save nahi ho saka.')
      }
    } catch (error) {
      console.error('Background music could not be played:', error)
      setToast('Music play nahi ho saki. Dobara koshish karein.')
      setMusicMuted(true)
      writeStorage('nye-2027-music-muted', true)
    }
  }

  const changeVolume = (nextVolume: number) => {
    setVolume(nextVolume)
    const audio = document.querySelector<HTMLAudioElement>('#background-music')
    if (audio) audio.volume = nextVolume
    if (!writeStorage('nye-2027-music-volume', nextVolume)) {
      setToast('Volume preference save nahi ho saka.')
    }
  }

  const handlePageTap = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return
    const target = event.target
    if (
      !(target instanceof Element) ||
      target.closest('button,a,input,select,textarea,[role="button"]')
    )
      return
    confetti({
      particleCount: 22,
      spread: 48,
      startVelocity: 24,
      origin: { x: event.clientX / window.innerWidth, y: event.clientY / window.innerHeight },
    })
  }

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            animate={{ opacity: 1 }}
            className="splash-screen"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            aria-label="Loading Happy New Year"
          >
            <motion.span
              animate={reducedMotion ? undefined : { rotate: 360, scale: [1, 1.18, 1] }}
              className="splash-star"
              transition={{
                duration: 1.2,
                repeat: reducedMotion ? 0 : Infinity,
                ease: 'easeInOut',
              }}
            >
              ✦
            </motion.span>
            <span>HELLO, 2027</span>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="app-shell" onClick={handlePageTap}>
        <Hero
          theme={theme}
          preference={themePreference}
          onThemeToggle={toggleTheme}
          musicEnabled={musicEnabled}
          musicMuted={musicMuted}
          onMusicToggle={() => void toggleMusic()}
          volume={volume}
          onVolumeChange={changeVolume}
        />
        <main>
          <Suspense fallback={<LoadingFallback />}>
            <Countdown />
            <CelebrationActivities />
            <WishExperience onToast={setToast} />
            <ResolutionWall onToast={setToast} />
          </Suspense>
        </main>
        <footer className="site-footer">
          <a aria-label="Happy New Year 2027 home" className="footer-brand" href="#home">
            <img alt="" height="34" src="/happy-new-year-logo-enterprise.svg" width="34" />
            <span>
              HAPPY NEW YEAR <small>2027</small>
            </span>
          </a>
          <p className="footer-credit">
            Made with <span aria-label="love">❤️</span> by{' '}
            <strong className="creator-name">Ali Hassan</strong>
          </p>
        </footer>
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              aria-label="Back to top"
              className="back-to-top"
              exit={{ opacity: 0, y: 12 }}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              onClick={() =>
                window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
              }
              type="button"
            >
              <ArrowUp size={21} />
            </motion.button>
          )}
        </AnimatePresence>
        <Toast message={toast} />
      </div>
    </>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  )
}

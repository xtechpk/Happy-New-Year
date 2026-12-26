import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Moon, Music2, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ThemePreference } from '../types'

interface HeroProps {
  theme: 'light' | 'dark'
  preference: ThemePreference
  onThemeToggle: () => void
  musicEnabled: boolean
  onMusicToggle: () => void
  musicMuted: boolean
  volume: number
  onVolumeChange: (volume: number) => void
}

const subtitle = 'Naya saal, nayi umeedein, naye khwab'

export function Hero({
  theme,
  preference,
  onThemeToggle,
  musicEnabled,
  onMusicToggle,
  musicMuted,
  volume,
  onVolumeChange,
}: HeroProps) {
  const [typed, setTyped] = useState('')
  const reducedMotion = useReducedMotion()
  const letters = Array.from('Happy New Year 2027')

  useEffect(() => {
    if (reducedMotion) {
      setTyped(subtitle)
      return
    }
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setTyped(subtitle.slice(0, index))
      if (index >= subtitle.length) window.clearInterval(timer)
    }, 58)
    return () => window.clearInterval(timer)
  }, [reducedMotion])

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="star-field" aria-hidden="true">
        {Array.from({ length: 22 }, (_, index) => (
          <span
            className="star"
            key={index}
            style={{
              left: `${(index * 37 + 5) % 97}%`,
              top: `${(index * 53 + 9) % 91}%`,
              width: `${(index % 3) + 1}px`,
              height: `${(index % 3) + 1}px`,
              animationDelay: `${(index % 7) * -0.43}s`,
            }}
          />
        ))}
      </div>
      <header className="top-controls">
        <a className="brand-mark" href="#home" aria-label="Happy New Year home">
          <img
            alt=""
            className="brand-logo"
            height="42"
            src="/happy-new-year-logo-enterprise.svg"
            width="42"
          />
          <span className="brand-copy">
            <span className="brand-name">HAPPY NEW YEAR</span>
            <span className="brand-year">CELEBRATION · 2027</span>
          </span>
        </a>
        <div className="control-group">
          <button
            className="icon-button"
            type="button"
            onClick={onThemeToggle}
            aria-label={`Switch theme (currently ${preference === 'system' ? `system ${theme}` : preference})`}
            title="Toggle light and dark theme"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            className={`icon-button ${musicEnabled ? 'is-active' : ''}`}
            type="button"
            onClick={onMusicToggle}
            aria-label={
              musicEnabled ? 'Turn music off' : musicMuted ? 'Turn music on' : 'Play music'
            }
            title="Toggle background music"
          >
            <Music2 size={19} />
          </button>
          <label className="volume-control">
            <span className="sr-only">Music volume</span>
            <input
              aria-label="Music volume"
              max="1"
              min="0"
              onChange={(event) => onVolumeChange(Number(event.target.value))}
              step="0.05"
              type="range"
              value={volume}
            />
          </label>
        </div>
      </header>

      <div className="hero-content">
        <motion.p
          className="eyebrow hero-eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          A LITTLE SPARK FOR A BRAND NEW YEAR
        </motion.p>
        <h1 id="hero-title" aria-label="Happy New Year 2027" className="hero-title">
          {letters.map((letter, index) => (
            <motion.span
              aria-hidden="true"
              className={letter === ' ' ? 'letter-space' : 'title-letter'}
              key={`${letter}-${index}`}
              initial={reducedMotion ? false : { opacity: 0, y: 32, rotateX: -65 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: reducedMotion ? 0 : 0.24 + index * 0.045, duration: 0.48 }}
            >
              {letter === ' ' ? '\u00a0' : letter}
            </motion.span>
          ))}
        </h1>
        <p className="hero-subtitle" aria-label={subtitle}>
          <span aria-hidden="true">{typed}</span>
          {!reducedMotion && typed.length < subtitle.length && (
            <span className="type-cursor">|</span>
          )}
        </p>
        <a className="button button-primary hero-cta" href="#wishes">
          Apni Wish Banayein <span aria-hidden="true">✦</span>
        </a>
      </div>

      <a className="scroll-cue" href="#countdown" aria-label="Scroll to countdown">
        <span className="scroll-cue-label">SCROLL TO THE MAGIC</span>
        <span className="scroll-cue-icon" aria-hidden="true">
          <ArrowDown size={17} />
        </span>
      </a>
    </section>
  )
}

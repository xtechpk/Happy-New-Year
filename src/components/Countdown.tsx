import confetti from 'canvas-confetti'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useCountdown } from '../hooks/useCountdown'

const units = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
] as const

export function Countdown() {
  const countdown = useCountdown()
  const reducedMotion = useReducedMotion()
  const hasCelebrated = useRef(false)

  useEffect(() => {
    if (!countdown.isComplete || hasCelebrated.current) return
    hasCelebrated.current = true
    if (reducedMotion) {
      confetti({ particleCount: 18, spread: 60, origin: { y: 0.65 } })
      return
    }
    let bursts = 0
    const interval = window.setInterval(() => {
      confetti({
        particleCount: 65,
        spread: 95,
        startVelocity: 48,
        origin: { x: 0.2 + Math.random() * 0.6, y: 0.66 },
      })
      bursts += 1
      if (bursts >= 20) window.clearInterval(interval)
    }, 250)
    return () => window.clearInterval(interval)
  }, [countdown.isComplete, reducedMotion])

  return (
    <section
      className="countdown-section section-wrap"
      id="countdown"
      aria-labelledby="countdown-title"
    >
      <motion.div
        className="section-heading"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="eyebrow">THE MAGIC IS ALMOST HERE</p>
        <h2 id="countdown-title">A new chapter awaits</h2>
        <p>Countdown to midnight, your local time</p>
      </motion.div>
      {countdown.isComplete ? (
        <motion.div
          className="celebration-banner"
          initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          role="status"
        >
          <span aria-hidden="true">🎉</span> Happy New Year 2027!{' '}
          <span aria-hidden="true">✨</span>
        </motion.div>
      ) : (
        <div className="countdown-grid" aria-label="Time remaining until New Year">
          {units.map(({ key, label }) => (
            <div className="countdown-unit glass-panel" key={key}>
              <motion.span
                className="countdown-number"
                key={countdown[key]}
                initial={reducedMotion ? false : { rotateX: -78, opacity: 0.45 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.32 }}
                aria-live="off"
              >
                {String(countdown[key]).padStart(2, '0')}
              </motion.span>
              <span className="countdown-label">{label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

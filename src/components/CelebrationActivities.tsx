import confetti from 'canvas-confetti'
import { Cake, PartyPopper } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const balloonColors = [
  'balloon-rose',
  'balloon-gold',
  'balloon-violet',
  'balloon-blue',
  'balloon-coral',
  'balloon-lilac',
]

interface BalloonProps {
  className: string
  id: string
}

function Balloon({ className, id }: BalloonProps) {
  const gradientId = `balloon-fill-${id}`

  return (
    <span aria-hidden="true" className={className}>
      <svg className="balloon-art" viewBox="0 0 84 108">
        <defs>
          <radialGradient id={gradientId} cx="28%" cy="22%" r="78%">
            <stop offset="0" stopColor="var(--balloon-highlight)" />
            <stop offset=".22" stopColor="var(--balloon-light)" />
            <stop offset="1" stopColor="var(--balloon-dark)" />
          </radialGradient>
        </defs>
        <path
          d="M42 4C20 4 7 20 7 42c0 25 21 47 35 54 14-7 35-29 35-54C77 20 64 4 42 4Z"
          fill={`url(#${gradientId})`}
          stroke="var(--balloon-dark)"
          strokeOpacity=".36"
          strokeWidth="1.5"
        />
        <path
          d="M19 30c2-9 8-15 17-17"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeOpacity=".66"
          strokeWidth="4"
        />
        <ellipse
          cx="57"
          cy="47"
          fill="white"
          opacity=".16"
          rx="6"
          ry="16"
          transform="rotate(18 57 47)"
        />
        <path d="m38 94 4 7 4-7Z" fill="var(--balloon-dark)" />
      </svg>
    </span>
  )
}

function CakeIllustration() {
  return (
    <svg className="cake-illustration" viewBox="0 0 360 245" aria-hidden="true">
      <defs>
        <linearGradient id="cake-plate" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#fffdf8" stopOpacity=".96" />
          <stop offset=".45" stopColor="#d8c6ce" />
          <stop offset="1" stopColor="#8d7a8e" />
        </linearGradient>
        <linearGradient id="cake-sponge" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#f4cfac" />
          <stop offset=".48" stopColor="#d99776" />
          <stop offset="1" stopColor="#a95761" />
        </linearGradient>
        <linearGradient id="cake-cream" x1="0" x2=".2" y1="0" y2="1">
          <stop stopColor="#fffdf6" />
          <stop offset=".55" stopColor="#ffe7e8" />
          <stop offset="1" stopColor="#e9b5c7" />
        </linearGradient>
        <linearGradient id="cake-berry" x1=".2" x2=".8" y1="0" y2="1">
          <stop stopColor="#ff8791" />
          <stop offset=".48" stopColor="#d93659" />
          <stop offset="1" stopColor="#841e46" />
        </linearGradient>
        <linearGradient id="cake-knife" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".48" stopColor="#b9c9d8" />
          <stop offset="1" stopColor="#66768c" />
        </linearGradient>
        <linearGradient id="cake-candle-wax" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#d68c9e" />
          <stop offset=".28" stopColor="#fff7df" />
          <stop offset=".72" stopColor="#fffdf3" />
          <stop offset="1" stopColor="#d28b9b" />
        </linearGradient>
        <linearGradient id="cake-flame-color" x1="0" x2=".8" y1="1" y2="0">
          <stop stopColor="#ff8d35" />
          <stop offset=".58" stopColor="#ffd65d" />
          <stop offset="1" stopColor="#fff7bd" />
        </linearGradient>
        <filter height="150%" id="cake-shadow" width="150%" x="-25%" y="-25%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <ellipse
        cx="180"
        cy="211"
        fill="#130d20"
        opacity=".24"
        rx="131"
        ry="17"
        filter="url(#cake-shadow)"
      />
      <ellipse cx="180" cy="203" fill="url(#cake-plate)" rx="132" ry="18" />
      <ellipse
        cx="180"
        cy="200"
        fill="none"
        opacity=".78"
        rx="118"
        ry="12"
        stroke="#fff9ee"
        strokeWidth="2"
      />

      <path
        d="M62 110c0-22 53-40 118-40s118 18 118 40v57c0 22-53 40-118 40S62 189 62 167Z"
        fill="url(#cake-sponge)"
        stroke="#8d5360"
        strokeOpacity=".44"
        strokeWidth="2"
      />
      <path
        d="M63 132c27 18 207 18 234 0M63 158c27 18 207 18 234 0"
        fill="none"
        opacity=".95"
        stroke="#fff0de"
        strokeWidth="9"
      />
      <path
        d="M63 136c29 17 205 17 234 0M63 162c29 17 205 17 234 0"
        fill="none"
        opacity=".5"
        stroke="#b65c70"
        strokeWidth="2"
      />

      <ellipse
        cx="180"
        cy="109"
        fill="url(#cake-cream)"
        rx="119"
        ry="39"
        stroke="#e9c2c8"
        strokeWidth="2"
      />
      <path
        d="M63 109c10 6 15 1 19 10 4 8 12 9 18 2 6-8 10-10 17-3 8 8 15 7 20-1 5-9 12-10 18-3 8 9 15 8 22-1 5-7 11-7 17 1 7 9 15 8 20-1 6-8 13-7 18 1 7 9 15 6 20-2 5-8 12-8 17 0 5 7 10 8 15 2v-5c0-21-53-39-119-39S63 87 63 108Z"
        fill="url(#cake-cream)"
      />

      <g className="cake-fruit">
        <g transform="translate(134 100) scale(.72)">
          <path
            d="M0 22c-4-5-16-16-15-27 1-9 12-13 15-3 3-10 14-6 15 3C16 6 4 17 0 22Z"
            fill="url(#cake-berry)"
            stroke="#8c2941"
            strokeWidth="1"
          />
          <path
            d="M0-8c-5-7-10-7-15-5 1-5 5-8 10-8-1-4 2-8 5-10 3 4 3 7 1 11 5-3 11-1 14 2-5 0-9 3-11 9Z"
            fill="#52854d"
            stroke="#38613b"
            strokeWidth="1"
          />
          <g fill="#ffe8b6">
            <ellipse cx="-8" cy="-4" rx="1" ry="1.8" />
            <ellipse cx="0" cy="-5" rx="1" ry="1.8" />
            <ellipse cx="8" cy="-3" rx="1" ry="1.8" />
            <ellipse cx="-10" cy="4" rx="1" ry="1.8" />
            <ellipse cx="-2" cy="5" rx="1" ry="1.8" />
            <ellipse cx="7" cy="5" rx="1" ry="1.8" />
            <ellipse cx="0" cy="14" rx="1" ry="1.8" />
          </g>
        </g>
        <g transform="translate(164 88) scale(.82)">
          <path
            d="M0 22c-4-5-16-16-15-27 1-9 12-13 15-3 3-10 14-6 15 3C16 6 4 17 0 22Z"
            fill="url(#cake-berry)"
            stroke="#8c2941"
            strokeWidth="1"
          />
          <path
            d="M0-8c-5-7-10-7-15-5 1-5 5-8 10-8-1-4 2-8 5-10 3 4 3 7 1 11 5-3 11-1 14 2-5 0-9 3-11 9Z"
            fill="#52854d"
            stroke="#38613b"
            strokeWidth="1"
          />
          <g fill="#ffe8b6">
            <ellipse cx="-8" cy="-4" rx="1" ry="1.8" />
            <ellipse cx="0" cy="-5" rx="1" ry="1.8" />
            <ellipse cx="8" cy="-3" rx="1" ry="1.8" />
            <ellipse cx="-10" cy="4" rx="1" ry="1.8" />
            <ellipse cx="-2" cy="5" rx="1" ry="1.8" />
            <ellipse cx="7" cy="5" rx="1" ry="1.8" />
            <ellipse cx="0" cy="14" rx="1" ry="1.8" />
          </g>
        </g>
        <g transform="translate(225 100) scale(.72)">
          <path
            d="M0 22c-4-5-16-16-15-27 1-9 12-13 15-3 3-10 14-6 15 3C16 6 4 17 0 22Z"
            fill="url(#cake-berry)"
            stroke="#8c2941"
            strokeWidth="1"
          />
          <path
            d="M0-8c-5-7-10-7-15-5 1-5 5-8 10-8-1-4 2-8 5-10 3 4 3 7 1 11 5-3 11-1 14 2-5 0-9 3-11 9Z"
            fill="#52854d"
            stroke="#38613b"
            strokeWidth="1"
          />
          <g fill="#ffe8b6">
            <ellipse cx="-8" cy="-4" rx="1" ry="1.8" />
            <ellipse cx="0" cy="-5" rx="1" ry="1.8" />
            <ellipse cx="8" cy="-3" rx="1" ry="1.8" />
            <ellipse cx="-10" cy="4" rx="1" ry="1.8" />
            <ellipse cx="-2" cy="5" rx="1" ry="1.8" />
            <ellipse cx="7" cy="5" rx="1" ry="1.8" />
            <ellipse cx="0" cy="14" rx="1" ry="1.8" />
          </g>
        </g>
        <g fill="url(#cake-cream)" stroke="#e8bdcb" strokeWidth="1">
          <circle cx="103" cy="104" r="8" />
          <circle cx="252" cy="104" r="8" />
        </g>
      </g>

      <path className="cake-gap" d="M180 109 240 78c27 5 48 17 57 31l-117 66Z" />
      <g className="cake-slice">
        <path d="m180 109 60-31c27 5 48 17 57 31l-117 66Z" fill="url(#cake-cream)" />
        <path d="m180 175 117-66v58c-30 20-82 35-117 40Z" fill="url(#cake-sponge)" />
        <path
          d="M194 136c20-12 42-24 64-37M194 171c20-12 42-24 64-37"
          fill="none"
          stroke="#fff0de"
          strokeWidth="8"
        />
        <path
          d="M194 140c20-12 42-24 64-37M194 175c20-12 42-24 64-37"
          fill="none"
          opacity=".48"
          stroke="#b65c70"
          strokeWidth="2"
        />
        <circle cx="232" cy="93" r="7" fill="url(#cake-berry)" />
        <path d="m229 87-3-6 6 4 3-5 1 7" fill="#5a9a59" />
      </g>

      <g className="cake-candle">
        <rect fill="url(#cake-candle-wax)" height="52" rx="5" width="12" x="174" y="55" />
        <path d="M174 67h12m-12 12h12m-12 12h12m-12 12h12" stroke="#d56d83" strokeWidth="3" />
        <path d="M180 55v-6" stroke="#40313a" strokeLinecap="round" strokeWidth="1.5" />
      </g>
      <path
        className="cake-flame"
        d="M180 52c-10-8-7-17 1-28 0 8 11 13 6 23-1 3-4 5-7 5Z"
        fill="url(#cake-flame-color)"
      />
      <path
        className="cake-flame-core"
        d="M181 49c-4-4-2-9 1-15 4 6 5 10-1 15Z"
        fill="#fff6c4"
      />

      <g className="cake-knife">
        <path
          d="m254 24-58 126 15 7 48-130Z"
          fill="url(#cake-knife)"
          stroke="#60728b"
          strokeWidth="2"
        />
        <path
          d="m254 24 11-14c3-4 9-2 9 3l-8 17Z"
          fill="#795340"
          stroke="#49352c"
          strokeWidth="2"
        />
        <path d="m247 38 14 6" stroke="#fff" strokeOpacity=".8" strokeWidth="2" />
      </g>
    </svg>
  )
}

export function CelebrationActivities() {
  const reducedMotion = useReducedMotion()
  const [balloonRun, setBalloonRun] = useState(0)
  const [cakeCut, setCakeCut] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    },
    [],
  )

  const releaseBalloons = () => {
    const nextRun = balloonRun + 1
    setBalloonRun(nextRun)
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => {
      setBalloonRun((current) => (current === nextRun ? 0 : current))
      timeoutRef.current = null
    }, 7_000)
    confetti({
      particleCount: reducedMotion ? 8 : 32,
      spread: reducedMotion ? 35 : 62,
      startVelocity: reducedMotion ? 16 : 27,
      origin: { x: 0.25, y: 0.72 },
    })
  }

  const cutCake = () => {
    if (cakeCut) return
    setCakeCut(true)
    confetti({
      particleCount: reducedMotion ? 10 : 42,
      spread: reducedMotion ? 40 : 70,
      startVelocity: reducedMotion ? 18 : 32,
      origin: { x: 0.75, y: 0.72 },
    })
  }

  return (
    <section className="celebration-section section-wrap" aria-labelledby="celebration-title">
      <motion.div
        className="section-heading"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="eyebrow">LET THE CELEBRATION BEGIN</p>
        <h2 id="celebration-title">Jashn ko yaadgar banayein</h2>
        <p>Asli balloons udayein, phir mil kar cake kaatein.</p>
      </motion.div>

      <div className="celebration-grid">
        <article className="celebration-card balloon-celebration glass-panel">
          <div
            className={`balloon-stage ${balloonRun > 0 ? 'is-releasing' : ''}`}
            aria-hidden="true"
          >
            {balloonRun > 0 &&
              balloonColors.map((color, index) => (
                <Balloon
                  className={`balloon ${color}`}
                  id={`${balloonRun}-${index}`}
                  key={`${balloonRun}-${color}`}
                />
              ))}
            {balloonRun === 0 && (
              <div className="balloon-preview">
                <Balloon
                  className="preview-balloon preview-balloon-left balloon-gold"
                  id="preview-left"
                />
                <Balloon
                  className="preview-balloon preview-balloon-center balloon-rose"
                  id="preview-center"
                />
                <Balloon
                  className="preview-balloon preview-balloon-right balloon-violet"
                  id="preview-right"
                />
              </div>
            )}
          </div>
          <h3>Balloons udayein</h3>
          <p>Apni khushiyan aasman tak bhejein.</p>
          <button className="button button-secondary" onClick={releaseBalloons} type="button">
            <PartyPopper size={18} aria-hidden="true" /> Balloons chhodein
          </button>
        </article>

        <article className="celebration-card cake-celebration glass-panel">
          <div className={`cake-scene ${cakeCut ? 'is-cut' : ''}`} aria-hidden="true">
            <CakeIllustration />
          </div>
          <h3>{cakeCut ? 'Yay, cake cut gaya!' : 'Cake ka waqt!'}</h3>
          <p>
            {cakeCut
              ? 'Naye saal ki mithaas sab ke saath baantein.'
              : 'Naye saal ka pehla slice aap ke naam.'}
          </p>
          <button
            className="button button-primary"
            disabled={cakeCut}
            onClick={cutCake}
            type="button"
          >
            <Cake size={18} aria-hidden="true" />
            {cakeCut ? 'Cake cut ho gaya' : 'Cake kaatein'}
          </button>
          {cakeCut && (
            <span className="sr-only" role="status">
              Cake cut ho gaya, Happy New Year!
            </span>
          )}
        </article>
      </div>
    </section>
  )
}

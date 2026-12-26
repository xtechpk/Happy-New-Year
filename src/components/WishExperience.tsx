import confetti from 'canvas-confetti'
import { toPng } from 'html-to-image'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Download, RefreshCw, Share2, Sparkles } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { getMessage, formatWish } from '../utils/messages'
import type { Language, Relation, ThemeName, Tone, WishDetails } from '../types'

interface WishExperienceProps {
  onToast: (message: string) => void
}

const relations: Relation[] = [
  'Friend',
  'Family',
  'Partner',
  'Boss/Colleague',
  'Teacher',
  'Custom',
]
const languages: Language[] = ['English', 'Roman Urdu', 'Mix']
const tones: Tone[] = ['Formal', 'Friendly', 'Funny', 'Emotional', 'Shayari-style']
const designs: ThemeName[] = ['fireworks', 'snowflakes', 'aurora', 'glitter']
const designLabels: Record<ThemeName, string> = {
  fireworks: 'Golden fireworks',
  snowflakes: 'Winter sparkle',
  aurora: 'Aurora glow',
  glitter: 'Golden glitter',
}

const emptyDetails: WishDetails = {
  name: '',
  relation: 'Friend',
  language: 'Roman Urdu',
  tone: 'Friendly',
  note: '',
}

export function WishExperience({ onToast }: WishExperienceProps) {
  const [details, setDetails] = useState<WishDetails>(emptyDetails)
  const [generated, setGenerated] = useState(false)
  const [message, setMessage] = useState('')
  const [recentMessages, setRecentMessages] = useState<string[]>([])
  const [designIndex, setDesignIndex] = useState(0)
  const [shareOptionsOpen, setShareOptionsOpen] = useState(false)
  const reducedMotion = useReducedMotion()
  const currentDesign = designs[designIndex] ?? 'fireworks'
  const shareText = `${message}\n\n${window.location.href}`

  const generateMessage = () => {
    const nextMessage = getMessage(details.language, recentMessages)
    setMessage(nextMessage)
    setRecentMessages((previous) => [nextMessage, ...previous].slice(0, 5))
    setGenerated(true)
    setShareOptionsOpen(false)
    confetti({
      particleCount: reducedMotion ? 18 : 75,
      spread: reducedMotion ? 45 : 76,
      startVelocity: reducedMotion ? 22 : 38,
      origin: { y: 0.62 },
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!details.name.trim()) {
      onToast('Naam likhna zaroori hai — apna naam enter karein.')
      return
    }
    setDetails((previous) => ({ ...previous, name: previous.name.trim() }))
    setDesignIndex((index) => (index + 1) % designs.length)
    generateMessage()
  }

  const handleRegenerate = () => {
    if (!details.name.trim()) return
    generateMessage()
  }

  const handleDownload = async () => {
    const card = document.getElementById('greeting-card')
    if (!card) {
      onToast('Card abhi tayyar nahi. Dobara koshish karein.')
      return
    }
    try {
      const dataUrl = await toPng(card, { pixelRatio: 2, cacheBust: true })
      const link = document.createElement('a')
      const safeName = details.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
      link.download = `happy-new-year-${safeName || 'wish'}.png`
      link.href = dataUrl
      link.click()
      onToast('Aap ka greeting card download ho gaya!')
    } catch (error) {
      console.error('Could not download greeting card:', error)
      onToast('Download nahi ho saka. Browser settings check karke phir koshish karein.')
    }
  }

  const handleShare = async () => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Happy New Year 2027',
          text: message,
          url: window.location.href,
        })
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return
        console.error('Native share failed:', error)
        setShareOptionsOpen(true)
        onToast('Share sheet open nahi hui — neeche diye gaye options use karein.')
      }
      return
    }
    setShareOptionsOpen((open) => !open)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      onToast('Wish aur link copy ho gaye!')
      setShareOptionsOpen(false)
    } catch (error) {
      console.error('Clipboard access failed:', error)
      onToast('Copy nahi ho saka. Browser clipboard permission check karein.')
    }
  }

  const updateDetail = <Key extends keyof WishDetails>(key: Key, value: WishDetails[Key]) => {
    setDetails((previous) => ({ ...previous, [key]: value }))
  }

  return (
    <section className="wish-section section-wrap" id="wishes" aria-labelledby="wish-title">
      <motion.div
        className="section-heading"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="eyebrow">MAKE IT PERSONAL</p>
        <h2 id="wish-title">A little wish, a lot of love</h2>
        <p>Create a one-of-a-kind greeting to brighten someone&apos;s new year.</p>
      </motion.div>

      <div className="wish-layout">
        <form className="wish-form glass-panel" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>
              Name{' '}
              <span className="required-mark" aria-hidden="true">
                *
              </span>
            </span>
            <input
              autoComplete="name"
              maxLength={30}
              name="name"
              onChange={(event) => updateDetail('name', event.target.value)}
              placeholder="Unka naam likhein"
              required
              value={details.name}
            />
            <small>{details.name.length}/30 · Naam zaroori hai</small>
          </label>

          <label className="form-field">
            <span>Yeh wish kis ke liye hai?</span>
            <select
              name="relation"
              onChange={(event) => updateDetail('relation', event.target.value as Relation)}
              value={details.relation}
            >
              {relations.map((relation) => (
                <option key={relation}>{relation}</option>
              ))}
            </select>
          </label>

          <fieldset className="form-field form-fieldset">
            <legend>Wish ki zubaan</legend>
            <div className="segmented-control">
              {languages.map((language) => (
                <button
                  aria-pressed={details.language === language}
                  className={details.language === language ? 'segment is-selected' : 'segment'}
                  key={language}
                  onClick={() => updateDetail('language', language)}
                  type="button"
                >
                  {language}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="form-field">
            <span>Tone</span>
            <select
              name="tone"
              onChange={(event) => updateDetail('tone', event.target.value as Tone)}
              value={details.tone}
            >
              {tones.map((tone) => (
                <option key={tone}>{tone}</option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>
              Apna chhota sa paighaam <span className="optional-text">(optional)</span>
            </span>
            <textarea
              maxLength={120}
              name="note"
              onChange={(event) => updateDetail('note', event.target.value)}
              placeholder="Koi khaas baat likhein..."
              rows={3}
              value={details.note}
            />
            <small>{details.note.length}/120</small>
          </label>
          <button
            className="button button-primary form-submit"
            disabled={!details.name.trim()}
            type="submit"
          >
            <Sparkles size={18} aria-hidden="true" /> Card Banayein
          </button>
        </form>

        <div className="card-preview-area" aria-live="polite">
          {!generated ? (
            <div className="empty-card glass-panel">
              <span className="empty-card-icon" aria-hidden="true">
                ✦
              </span>
              <h3>Aap ka card yahan nazar aayega</h3>
              <p>Naam likhein aur apni khaas wish banayein.</p>
            </div>
          ) : (
            <>
              <motion.article
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                className={`greeting-card card-theme-${currentDesign}`}
                id="greeting-card"
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                key={`${currentDesign}-${message}`}
                onPointerMove={(event) => {
                  if (reducedMotion) return
                  const bounds = event.currentTarget.getBoundingClientRect()
                  const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10
                  const rotateX = (0.5 - (event.clientY - bounds.top) / bounds.height) * 9
                  event.currentTarget.style.setProperty('--tilt-x', `${rotateX}deg`)
                  event.currentTarget.style.setProperty('--tilt-y', `${rotateY}deg`)
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.setProperty('--tilt-x', '0deg')
                  event.currentTarget.style.setProperty('--tilt-y', '0deg')
                }}
                role="article"
                aria-label={`New Year greeting card for ${details.name}`}
              >
                <div className="card-frame" aria-hidden="true" />
                <div className="card-branding" aria-hidden="true">
                  <img alt="" height="34" src="/happy-new-year-logo-enterprise.svg" width="34" />
                  <span>
                    HAPPY NEW YEAR
                    <small>PERSONAL GREETING</small>
                  </span>
                </div>
                <div className="card-decoration" aria-hidden="true">
                  ✧ ✦ ✧
                </div>
                <p className="card-overline">A WISH ESPECIALLY FOR</p>
                <h3>Happy New Year</h3>
                <p className="card-recipient">{details.name}</p>
                <p className="card-year">2027</p>
                <div className="card-divider">
                  <span>✦</span>
                </div>
                <p className="card-message">{formatWish(details, message)}</p>
                <div className="card-signoff">
                  Here&apos;s to a beautiful new chapter <span aria-hidden="true">✦</span>
                </div>
                <div className="card-decoration card-decoration-bottom" aria-hidden="true">
                  ✧ ✦ ✧
                </div>
              </motion.article>

              <div className="card-toolbar">
                <button
                  className="button button-quiet"
                  onClick={() => setDesignIndex((index) => (index + 1) % designs.length)}
                  type="button"
                >
                  <Sparkles size={17} aria-hidden="true" /> Next Design
                </button>
                <span className="design-label">{designLabels[currentDesign]}</span>
              </div>
              <div className="card-actions">
                <button className="button button-primary" onClick={handleShare} type="button">
                  <Share2 size={17} aria-hidden="true" /> Share
                </button>
                <button
                  className="button button-secondary"
                  onClick={handleDownload}
                  type="button"
                >
                  <Download size={17} aria-hidden="true" /> Download
                </button>
                <button
                  className="button button-quiet"
                  onClick={handleRegenerate}
                  type="button"
                >
                  <RefreshCw size={17} aria-hidden="true" /> Dobara
                </button>
              </div>
              {shareOptionsOpen && (
                <div className="share-options glass-panel" aria-label="Share options">
                  <a
                    className="share-option"
                    href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    WhatsApp
                  </a>
                  <a
                    className="share-option"
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(message)}`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Facebook
                  </a>
                  <a
                    className="share-option"
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(window.location.href)}`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    X
                  </a>
                  <button className="share-option" onClick={handleCopy} type="button">
                    <Copy size={16} aria-hidden="true" /> Copy link
                  </button>
                  <button
                    aria-label="Close share options"
                    className="share-close"
                    onClick={() => setShareOptionsOpen(false)}
                    type="button"
                  >
                    <Check size={17} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

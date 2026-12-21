import { motion, useReducedMotion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type { Resolution } from '../types'
import { readStorage, writeStorage } from '../utils/storage'

interface ResolutionWallProps {
  onToast: (message: string) => void
}

const storageKey = 'nye-2027-resolutions'

function isResolutionList(value: unknown): value is Resolution[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item): item is Resolution =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        typeof item.id === 'string' &&
        'text' in item &&
        typeof item.text === 'string',
    )
  )
}

export function ResolutionWall({ onToast }: ResolutionWallProps) {
  const reducedMotion = useReducedMotion()
  const [resolutions, setResolutions] = useState<Resolution[]>(() => {
    const stored = readStorage<unknown>(storageKey, [])
    return isResolutionList(stored) ? stored.slice(0, 10) : []
  })
  const [draft, setDraft] = useState('')

  const save = (next: Resolution[]) => {
    setResolutions(next)
    if (!writeStorage(storageKey, next)) {
      onToast('Is browser mein save nahi ho saka. Storage settings check karein.')
    }
  }

  const addResolution = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) {
      onToast('Pehle apna resolution likhein.')
      return
    }
    if (resolutions.length >= 10) {
      onToast('Resolution Wall par zyada se zyada 10 notes ho sakte hain.')
      return
    }
    const next = [{ id: `${Date.now()}-${Math.random()}`, text }, ...resolutions]
    save(next)
    setDraft('')
  }

  const removeResolution = (id: string) => {
    save(resolutions.filter((resolution) => resolution.id !== id))
  }

  return (
    <section
      className="resolution-section section-wrap"
      id="resolutions"
      aria-labelledby="resolution-title"
    >
      <div className="section-heading">
        <p className="eyebrow">A PROMISE TO YOURSELF</p>
        <h2 id="resolution-title">Your 2027 Resolution Wall</h2>
        <p>Chhote qadam, bade khwab. Apne irade yahan sambhal kar rakhein.</p>
      </div>
      <form className="resolution-form" onSubmit={addResolution}>
        <label className="sr-only" htmlFor="resolution-input">
          Write your New Year resolution
        </label>
        <input
          id="resolution-input"
          maxLength={100}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Is saal main..."
          value={draft}
        />
        <button className="button button-primary" disabled={!draft.trim()} type="submit">
          <Plus size={19} aria-hidden="true" /> Add note
        </button>
      </form>
      {resolutions.length === 0 ? (
        <p className="resolution-empty">Abhi koi resolution nahi.</p>
      ) : (
        <div className="resolution-wall" aria-live="polite">
          {resolutions.map((resolution, index) => (
            <motion.article
              animate={
                reducedMotion
                  ? { opacity: 1, scale: 1, rotate: 0 }
                  : { opacity: 1, scale: 1, rotate: index % 2 === 0 ? -1.5 : 1.5 }
              }
              className={`sticky-note sticky-note-${index % 4}`}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.84 }}
              key={resolution.id}
              layout={!reducedMotion}
            >
              <button
                aria-label={`Remove resolution: ${resolution.text}`}
                className="note-remove"
                onClick={() => removeResolution(resolution.id)}
                type="button"
              >
                <X size={16} aria-hidden="true" />
              </button>
              <span className="note-pin" aria-hidden="true">
                ✦
              </span>
              <p>{resolution.text}</p>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  )
}

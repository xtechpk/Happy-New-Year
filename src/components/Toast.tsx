import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

interface ToastProps {
  message: string
}

export function Toast({ message }: ToastProps) {
  const reducedMotion = useReducedMotion()
  return (
    <div className="toast-region" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {message && (
          <motion.div
            className="toast"
            role="status"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

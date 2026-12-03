import { motion } from 'framer-motion'

const EASE = [0.2, 0.8, 0.2, 1]

// Shared enter/exit motion for every full-screen section.
export default function Section({ id, label, className = '', children }) {
  return (
    <motion.section
      id={id}
      aria-label={label}
      className={`section ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.7, ease: EASE, delay: 0.15 } }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: EASE } }}
    >
      {children}
    </motion.section>
  )
}

export const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay } },
})

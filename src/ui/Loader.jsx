import { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'
import { AnimatePresence, motion } from 'framer-motion'
import './Loader.css'

// Shows real download progress and closes as soon as the model is ready.
export default function Loader() {
  const { active, progress, errors } = useProgress()
  const [done, setDone] = useState(false)
  const ready = !active && progress === 100

  useEffect(() => {
    if (!ready) return
    const timer = setTimeout(() => setDone(true), 350)
    return () => clearTimeout(timer)
  }, [ready])

  const value = Math.round(progress)

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <p className="loader__mark">VENTURO</p>
          <div className="loader__meter">
            <div
              className="loader__track"
              role="progressbar"
              aria-label="Loading the atelier"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={value}
            >
              <div className="loader__fill" style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
            <div className="loader__row">
              <span>{errors.length ? 'Could not load the model. Refresh to try again.' : 'Preparing the atelier'}</span>
              <span className="loader__value">{value}%</span>
            </div>
          </div>
          <p className="loader__foot">Collection 01 · AERO 武士</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { motion } from 'framer-motion'
import Section, { rise } from './Section'
import { ArrowIcon } from './icons'
import './Landing.css'

export default function Landing({ onEnter }) {
  return (
    <Section id="landing" label="Venturo, collection 01" className="landing">
      <motion.div className="landing__title" {...rise(0.2)}>
        <p className="eyebrow">Collection 01</p>
        <h1 className="landing__name">AERO</h1>
        <p className="landing__jp" lang="ja">武士</p>
        <p className="landing__lede">
          Technical outerwear, cut in Blender and rendered live in your browser. Dress the look, piece by piece.
        </p>
      </motion.div>

      <motion.div className="landing__end" {...rise(0.45)}>
        <button type="button" className="btn btn--solid" onClick={onEnter}>
          Style the look
          <ArrowIcon />
        </button>
        <p className="landing__scroll" aria-hidden="true">
          <span>Scroll</span>
          <span className="landing__rule" />
          <span className="landing__count">01</span>
          <span>/ 04</span>
        </p>
      </motion.div>

      <p className="landing__hint" aria-hidden="true">
        Drag to rotate · 360°
      </p>
    </Section>
  )
}

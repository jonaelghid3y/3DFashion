import { motion } from 'framer-motion'
import Section, { rise } from './Section'
import { ArrowIcon } from './icons'
import './Editorial.css'

export default function Collection({ onEnter }) {
  return (
    <Section id="collection" label="The collection" className="editorial">
      <motion.div className="editorial__body" {...rise(0.2)}>
        <p className="eyebrow">02 · The collection</p>
        <h2 className="editorial__title">Collection</h2>
        <p className="editorial__text">
          At Venturo Fashion, we are sculpting the nexus between timeless elegance and groundbreaking 3D innovation. Our
          collections, with their clean, realistic designs, are envisioned in vivid 3D landscapes before becoming
          tangible pieces.
        </p>
        <p className="editorial__text">
          As technology and tradition intertwine, Venturo stands at the forefront of style and digital artistry. Venture
          into the world of Venturo, where fashion is reimagined for tomorrow.
        </p>
        <button type="button" className="btn btn--outline editorial__cta" onClick={onEnter}>
          Style the look
          <ArrowIcon />
        </button>
      </motion.div>
    </Section>
  )
}

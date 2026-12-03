import { motion } from 'framer-motion'
import { GENDERS, SLOTS, WARDROBE, getItem } from '../data/wardrobe'
import { useLook } from '../state/LookContext'
import Section from './Section'
import { saveLook } from './saveLook'
import './Atelier.css'

const VIEWS = [
  { id: 'front', label: 'Front' },
  { id: 'side', label: 'Side' },
  { id: 'back', label: 'Back' },
  { id: '360', label: '360°' },
]

export default function Atelier() {
  const { gender, setGender, look, select, focus, setFocus, activeSlot, openSlot, angle, setAngle, reset, captureRef } =
    useLook()

  const line = WARDROBE[gender]
  const slotLabel = SLOTS.find((s) => s.id === activeSlot).label
  const options = line.slots[activeSlot]
  const worn = getItem(gender, activeSlot, look[activeSlot])

  const onSave = () => {
    const capture = captureRef.current
    if (!capture) return
    saveLook(capture(), SLOTS.map((s) => getItem(gender, s.id, look[s.id]).name))
  }

  return (
    <Section id="atelier" label="Atelier, customise the look" className="atelier">
      <div className="atelier__views" role="group" aria-label="Camera">
        <button
          type="button"
          className="chip"
          aria-pressed={focus === 'full'}
          onClick={() => setFocus('full')}
        >
          Full look
        </button>
        <span className="atelier__views-rule" aria-hidden="true" />
        {VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            className="chip"
            aria-pressed={angle === view.id}
            onClick={() => setAngle(view.id)}
          >
            {view.label}
          </button>
        ))}
      </div>

      <p className="atelier__caption" aria-live="polite">
        <span className="eyebrow">{focus === 'full' ? 'Full look' : slotLabel}</span>
        <span>{focus === 'full' ? line.label : worn.name}</span>
      </p>

      <motion.aside
        className="atelier__panel"
        aria-label="Customise the look"
        data-scroll-lock
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 } }}
      >
        <header className="atelier__head">
          <p className="eyebrow">Collection 01 · AERO</p>
          <h2 className="atelier__title">Atelier</h2>
        </header>

        <div className="segmented" role="group" aria-label="Line">
          {GENDERS.map((g) => (
            <button key={g} type="button" aria-pressed={gender === g} onClick={() => setGender(g)}>
              <span className="segmented__long">{WARDROBE[g].label}</span>
              <span className="segmented__short">{WARDROBE[g].short}</span>
            </button>
          ))}
        </div>

        <nav className="atelier__slots" aria-label="Categories">
          {SLOTS.map((slot, i) => (
            <button
              key={slot.id}
              type="button"
              className="atelier__slot"
              aria-current={activeSlot === slot.id ? 'true' : undefined}
              onClick={() => openSlot(slot.id)}
            >
              <span className="atelier__slot-name">
                <span className="atelier__slot-num">0{i + 1}</span>
                {slot.label}
              </span>
              <span className="atelier__slot-value">{getItem(gender, slot.id, look[slot.id]).name}</span>
            </button>
          ))}
        </nav>

        <div className="atelier__options">
          <p className="eyebrow">{slotLabel} · choose one</p>
          <div className="atelier__grid">
            {options.map((item) => (
              <button
                key={item.id}
                type="button"
                className="option"
                aria-pressed={look[activeSlot] === item.id}
                onClick={() => select(activeSlot, item.id)}
              >
                <span className="option__swatch" style={{ background: item.swatch }} />
                <span className="option__name">{item.name}</span>
                <span className="option__material">{item.material}</span>
              </button>
            ))}
          </div>
          {options.some((item) => item.note) && (
            <p className="atelier__note">{options.find((item) => item.note).note}</p>
          )}
        </div>

        <div className="atelier__actions">
          <button type="button" className="btn btn--outline" onClick={reset}>
            Reset
          </button>
          <button type="button" className="btn btn--solid" onClick={onSave}>
            Save look as image
          </button>
        </div>
      </motion.aside>
    </Section>
  )
}

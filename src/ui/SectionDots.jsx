import { SECTIONS } from '../app/sections'
import './SectionDots.css'

export default function SectionDots({ section, onNavigate }) {
  return (
    <nav className="dots" aria-label="Sections">
      {SECTIONS.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className="dots__dot"
          aria-label={s.label}
          aria-current={section === i ? 'true' : undefined}
          onClick={() => onNavigate(i)}
        />
      ))}
    </nav>
  )
}

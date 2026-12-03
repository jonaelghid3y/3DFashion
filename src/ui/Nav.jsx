import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SECTIONS, sectionIndex } from '../app/sections'
import './Nav.css'

const LINKS = SECTIONS.filter((s) => s.id !== 'landing')

export default function Nav({ section, onNavigate }) {
  const [open, setOpen] = useState(false)
  const current = SECTIONS[section].id

  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id) => {
    onNavigate(sectionIndex(id))
    setOpen(false)
  }

  return (
    <header className="nav">
      <button type="button" className="nav__mark" onClick={() => go('landing')} aria-label="Venturo, back to start">
        VENTURO
      </button>

      <nav aria-label="Main" className="nav__links">
        {LINKS.map((link) => (
          <button
            key={link.id}
            type="button"
            className="nav__link"
            aria-current={current === link.id ? 'page' : undefined}
            onClick={() => go(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="nav__end">
        <span className="nav__season">SS / 27</span>
        {current !== 'atelier' && (
          <button type="button" className="btn btn--outline nav__cta" onClick={() => go('atelier')}>
            Enter atelier
          </button>
        )}
        <button
          type="button"
          className="nav__menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Menu"
            className="nav__sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {SECTIONS.map((link, i) => (
              <motion.button
                key={link.id}
                type="button"
                className="nav__sheet-link"
                aria-current={current === link.id ? 'page' : undefined}
                onClick={() => go(link.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
              >
                <span className="nav__sheet-num">0{i + 1}</span>
                {link.label}
              </motion.button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

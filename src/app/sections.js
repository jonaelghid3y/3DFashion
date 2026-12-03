export const SECTIONS = [
  { id: 'landing', label: 'Home' },
  { id: 'atelier', label: 'Atelier' },
  { id: 'collection', label: 'Collection' },
  { id: 'about', label: 'About' },
]

export const sectionIndex = (id) => SECTIONS.findIndex((s) => s.id === id)

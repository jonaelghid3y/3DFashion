// Every garment in the model, in one place.
// `meshes` are node names inside public/models/venturo.glb.
// Add a garment by exporting its mesh in Blender and adding one entry here.

export const SLOTS = [
  { id: 'head', label: 'Headwear' },
  { id: 'outer', label: 'Outerwear' },
  { id: 'trousers', label: 'Trousers' },
  { id: 'shoes', label: 'Footwear' },
]

export const WARDROBE = {
  women: {
    label: 'Womenswear',
    short: 'Women',
    base: ['TjejKropp', 'T-Necklace1', 'T-Piercing'],
    slots: {
      head: [
        { id: 'bare', name: 'Bare', material: 'Natural hair', swatch: '#2a2421', meshes: ['T-Hair1'] },
        { id: 'scarf', name: 'Silk headscarf', material: 'Printed silk', swatch: 'linear-gradient(135deg, #6b4a5c, #2e2430)', meshes: ['T-Headscarf2'] },
      ],
      outer: [
        { id: 'compression', name: 'Compression top', material: 'Nylon, black', swatch: '#141416', meshes: ['Tröja1'] },
        { id: 'puffer', name: 'Puffer jacket', material: 'Polyester, red', swatch: '#8e1c22', meshes: ['T-PufferJacket2'] },
      ],
      trousers: [
        { id: 'cargo', name: 'Cargo trousers', material: 'Cotton, khaki', swatch: '#7c7458', meshes: ['T-Cargos1'] },
        { id: 'overalls', name: 'Denim overalls', material: 'Washed denim', swatch: '#3d5068', meshes: ['T-Overalls2'] },
      ],
      shoes: [
        { id: 'airmax', name: 'Air Max', material: 'Mesh and leather', swatch: '#d9d6d0', meshes: ['T-Air_Max2'] },
        { id: 'dunk', name: 'Dunk', material: 'Leather', swatch: '#4b4d52', meshes: ['T-Dunks1'] },
      ],
    },
  },
  men: {
    label: 'Menswear',
    short: 'Men',
    base: ['KilleKropp'],
    slots: {
      head: [
        { id: 'bare', name: 'Bare', material: 'Natural hair', swatch: '#211d1b', meshes: [] },
        {
          id: 'beanie',
          name: 'Ribbed beanie',
          material: 'Wool, ribbed',
          swatch: '#3a3836',
          meshes: ['K-Beanie2'],
          // The hoodie is modelled with the hood up, so the beanie only works with the knit.
          requires: { slot: 'outer', ids: ['knit'] },
          note: 'Worn with the knit. The hoodie is modelled with the hood up.',
        },
      ],
      outer: [
        { id: 'hoodie', name: 'Hoodie', material: 'Cotton, dark grey', swatch: '#2d2e31', meshes: ['K-Hoody1'] },
        { id: 'knit', name: 'Knit and tactical vest', material: 'Wool, nylon ripstop', swatch: 'linear-gradient(135deg, #5b5146, #1c1c1e)', meshes: ['K-Sweater2', 'K-TacticalVest2'] },
      ],
      trousers: [
        { id: 'leather', name: 'Leather trousers', material: 'Leather, black', swatch: '#151414', meshes: ['K-Byxor1'] },
        { id: 'cargo', name: 'Cargo trousers', material: 'Cotton, khaki', swatch: '#7c7458', meshes: ['K-Cargos2'] },
      ],
      shoes: [
        { id: 'docs', name: 'Docs', material: 'Polished leather', swatch: '#1a1716', meshes: ['K-Skor1'] },
        { id: 'hiking', name: 'Hiking boots', material: 'Suede and rubber', swatch: '#6a4f39', meshes: ['K-HikingBoots2'] },
      ],
    },
  },
}

export const GENDERS = Object.keys(WARDROBE)

// Meshes in the file that are never shown.
const ALWAYS_HIDDEN = ['T-Glasögon', 'K-Sunglasses1']

// Every node whose visibility the wardrobe controls.
export const MANAGED_NODES = [
  ...new Set([
    ...ALWAYS_HIDDEN,
    ...GENDERS.flatMap((g) => [
      ...WARDROBE[g].base,
      ...Object.values(WARDROBE[g].slots).flatMap((items) => items.flatMap((item) => item.meshes)),
    ]),
  ]),
]

export function getItem(gender, slot, id) {
  const items = WARDROBE[gender].slots[slot]
  return items.find((item) => item.id === id) ?? items[0]
}

export function defaultLook(gender) {
  return Object.fromEntries(SLOTS.map(({ id }) => [id, WARDROBE[gender].slots[id][0].id]))
}

export function defaultLooks() {
  return Object.fromEntries(GENDERS.map((g) => [g, defaultLook(g)]))
}

// Applies a selection and fixes up any garment that no longer fits with it.
export function selectItem(gender, look, slot, id) {
  const next = { ...look, [slot]: id }
  const chosen = getItem(gender, slot, id)

  // The chosen item needs a specific item in another slot: switch that slot.
  if (chosen.requires && !chosen.requires.ids.includes(next[chosen.requires.slot])) {
    next[chosen.requires.slot] = chosen.requires.ids[0]
  }

  // Another worn item needed what was just replaced: fall back to its first compatible option.
  for (const { id: otherSlot } of SLOTS) {
    if (otherSlot === slot) continue
    const worn = getItem(gender, otherSlot, next[otherSlot])
    if (worn.requires && worn.requires.slot === slot && !worn.requires.ids.includes(id)) {
      const fallback = WARDROBE[gender].slots[otherSlot].find((item) => !item.requires)
      if (fallback) next[otherSlot] = fallback.id
    }
  }
  return next
}

export function visibleNodes(gender, look) {
  return [
    ...WARDROBE[gender].base,
    ...SLOTS.flatMap(({ id }) => getItem(gender, id, look[id]).meshes),
  ]
}

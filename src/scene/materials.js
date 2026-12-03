import * as THREE from 'three'

// Several fabrics in the export have roughness 0, which renders them as glossy plastic.
// These finishes give each material family a believable surface.
// Matched against material names first, then mesh names.
const MATERIAL_FINISHES = [
  [/skin/i, { roughness: 0.55, env: 0.6 }],
  [/hair/i, { roughness: 0.6, env: 0.5 }],
  [/wool|knit/i, { roughness: 0.96, sheen: 1, sheenRoughness: 0.7 }],
  [/cotton/i, { roughness: 0.92, sheen: 0.6, sheenRoughness: 0.8 }],
  [/denim/i, { roughness: 0.88, sheen: 0.3, sheenRoughness: 0.8 }],
  [/silk/i, { roughness: 0.38, sheen: 1, sheenRoughness: 0.35 }],
  [/strap|ripstop/i, { roughness: 0.72 }],
  [/nylon/i, { roughness: 0.55, sheen: 0.4, sheenRoughness: 0.5 }],
  [/polyester/i, { roughness: 0.42 }],
  [/docs/i, { roughness: 0.32, env: 1.2 }],
  [/hiking/i, { roughness: 0.8 }],
  [/dunks|air max/i, { roughness: 0.6 }],
]

const MESH_FINISHES = [
  // Leather trousers use an unnamed palette material.
  [/K-Byxor1/, { roughness: 0.34, env: 1.2 }],
]

function finishFor(materialName, meshName) {
  for (const [pattern, finish] of MATERIAL_FINISHES) if (pattern.test(materialName)) return finish
  for (const [pattern, finish] of MESH_FINISHES) if (pattern.test(meshName)) return finish
  return null
}

const TEXTURE_KEYS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap']
const WHITE = new THREE.Color('#ffffff')

function toPhysical(material) {
  const physical = new THREE.MeshPhysicalMaterial()
  THREE.MeshStandardMaterial.prototype.copy.call(physical, material)
  // MeshStandardMaterial.copy resets the defines, which physical materials need.
  physical.defines = { STANDARD: '', PHYSICAL: '' }
  physical.name = material.name
  return physical
}

function refine(material, finish, anisotropy) {
  for (const key of TEXTURE_KEYS) {
    if (material[key]) {
      material[key].anisotropy = anisotropy
      material[key].needsUpdate = true
    }
  }
  if (!finish || !material.isMeshStandardMaterial) return material

  const result = finish.sheen && !material.isMeshPhysicalMaterial ? toPhysical(material) : material
  if (!result.roughnessMap) result.roughness = finish.roughness
  result.envMapIntensity = finish.env ?? 1
  if (finish.sheen) {
    result.sheen = finish.sheen
    result.sheenRoughness = finish.sheenRoughness ?? 0.8
    // A faint, slightly lightened tint of the fabric's own colour, so dark cloth doesn't turn grey.
    result.sheenColor = result.color.clone().lerp(WHITE, 0.4).multiplyScalar(0.3)
  }
  result.needsUpdate = true
  return result
}

// Runs once per loaded model: fabric finishes, sharper textures at angles,
// and no frustum culling (skinned meshes are culled by their bind pose, which pops in close-ups).
export function prepareModel(scene, renderer) {
  if (scene.userData.venturoPrepared) return
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  const refined = new Map()

  scene.traverse((object) => {
    if (!object.isMesh) return
    object.frustumCulled = false
    const owner = object.parent?.isGroup && object.parent.name ? object.parent.name : object.name
    const swap = (material) => {
      if (!refined.has(material.uuid)) {
        refined.set(material.uuid, refine(material, finishFor(material.name, `${owner} ${object.name}`), anisotropy))
      }
      return refined.get(material.uuid)
    }
    object.material = Array.isArray(object.material) ? object.material.map(swap) : swap(object.material)
  })

  scene.userData.venturoPrepared = true
}

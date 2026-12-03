import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useAnimations, useGLTF } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { MANAGED_NODES, visibleNodes } from '../data/wardrobe'
import { prepareModel } from './materials'

export const MODEL_URL = '/models/venturo.glb'

export default function Avatar({ gender, look }) {
  const group = useRef()
  const { scene, animations } = useGLTF(MODEL_URL)
  const { actions, names } = useAnimations(animations, group)
  const renderer = useThree((state) => state.gl)

  useLayoutEffect(() => prepareModel(scene, renderer), [scene, renderer])

  // Start the idle animations once, not on every render.
  useEffect(() => {
    names.forEach((name) => actions[name]?.reset().fadeIn(0.4).play())
    return () => names.forEach((name) => actions[name]?.fadeOut(0.2))
  }, [actions, names])

  const visible = useMemo(() => new Set(visibleNodes(gender, look)), [gender, look])

  useLayoutEffect(() => {
    for (const name of MANAGED_NODES) {
      const node = scene.getObjectByName(name)
      if (node) node.visible = visible.has(name)
    }
  }, [scene, visible])

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(MODEL_URL)

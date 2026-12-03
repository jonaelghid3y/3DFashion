import { useEffect, useRef } from 'react'
import { CameraControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// What each framing has to fit, in metres (the model is about 1.8–1.95 m tall, feet at y = 0).
const FRAMES = {
  full: { y: 0.98, height: 2.2, width: 1.0, polar: 1.5 },
  head: { y: 1.67, height: 0.62, width: 0.55, polar: 1.52 },
  outer: { y: 1.32, height: 1.0, width: 1.0, polar: 1.5 },
  trousers: { y: 0.62, height: 1.4, width: 0.85, polar: 1.48 },
  shoes: { y: 0.1, height: 0.5, width: 0.8, polar: 1.2 },
}

const ANGLES = { front: 0, side: Math.PI / 2.2, back: Math.PI, '360': 0 }

// Share of the screen left for the model once the UI is drawn on top.
const PANEL_WIDTH = 480
const SHEET_SHARE = 0.5

function shotFor(section, focus, angle, mobile, size) {
  switch (section) {
    case 'atelier':
      return {
        frame: FRAMES[focus] ?? FRAMES.full,
        azimuth: ANGLES[angle] ?? 0,
        area: mobile
          ? { width: 1, height: 1 - SHEET_SHARE, align: 'top' }
          : { width: Math.max(0.4, (size.width - PANEL_WIDTH) / size.width), height: 1, align: 'left' },
      }
    case 'collection':
      return { frame: FRAMES.full, azimuth: -0.55, area: mobile ? { width: 1, height: 0.55, align: 'top' } : { width: 0.5, height: 1, align: 'right' } }
    case 'about':
      return { frame: { ...FRAMES.full, height: 2.6 }, azimuth: 0.45, area: mobile ? { width: 1, height: 0.5, align: 'top' } : { width: 0.45, height: 1, align: 'right' } }
    default:
      return { frame: FRAMES.full, azimuth: 0, area: { width: 1, height: mobile ? 0.62 : 1, align: 'top' } }
  }
}

export default function CameraRig({ section, focus, angle, mobile }) {
  const controls = useRef()
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const interactive = section === 'landing' || section === 'atelier'
  const spinning = section === 'atelier' && angle === '360'

  // Drag rotates around the model; wheel and pinch are left for page navigation.
  useEffect(() => {
    const c = controls.current
    if (!c) return
    const { ACTION } = c.constructor
    c.mouseButtons.left = interactive ? ACTION.ROTATE : ACTION.NONE
    c.mouseButtons.right = ACTION.NONE
    c.mouseButtons.middle = ACTION.NONE
    c.mouseButtons.wheel = ACTION.NONE
    c.touches.one = interactive ? ACTION.TOUCH_ROTATE : ACTION.NONE
    c.touches.two = ACTION.NONE
    c.touches.three = ACTION.NONE
    c.minPolarAngle = 0.95
    c.maxPolarAngle = 1.7
    c.smoothTime = 0.55
    c.draggingSmoothTime = 0.12
  }, [interactive])

  useEffect(() => {
    const c = controls.current
    if (!c) return
    const { frame, azimuth, area } = shotFor(section, focus, angle, mobile, size)
    const aspect = size.width / size.height
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2)

    // Far enough back for the framing to fit inside the free area of the screen.
    const distance = 1.08 * Math.max(frame.height / (2 * tan * area.height), frame.width / (2 * tan * aspect * area.width))
    const viewHeight = 2 * tan * distance
    const viewWidth = viewHeight * aspect

    // Shift the camera so the model sits in the middle of the free area.
    const offsetX =
      area.align === 'left' ? (0.5 - area.width / 2) * viewWidth : area.align === 'right' ? -(0.5 - area.width / 2) * viewWidth : 0
    const offsetY = area.align === 'top' ? -(0.5 - area.height / 2) * viewHeight : 0

    const target = new THREE.Vector3(0, frame.y, 0)
    const position = new THREE.Vector3().setFromSphericalCoords(distance, frame.polar, azimuth).add(target)

    c.setLookAt(position.x, position.y, position.z, target.x, target.y, target.z, true)
    c.setFocalOffset(offsetX, offsetY, 0, true)
  }, [section, focus, angle, mobile, size, camera])

  useFrame((_, delta) => {
    if (spinning && controls.current) controls.current.rotate(delta * 0.35, 0, false)
  })

  return <CameraControls ref={controls} makeDefault />
}

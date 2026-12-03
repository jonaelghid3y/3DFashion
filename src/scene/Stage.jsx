import { Suspense, useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, PerformanceMonitor } from '@react-three/drei'
import { useLook } from '../state/LookContext'
import Avatar from './Avatar'
import CameraRig from './CameraRig'
import Lighting from './Lighting'

const INK = '#0b0b0c'

// Lets the UI grab the current frame for "Save look as image".
function CaptureBridge() {
  const { gl, scene, camera } = useThree()
  const { captureRef } = useLook()

  useEffect(() => {
    captureRef.current = () => {
      gl.render(scene, camera)
      return gl.domElement.toDataURL('image/png')
    }
    return () => {
      captureRef.current = null
    }
  }, [gl, scene, camera, captureRef])

  return null
}

function Floor() {
  return (
    <mesh rotation-x={-Math.PI / 2}>
      <circleGeometry args={[14, 64]} />
      <meshStandardMaterial color="#141315" roughness={0.85} metalness={0} />
    </mesh>
  )
}

export default function Stage({ section, mobile }) {
  const { gender, look, focus, angle } = useLook()
  const [dpr, setDpr] = useState(1.75)
  // Re-render the contact shadow when the shoes change.
  const shadowKey = `${gender}-${look.shoes}`

  return (
    <Canvas
      className="stage"
      dpr={[1, dpr]}
      camera={{ fov: 30, near: 0.1, far: 60, position: [0, 1.1, 7] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <fog attach="fog" args={[INK, 7, 18]} />
      <Lighting />
      <Floor />
      <Suspense fallback={null}>
        <Avatar gender={gender} look={look} />
        <ContactShadows
          key={shadowKey}
          position={[0, 0.003, 0]}
          opacity={0.8}
          scale={4}
          blur={2.4}
          far={1.6}
          resolution={512}
          frames={60}
          color="#000000"
        />
      </Suspense>
      <CameraRig section={section} focus={focus} angle={angle} mobile={mobile} />
      <CaptureBridge />
    </Canvas>
  )
}

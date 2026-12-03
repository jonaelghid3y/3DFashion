import { Environment, Lightformer } from '@react-three/drei'

export const ACCENT = '#d90789'

// A photo-studio setup: a soft key, a cool fill, a top light and two rim strips.
// The environment is built from light panels in the scene, so nothing is downloaded.
export default function Lighting() {
  return (
    <>
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#fff4e8" position={[2.5, 2.5, 4]} scale={[3, 4, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#dfe6ff" position={[-4, 1.8, 2]} scale={[2, 4, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[6, 6, 1]} />
        <Lightformer form="rect" intensity={2.5} color={ACCENT} position={[-3, 1.5, -3]} scale={[0.6, 4, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffe2c4" position={[3, 1.5, -3]} scale={[0.6, 4, 1]} />
      </Environment>

      {/* Key */}
      <directionalLight position={[2.5, 4, 4]} intensity={1.6} color="#fff1e3" />
      {/* Brand rim, kept subtle */}
      <directionalLight position={[-3, 2.5, -3.5]} intensity={1.3} color={ACCENT} />
      {/* Warm back rim */}
      <directionalLight position={[3, 3, -3]} intensity={1} color="#ffe6cc" />
      <hemisphereLight args={['#c9c4bd', '#0b0b0c', 0.25]} />
    </>
  )
}

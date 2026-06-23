import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { GlassGeometry } from './GlassGeometry'

export function HeroScene({ reduced }: { reduced: boolean }) {
  const count = reduced ? 1 : 3

  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={['#0a0a12']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#8b5cf6" />
      <directionalLight position={[-5, -3, 2]} intensity={1} color="#22d3ee" />
      <GlassGeometry position={[-2.2, 0.4, 0]} geometry="ico" scale={1.1} />
      {count > 1 && <GlassGeometry position={[2.2, -0.3, -1]} geometry="torus" scale={1} />}
      {count > 2 && <GlassGeometry position={[0, 1.4, -2]} geometry="box" scale={0.8} />}
      <Environment preset="city" />
      {!reduced && (
        <EffectComposer>
          <Bloom intensity={0.8} luminanceThreshold={0.2} mipmapBlur />
        </EffectComposer>
      )}
    </Canvas>
  )
}

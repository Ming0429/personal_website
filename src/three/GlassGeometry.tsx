import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float, Edges } from '@react-three/drei'
import type { Mesh } from 'three'

interface GlassGeometryProps {
  position: [number, number, number]
  geometry: 'ico' | 'torus' | 'box'
  scale?: number
}

export function GlassGeometry({ position, geometry, scale = 1 }: GlassGeometryProps) {
  const ref = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.15
      ref.current.rotation.y += delta * 0.2
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={position} scale={scale}>
        {geometry === 'ico' && <icosahedronGeometry args={[1, 0]} />}
        {geometry === 'torus' && <torusGeometry args={[0.8, 0.3, 32, 64]} />}
        {geometry === 'box' && <boxGeometry args={[1.2, 1.2, 1.2]} />}
        <MeshTransmissionMaterial
          color="#dff7ff"
          thickness={0.6}
          roughness={0.1}
          transmission={1}
          ior={1.4}
          chromaticAberration={0.4}
          backside
        />
        <Edges threshold={15} color="#dff7ff" />
      </mesh>
    </Float>
  )
}

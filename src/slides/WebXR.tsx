import { Suspense, useRef } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { SlideLayout } from '../components/presentation/SlideLayout'

function FloatingShapes() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <group ref={group}>
      {/* Central glass torus */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[1.5, 0.4, 64, 128]} />
          <MeshTransmissionMaterial
            backside
            thickness={0.5}
            chromaticAberration={0.5}
            anisotropy={0.3}
            roughness={0}
            distortion={0.5}
            distortionScale={0.5}
            temporalDistortion={0.1}
            color="#ffffff"
          />
        </mesh>
      </Float>

      {/* Orbiting wireframe spheres */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2
        const radius = 3
        return (
          <Float key={i} speed={1.5 + i * 0.3} floatIntensity={0.5}>
            <mesh position={[
              Math.cos(angle) * radius,
              Math.sin(angle * 2) * 0.5,
              Math.sin(angle) * radius
            ]}>
              <icosahedronGeometry args={[0.3, 1]} />
              <meshStandardMaterial wireframe color="#ffffff" />
            </mesh>
          </Float>
        )
      })}

      {/* Floating planes */}
      {[0, 1, 2].map((i) => {
        const angle = (i / 3) * Math.PI * 2 + 0.5
        return (
          <Float key={`plane-${i}`} speed={1} floatIntensity={0.8}>
            <mesh
              position={[Math.cos(angle) * 2, 0.5 + i * 0.3, Math.sin(angle) * 2]}
              rotation={[0, angle, 0]}
            >
              <planeGeometry args={[0.8, 1.2]} />
              <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} transparent opacity={0.15} />
            </mesh>
          </Float>
        )
      })}
    </group>
  )
}

export function WebXRSlide() {
  return (
    <SlideLayout variant="dark" className="!p-0">
      <div className="relative w-full h-full">
        {/* 3D Background */}
        <div className="absolute inset-0">
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <Suspense fallback={null}>
              <ambientLight intensity={0.2} />
              <directionalLight position={[5, 5, 5]} intensity={0.8} />
              <pointLight position={[-3, 2, -3]} intensity={0.5} color="#ffffff" />
              <FloatingShapes />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
              <Environment preset="night" />
            </Suspense>
          </Canvas>
        </div>

        {/* Content overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-[5vw] pb-[8vh] pointer-events-none">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-bold tracking-[-0.03em] leading-[0.95] mb-6"
            style={{ fontSize: 'clamp(36px, 6vw, 90px)' }}
          >
            WEBXR
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="max-w-2xl space-y-4"
          >
            <p className="text-lg">
              Stejne technologie, ktere pouzivame na portfolio,
              fungují i ve virtualni realite.
            </p>
            <p className="text-sm opacity-50">
              Three.js + WebXR = vase prace v prohlizeci, na mobilu, i v headsetu.
              Bez instalace. Staci odkaz.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.3 }}
            className="mt-8 flex gap-0 border border-white border-opacity-30 w-fit"
          >
            {['3D PORTFOLIO', 'VIRTUALNI GALERIE', 'IMMERSIVNI SHOWREEL'].map((label, i) => (
              <div
                key={i}
                className="px-5 py-3 border-r border-white border-opacity-30 last:border-r-0 font-mono text-xs tracking-widest"
              >
                {label}
              </div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.3 }}
            className="mt-4 font-mono text-xs opacity-30"
          >
            Interagujte s pozadim — tahni mysi
          </motion.p>
        </div>
      </div>
    </SlideLayout>
  )
}

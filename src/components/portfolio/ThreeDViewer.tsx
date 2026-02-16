import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Grid } from '@react-three/drei'
import * as THREE from 'three'

type ViewMode = 'solid' | 'wireframe' | 'clay'

function DemoGeometry({ mode }: { mode: ViewMode }) {
  const materialProps = {
    wireframe: mode === 'wireframe',
    color: mode === 'clay' ? '#cccccc' : '#ffffff',
  }

  return (
    <group>
      <mesh position={[0, 1, 0]} castShadow>
        <torusKnotGeometry args={[0.8, 0.3, 128, 32]} />
        <meshStandardMaterial {...materialProps} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

export function ThreeDViewer() {
  const [mode, setMode] = useState<ViewMode>('solid')

  const modes: ViewMode[] = ['solid', 'wireframe', 'clay']

  return (
    <div className="w-full border border-current">
      <div className="flex gap-0 border-b border-current">
        {modes.map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 py-2 text-xs font-mono tracking-widest uppercase border-r border-current last:border-r-0 transition-colors ${
              mode === m
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-black hover:text-white'
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <div style={{ height: '400px' }} className="bg-black">
        <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.3} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <DemoGeometry mode={mode} />
            <Grid
              args={[10, 10]}
              position={[0, 0, 0]}
              cellSize={0.5}
              cellThickness={0.5}
              cellColor="#333333"
              sectionSize={2}
              sectionThickness={1}
              sectionColor="#555555"
              fadeDistance={10}
            />
            <OrbitControls enablePan={false} />
            <Environment preset="studio" />
          </Suspense>
        </Canvas>
      </div>
    </div>
  )
}

import { useState } from 'react'
import '@google/model-viewer'

type Speed = 'slow' | 'normal' | 'fast'

interface TurntableProps {
  modelSrc?: string
}

export function Turntable({ modelSrc }: TurntableProps) {
  const [speed, setSpeed] = useState<Speed>('normal')
  const [bgColor, setBgColor] = useState<'black' | 'white'>('black')

  const speedMap: Record<Speed, string> = {
    slow: '10deg/s',
    normal: '30deg/s',
    fast: '90deg/s',
  }

  const speedLabels: Record<Speed, string> = {
    slow: 'POMALU',
    normal: 'NORMALNE',
    fast: 'RYCHLE',
  }

  return (
    <div className="w-full border border-current">
      <div className="flex gap-0 border-b border-current">
        {(Object.keys(speedMap) as Speed[]).map((s) => (
          <button
            key={s}
            onClick={() => setSpeed(s)}
            className={`flex-1 py-2 text-xs font-mono tracking-widest border-r border-current last:border-r-0 transition-colors ${
              speed === s
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-black hover:text-white'
            }`}
          >
            {speedLabels[s]}
          </button>
        ))}
      </div>
      <div style={{ height: '400px', background: bgColor }} className="flex items-center justify-center">
        {modelSrc ? (
          <model-viewer
            src={modelSrc}
            alt="3D Model"
            auto-rotate
            camera-controls
            rotation-per-second={speedMap[speed]}
            auto-rotate-delay={0}
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <div className={`text-2xl font-bold tracking-wider ${bgColor === 'black' ? 'text-white' : 'text-black'}`}>
            3D MODEL
          </div>
        )}
      </div>
      <div className="flex gap-0 border-t border-current">
        <button
          onClick={() => setBgColor('black')}
          className={`flex-1 py-2 text-xs font-mono tracking-widest border-r border-current transition-colors ${
            bgColor === 'black' ? 'bg-black text-white' : 'bg-white text-black'
          }`}
        >
          CERNA
        </button>
        <button
          onClick={() => setBgColor('white')}
          className={`flex-1 py-2 text-xs font-mono tracking-widest transition-colors ${
            bgColor === 'white' ? 'bg-black text-white' : 'bg-white text-black'
          }`}
        >
          BILA
        </button>
      </div>
    </div>
  )
}

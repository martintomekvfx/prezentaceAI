import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

interface Discipline {
  name: string
  items: string[]
}

const DISCIPLINES: Discipline[] = [
  { name: 'CONCEPT ART', items: ['Statické obrázky', 'Process ukázky', 'Mood boardy', 'Anotace a popis'] },
  { name: 'VFX', items: ['Showreel', 'Before/After', 'Breakdown', 'Popis práce a role'] },
  { name: '3D', items: ['Turntable', 'Wireframe/Clay', 'Různé pózy', 'Texturovací sheety'] },
  { name: 'ANIMACE', items: ['Showreel', 'Playblasty', 'Referenční videa', 'Popis procesu'] },
  { name: 'MOTION', items: ['Showreel', 'Loopující ukázky', 'Styleframes', 'Popis klienta'] },
  { name: 'GAME ART', items: ['In-engine screenshoty', 'Asset sheety', 'Environment breakdown', 'Technical specs'] },
]

export function DisciplinesSlide() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-8"
        style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
      >
        CO POTŘEBUJETE
      </motion.h2>

      <div className="grid grid-cols-3 gap-0 border border-black">
        {DISCIPLINES.map((d, i) => (
          <motion.button
            key={d.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            onClick={() => setExpanded(expanded === i ? null : i)}
            className={`p-6 border border-black text-left transition-colors ${
              expanded === i ? 'bg-black text-white' : 'bg-white text-black hover:bg-black hover:text-white'
            }`}
          >
            <div className="font-bold text-lg tracking-wider mb-2">{d.name}</div>
            <div className="font-mono text-xs opacity-50">{d.items.length} položek</div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {expanded !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border border-black border-t-0 p-6 overflow-hidden"
          >
            <h3 className="font-bold mb-3">{DISCIPLINES[expanded].name}</h3>
            <ul className="space-y-1">
              {DISCIPLINES[expanded].items.map((item, i) => (
                <li key={i} className="font-mono text-sm">— {item}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideLayout>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const DISCIPLINES = [
  'CONCEPT ART',
  'VFX',
  '3D',
  'ANIMACE',
  'MOTION',
  'GAME ART',
]

export function WhoAreYouSlide() {
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const toggle = (d: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(d)) next.delete(d)
      else next.add(d)
      return next
    })
  }

  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="font-bold tracking-[-0.03em] mb-12"
        style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
      >
        CO DĚLÁTE?
      </motion.h2>

      <div className="grid grid-cols-3 gap-0 border border-black">
        {DISCIPLINES.map((d, i) => (
          <motion.button
            key={d}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
            onClick={() => toggle(d)}
            className={`py-8 border border-black text-xl font-bold tracking-wider transition-colors ${
              selected.has(d)
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-black hover:text-white'
            }`}
          >
            {d}
          </motion.button>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.3 }}
        className="mt-8 text-lg opacity-50"
      >
        Každá disciplina potřebuje jiné věci. Pojďme se podívat.
      </motion.p>
    </SlideLayout>
  )
}

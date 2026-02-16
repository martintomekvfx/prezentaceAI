import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const FEATURES = [
  'Zapinani/vypinani sekci',
  'Prerazovani poradi',
  'Editace textu',
  'Export/import nastaveni',
]

export function AdminSlide() {
  return (
    <SlideLayout variant="dark">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-12"
        style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
      >
        VAS VLASTNI ADMIN
      </motion.h2>

      <div className="border border-white max-w-lg">
        {FEATURES.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.3 }}
            className="flex items-center border-b border-white last:border-b-0 p-4"
          >
            <div className="w-8 h-8 border border-white flex items-center justify-center mr-4 text-xs font-mono">
              {String(i + 1).padStart(2, '0')}
            </div>
            <span className="text-sm">{f}</span>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.3 }}
        className="mt-8 text-lg opacity-40"
      >
        Kontrolujete, co je videt. Bez kodu.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.3 }}
        className="mt-4 font-mono text-xs opacity-30"
      >
        Ctrl+Shift+A — zkuste to
      </motion.div>
    </SlideLayout>
  )
}

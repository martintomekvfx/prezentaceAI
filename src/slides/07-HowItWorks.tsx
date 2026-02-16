import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const STEPS = [
  { label: 'VAS TEXT', desc: 'Popisete, co chcete' },
  { label: 'WINDSURF', desc: 'AI editor napise kod' },
  { label: 'KOD', desc: 'HTML, CSS, JavaScript' },
  { label: 'PROHLIZEC', desc: 'Vidite vysledek' },
  { label: 'GITHUB', desc: 'Ulozite a nahrajete' },
  { label: 'WEB', desc: 'Vase portfolio je online' },
]

export function HowItWorksSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-12"
        style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}
      >
        JAK TO FUNGUJE
      </motion.h2>

      <div className="flex items-stretch border border-black">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.3 }}
            className="flex-1 p-4 border-r border-black last:border-r-0 flex flex-col items-center justify-center text-center"
          >
            <div className="font-bold text-sm tracking-wider mb-2">{step.label}</div>
            <div className="font-mono text-xs opacity-50">{step.desc}</div>
            {i < STEPS.length - 1 && (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-lg">
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  )
}

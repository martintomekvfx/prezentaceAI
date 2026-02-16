import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const STEPS = [
  'Stahnete Windsurf',
  'Zalozte GitHub ucet',
  'Naklonujte sablonu',
  'Otevrete ve Windsurf',
  'Promptete',
  'Pushnete na GitHub',
  'Zapnete GitHub Pages',
]

export function HowToStartSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-12"
        style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}
      >
        JAK ZACIT
      </motion.h2>

      <div className="border border-black">
        {STEPS.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.08, duration: 0.3 }}
            className="flex items-center border-b border-black last:border-b-0 p-5"
          >
            <span className="font-mono text-2xl font-bold w-16 shrink-0 opacity-30">
              {i + 1}
            </span>
            <span className="text-lg">{step}</span>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  )
}

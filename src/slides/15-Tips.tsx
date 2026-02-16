import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const TIPS = [
  { title: 'Ukazte svuj prinos', desc: 'Popiste co jste delali vy. Ne co delal tym.' },
  { title: 'Kvalita nad kvantitou', desc: '5 skvělych praci > 20 prumernych.' },
  { title: 'Kontext', desc: 'Ke kazdemu projektu: co, proc, jak, vase role.' },
  { title: 'Breakdown', desc: 'Process je casto zajimavejsi nez vysledek.' },
  { title: 'Aktualni prace', desc: 'Stare skolni projekty nemusite ukazovat.' },
]

export function TipsSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-12"
        style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}
      >
        CO STUDIA HLEDAJI
      </motion.h2>

      <div className="border border-black">
        {TIPS.map((tip, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.07, duration: 0.3 }}
            className="flex border-b border-black last:border-b-0"
          >
            <div className="w-1/3 p-5 font-bold border-r border-black">
              {tip.title}
            </div>
            <div className="flex-1 p-5 text-sm opacity-70">
              {tip.desc}
            </div>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  )
}

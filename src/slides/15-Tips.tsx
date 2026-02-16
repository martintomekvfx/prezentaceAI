import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const TIPS = [
  { title: 'Ukažte svůj přínos', desc: 'Popište co jste dělali vy. Ne co dělal tým.' },
  { title: 'Kvalita nad kvantitou', desc: '5 skvělých prací > 20 průměrných.' },
  { title: 'Kontext', desc: 'K každému projektu: co, proč, jak, vaše role.' },
  { title: 'Breakdown', desc: 'Proces je často zajímavější než výsledek.' },
  { title: 'Aktuální práce', desc: 'Staré školní projekty nemusíte ukazovat.' },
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

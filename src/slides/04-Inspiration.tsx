import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const SITES = [
  {
    name: 'Three.js portfolia',
    url: 'awwwards.com',
    note: 'Interaktivni, immersivni. Inspirace pro ty, kdo chteji experimentovat.',
  },
  {
    name: 'jakubjansa.com',
    url: 'jakubjansa.com',
    note: 'Cesky umelec. Ciste, autorske. Obrazky mluvi, text doplnuje.',
  },
  {
    name: 'paulinecurniejardin.com',
    url: 'paulinecurniejardin.com',
    note: 'Minimalisticke. Galerie, zadne zbytecnosti. Prace v popredi.',
  },
]

export function InspirationSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-12"
        style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
      >
        INSPIRACE
      </motion.h2>

      <div className="space-y-0 border border-black">
        {SITES.map((site, i) => (
          <motion.div
            key={site.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.3 }}
            className="flex border-b border-black last:border-b-0"
          >
            <div className="w-1/3 p-6 border-r border-black">
              <div className="font-bold text-lg">{site.name}</div>
              <div className="font-mono text-xs opacity-50 mt-1">{site.url}</div>
            </div>
            <div className="flex-1 p-6 flex items-center">
              <p className="text-sm opacity-70">{site.note}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  )
}

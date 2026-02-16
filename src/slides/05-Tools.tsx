import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const TOOLS = [
  { name: 'WINDSURF', desc: 'Editor s AI. Píšete co chcete, dostanete kód. windsurf - antigravity - cursor' },
  { name: 'CLAUDE CODE', desc: 'AI v terminálu. Textový příkaz, hotový projekt.' },
  { name: 'GITHUB', desc: 'Kde žije váš kód. Zdarma hosting přes GitHub Pages.' },
]

export function ToolsSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-16"
        style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
      >
        NÁSTROJE
      </motion.h2>

      <div className="space-y-0 border border-black">
        {TOOLS.map((tool, i) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.1, duration: 0.3 }}
            className="p-8 border-b border-black last:border-b-0"
          >
            <div
              className="font-bold tracking-[-0.02em] leading-none"
              style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
            >
              {tool.name}
            </div>
            <p className="mt-3 text-sm opacity-50">{tool.desc}</p>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  )
}

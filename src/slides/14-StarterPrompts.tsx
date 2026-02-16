import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'
import { CodeBlock } from '../components/ui/CodeBlock'

const PROMPTS = [
  `Vytvor minimalisticke portfolio pro VFX kompositora.
Cernoby design, bez zaobleni. Sekce: showreel,
before/after slider, seznam projektu s breakdowny.
Pouzij React a Tailwind CSS.`,
  `Postav portfolio pro concept artista s galerii
a strankami projektu. Kazdy projekt ma nazev, popis,
a galerii obrazku s lightboxem. Minimalisticky,
cernoby design.`,
  `Udelej portfolio pro 3D umelce s interaktivnim
prohlizecem modelu (model-viewer). Turntable
s ovladanim rychlosti, wireframe/solid prepinac.
Cerna a bila, zadne zaobleni.`,
]

export function StarterPromptsSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-8"
        style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}
      >
        NEVITE CO NAPSAT?
      </motion.h2>

      <div className="space-y-4 max-h-[60vh] overflow-auto">
        {PROMPTS.map((prompt, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.3 }}
          >
            <CodeBlock code={prompt} />
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  )
}

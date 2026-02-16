import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'
import { CodeBlock } from '../components/ui/CodeBlock'

const PROMPTS = [
  `Vytvořte minimalistické portfolio pro VFX kompozitora.
Černobílý design, bez zaoblení. Sekce: showreel,
before/after slider, seznam projektů s breakdowny.
Použijte React a Tailwind CSS.`,
  `Postavte portfolio pro concept artista s galerií
a stránkami projektů. Každý projekt má název, popis,
a galerii obrázků s lightboxem. Minimalistický,
černobílý design.`,
  `Udělejte portfolio pro 3D umělce s interaktivním
prohlížečem modelů (model-viewer). Turntable
s ovládáním rychlosti, wireframe/solid přepínač.
Černá a bílá, žádná zaoblení.`,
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
        NEVÍTE CO NAPSAT?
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

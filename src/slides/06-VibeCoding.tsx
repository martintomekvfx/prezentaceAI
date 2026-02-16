import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

export function VibeCodingSlide() {
  return (
    <SlideLayout variant="dark">
      <div className="flex flex-col justify-center h-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-bold tracking-[-0.03em] leading-[0.95] mb-12"
          style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
        >
          VIBE CODING
        </motion.h2>

        <div className="space-y-2">
          {[
            'Nepíšete kód.',
            'Popisujete, co chcete.',
            'AI kód napíše za vás.',
          ].map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.3 }}
              className="text-2xl"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.3 }}
          className="mt-12 text-lg opacity-40"
        >
          Jedinou dovednost, kterou potřebujete, je schopnost popsat, co chcete.
        </motion.p>
      </div>
    </SlideLayout>
  )
}

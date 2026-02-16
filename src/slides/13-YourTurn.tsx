import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

export function YourTurnSlide() {
  return (
    <SlideLayout variant="dark">
      <div className="flex flex-col items-center justify-center h-full text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="font-bold tracking-[-0.03em]"
          style={{ fontSize: 'clamp(80px, 15vw, 240px)' }}
        >
          TED VY.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          className="mt-8 text-lg opacity-40"
        >
          Otevrete Windsurf. Zacnete psat.
        </motion.p>
      </div>
    </SlideLayout>
  )
}

import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

export function TitleSlide() {
  return (
    <SlideLayout variant="dark">
      <div className="flex flex-col justify-between h-full">
        <div className="flex-1 flex flex-col justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="font-bold leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(64px, 12vw, 180px)' }}
          >
            PORTFOLIO
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.1 }}
            className="font-bold leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(64px, 12vw, 180px)' }}
          >
            WORKSHOP
          </motion.h1>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="flex justify-between items-end pb-4"
        >
          <p className="text-lg opacity-50">
            Od napadu k webu za tri hodiny.
          </p>
          <p className="font-mono text-sm opacity-30">
            Martin Tomek / 2026
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  )
}

import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

export function ContactSlide() {
  return (
    <SlideLayout variant="dark">
      <div className="flex flex-col justify-center h-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-bold tracking-[-0.03em] mb-8"
          style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
        >
          MARTIN TOMEK
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          className="mb-12"
        >
          <a
            href="mailto:martintomek.vfx@gmail.com"
            className="text-xl border-b border-white pb-1 hover:opacity-50 transition-opacity"
          >
            martintomek.vfx@gmail.com
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="text-sm opacity-40"
        >
          Konzultace: compositing / analogove kamery / foceni a vyvolavani / street art
        </motion.div>
      </div>
    </SlideLayout>
  )
}

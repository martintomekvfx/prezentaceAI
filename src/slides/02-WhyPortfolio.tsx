import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

export function WhyPortfolioSlide() {
  return (
    <SlideLayout variant="light">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-12"
      >
        <h2
          className="font-bold tracking-[-0.03em] leading-[0.95]"
          style={{ fontSize: 'clamp(36px, 6vw, 90px)' }}
        >
          PORTFOLIO NENI SBIRKA PRACI.
        </h2>
        <h2
          className="font-bold tracking-[-0.03em] leading-[0.95]"
          style={{ fontSize: 'clamp(36px, 6vw, 90px)' }}
        >
          JE TO ARGUMENT.
        </h2>
      </motion.div>

      <div className="flex border border-black">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="flex-1 p-8 border-r border-black"
        >
          <h3 className="font-bold text-xl mb-4 tracking-wider">HLEDAM PRACI</h3>
          <ul className="space-y-2 text-sm opacity-70">
            <li>— Ukazat relevantni dovednosti</li>
            <li>— Demonstrovat workflow</li>
            <li>— Popsat svou roli v tymu</li>
            <li>— Ciste, profesionalni</li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="flex-1 p-8"
        >
          <h3 className="font-bold text-xl mb-4 tracking-wider">PREZENTUJI TVORBU</h3>
          <ul className="space-y-2 text-sm opacity-70">
            <li>— Autorsky pohled</li>
            <li>— Process a myslenky</li>
            <li>— Osobni estetika</li>
            <li>— Experimentalni projekty</li>
          </ul>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        className="mt-6 text-lg opacity-50"
      >
        Oboji je v poradku. Dulezite je vedet, co delate.
      </motion.p>
    </SlideLayout>
  )
}

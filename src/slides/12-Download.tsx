import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

export function DownloadSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-12"
        style={{ fontSize: 'clamp(48px, 8vw, 120px)' }}
      >
        STAHUJTE
      </motion.h2>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="border border-black p-8"
        >
          <div className="w-48 h-48 border border-black mx-auto mb-6 flex items-center justify-center">
            <span className="font-mono text-xs opacity-30">QR CODE</span>
          </div>
          <div className="text-center">
            <div className="font-bold text-lg mb-1">WINDSURF</div>
            <div className="font-mono text-xs opacity-50">windsurf.com</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="border border-black p-8"
        >
          <h3 className="font-bold text-lg mb-6">SETUP CHECKLIST</h3>
          <div className="space-y-3">
            {[
              'Node.js (nodejs.org)',
              'Git (git-scm.com)',
              'Windsurf editor',
              'GitHub ucet',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 border border-black shrink-0" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  )
}

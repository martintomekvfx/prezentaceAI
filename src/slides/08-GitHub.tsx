import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'
import { Terminal } from '../components/ui/Terminal'

const CONCEPTS = [
  { term: 'Repository', meaning: 'slozka s projektem' },
  { term: 'Commit', meaning: 'ulozeni' },
  { term: 'Push', meaning: 'nahrani na server' },
  { term: 'GitHub Pages', meaning: 'vas web zdarma' },
]

const TERMINAL_LINES = [
  { text: 'git add .', isCommand: true, delay: 500 },
  { text: 'git commit -m "moje portfolio"', isCommand: true, delay: 300 },
  { text: '[main abc1234] moje portfolio', delay: 500 },
  { text: ' 3 files changed, 42 insertions(+)', delay: 200 },
  { text: 'git push origin main', isCommand: true, delay: 500 },
  { text: 'Enumerating objects: 5, done.', delay: 300 },
  { text: 'To github.com:student/portfolio.git', delay: 200 },
  { text: '   abc1234..def5678  main -> main', delay: 200 },
]

export function GitHubSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-12 leading-[0.95]"
        style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
      >
        GITHUB = CTRL+S<br />PRO PROGRAMATORY
      </motion.h2>

      <div className="grid grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <div className="border border-black">
            {CONCEPTS.map((c, i) => (
              <div key={i} className="flex border-b border-black last:border-b-0">
                <div className="w-1/2 p-4 font-bold border-r border-black">{c.term}</div>
                <div className="w-1/2 p-4 font-mono text-sm opacity-70">{c.meaning}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.3 }}
        >
          <Terminal lines={TERMINAL_LINES} />
        </motion.div>
      </div>
    </SlideLayout>
  )
}

import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'

const CONCEPTS = [
  { term: 'Repository', meaning: 'Slozka s projektem. Jako Google Drive, ale pro kod.' },
  { term: 'Commit', meaning: 'Ulozeni stavu. Ctrl+S s popiskem co jste zmenili.' },
  { term: 'Push', meaning: 'Nahrani na server. Vase zmeny jdou na GitHub.' },
  { term: 'Branch', meaning: 'Vetev. Muzete zkouset veci, aniz byste rozbili hlavni verzi.' },
  { term: 'GitHub Pages', meaning: 'Vas web zdarma. Staci zapnout v nastaveni repo.' },
]

const HOSTING_INFO = [
  'Neomezeny pocet webu zdarma',
  'Kazde repo = jeden web',
  'uzivatel.github.io — vase hlavni domena',
  'Nazev repo = nazev uctu? Pak bez subroute!',
]

export function GitHubSlide() {
  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-8 leading-[0.95]"
        style={{ fontSize: 'clamp(28px, 4.5vw, 64px)' }}
      >
        GITHUB = CTRL+S PRO PROGRAMATORY
      </motion.h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Left: Concepts */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.3 }}
        >
          <div className="border border-black">
            {CONCEPTS.map((c, i) => (
              <div key={i} className="border-b border-black last:border-b-0 p-4">
                <div className="font-bold text-sm">{c.term}</div>
                <div className="font-mono text-xs opacity-60 mt-1">{c.meaning}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Desktop + Hosting */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.3 }}
            className="border border-black p-6"
          >
            <h3 className="font-bold text-lg tracking-wider mb-3">GITHUB DESKTOP</h3>
            <p className="text-sm opacity-70 mb-3">
              Graficka aplikace. Zadny terminal, zadne prikazy.
              Kliknete commit, kliknete push. Hotovo.
            </p>
            <p className="font-mono text-xs opacity-40">
              desktop.github.com — zdarma, Windows i Mac
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.3 }}
            className="border border-black p-6"
          >
            <h3 className="font-bold text-lg tracking-wider mb-3">HOSTING ZDARMA</h3>
            <div className="space-y-2">
              {HOSTING_INFO.map((info, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="font-mono text-xs opacity-30 mt-0.5">—</span>
                  <span className="text-sm opacity-70">{info}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 border border-black bg-black text-white font-mono text-xs">
              vasucet.github.io → vase portfolio bez subroute
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  )
}

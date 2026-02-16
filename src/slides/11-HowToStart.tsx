import { useState } from 'react'
import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'
import { Terminal } from '../components/ui/Terminal'

interface Step {
  number: number
  title: string
  detail: string
  action?: string
}

const STEPS: Step[] = [
  {
    number: 1,
    title: 'Stáhněte Windsurf',
    detail: 'Editor s vestavěnou AI. Zdarma. windsurf.com',
    action: 'Instalace jako běžná aplikace.',
  },
  {
    number: 2,
    title: 'Založte GitHub účet',
    detail: 'github.com — Sign up. Použijte školní nebo osobní email.',
    action: 'Název účtu = vaše doména (ucet.github.io).',
  },
  {
    number: 3,
    title: 'Stáhněte GitHub Desktop',
    detail: 'desktop.github.com — žádný terminál, jen klikání.',
    action: 'Přihlaste se svým GitHub účtem.',
  },
  {
    number: 4,
    title: 'Naklonujte šablonu',
    detail: 'V GitHub Desktop: File → Clone Repository → vložte URL šablony.',
    action: 'Šablona obsahuje připravené komponenty.',
  },
  {
    number: 5,
    title: 'Otevřete ve Windsurf',
    detail: 'File → Open Folder → vyberte naklonovanou složku.',
    action: 'Windsurf automaticky rozpozná projekt.',
  },
  {
    number: 6,
    title: 'Promptujte',
    detail: 'Ctrl+L → popište co chcete. AI to napíše za vás.',
    action: '"Změň barvu pozadí na černou a přidej moje jméno."',
  },
  {
    number: 7,
    title: 'Commitněte a pushněte',
    detail: 'GitHub Desktop: napište popis změny → Commit → Push.',
    action: 'Vaše změny jsou teď na GitHubu.',
  },
  {
    number: 8,
    title: 'Zapněte GitHub Pages',
    detail: 'GitHub.com → vaše repo → Settings → Pages → Branch: main → Save.',
    action: 'Za minutu máte web na ucet.github.io/repo.',
  },
]

export function HowToStartSlide() {
  const [activeStep, setActiveStep] = useState<number | null>(null)

  return (
    <SlideLayout variant="light">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-bold tracking-[-0.03em] mb-6"
        style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
      >
        JAK ZACIT
      </motion.h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Steps */}
        <div className="border border-black max-h-[65vh] overflow-auto">
          {STEPS.map((step) => (
            <motion.button
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + step.number * 0.05, duration: 0.3 }}
              onClick={() => setActiveStep(activeStep === step.number ? null : step.number)}
              className={`w-full text-left border-b border-black last:border-b-0 p-4 transition-colors ${
                activeStep === step.number
                  ? 'bg-black text-white'
                  : 'hover:bg-black hover:text-white'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="font-mono text-lg font-bold opacity-30 shrink-0 w-8">
                  {String(step.number).padStart(2, '0')}
                </span>
                <div>
                  <div className="font-bold text-sm">{step.title}</div>
                  <div className="font-mono text-xs opacity-60 mt-1">{step.detail}</div>
                  {activeStep === step.number && step.action && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-2 pt-2 border-t border-current border-opacity-30 text-xs"
                    >
                      {step.action}
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Live terminal preview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          className="space-y-4"
        >
          <Terminal
            lines={[
              { text: 'git clone https://github.com/sablona/portfolio', isCommand: true, delay: 600 },
              { text: 'Cloning into \'portfolio\'...', delay: 400 },
              { text: 'done.', delay: 300 },
              { text: 'cd portfolio && npm install', isCommand: true, delay: 500 },
              { text: 'added 142 packages in 8s', delay: 600 },
              { text: 'npm run dev', isCommand: true, delay: 400 },
              { text: '', delay: 200 },
              { text: '  VITE v5.4.0  ready in 320 ms', delay: 300 },
              { text: '  → Local:   http://localhost:5173/', delay: 200 },
            ]}
          />
          <div className="border border-black p-4">
            <div className="font-mono text-xs opacity-40 mb-2">NEBO JEDNODUSSEJI</div>
            <p className="text-sm">
              GitHub Desktop zvladne vsechno vyse kliknutim.
              Terminal neni nutny.
            </p>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  )
}

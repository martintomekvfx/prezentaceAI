import { useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'
import { BeforeAfter } from '../components/portfolio/BeforeAfter'
import { Gallery } from '../components/portfolio/Gallery'
import { VideoPlayer } from '../components/portfolio/VideoPlayer'
import { Turntable } from '../components/portfolio/Turntable'
import { ProcessSteps } from '../components/portfolio/ProcessSteps'

const ThreeDViewer = lazy(() =>
  import('../components/portfolio/ThreeDViewer').then((m) => ({ default: m.ThreeDViewer }))
)

const BASE = import.meta.env.BASE_URL

interface Tab {
  id: string
  label: string
  description: string
  component: React.ReactNode
}

const TABS: Tab[] = [
  {
    id: 'before-after',
    label: 'BEFORE/AFTER',
    description: 'Porovnani raw plate a finalniho compu. Tahni sliderem.',
    component: (
      <BeforeAfter
        beforeSrc={`${BASE}assets/images/before.svg`}
        afterSrc={`${BASE}assets/images/after.svg`}
        beforeLabel="RAW PLATE"
        afterLabel="FINAL COMP"
      />
    ),
  },
  {
    id: '3d-viewer',
    label: '3D PROHLIZEC',
    description: 'Interaktivni prohlizec s prepinacim solid/wireframe/clay. Tahni mysi.',
    component: (
      <Suspense fallback={<div className="h-[400px] bg-black flex items-center justify-center text-white font-mono text-sm">Nacitam 3D...</div>}>
        <ThreeDViewer />
      </Suspense>
    ),
  },
  {
    id: 'gallery',
    label: 'GALERIE',
    description: 'Mrizkova galerie s fullscreen lightboxem. Klikni na obrazek.',
    component: <Gallery />,
  },
  {
    id: 'video',
    label: 'VIDEO',
    description: 'Vlastni prehravac s breakdown timecody.',
    component: (
      <VideoPlayer
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
        breakdowns={[
          { timecode: '00:00', description: 'Uvodni sekvence — establishing shot' },
          { timecode: '00:30', description: 'VFX breakdown — face replacement' },
          { timecode: '01:15', description: 'Environment extension — matte painting' },
        ]}
      />
    ),
  },
  {
    id: 'turntable',
    label: 'TURNTABLE',
    description: 'Auto-rotate 3D model. Ovladani rychlosti a pozadi.',
    component: (
      <Turntable modelSrc="https://modelviewer.dev/shared-assets/models/Astronaut.glb" />
    ),
  },
  {
    id: 'process',
    label: 'PROCESS',
    description: 'Horizontalni timeline tvorby. Scrolluj.',
    component: <ProcessSteps />,
  },
]

export function ComponentsSlide() {
  const [activeTab, setActiveTab] = useState(0)
  const tab = TABS[activeTab]

  return (
    <SlideLayout variant="light" className="!py-0 !px-0">
      <div className="h-full flex flex-col">
        {/* Tab bar */}
        <div className="flex border-b border-black shrink-0">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(i)}
              className={`flex-1 py-3 text-xs font-mono tracking-widest border-r border-black last:border-r-0 transition-colors ${
                i === activeTab ? 'bg-black text-white' : 'bg-white text-black hover:bg-black hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto px-[5vw] py-8">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-bold text-2xl tracking-wider">{tab.label}</h3>
              <p className="font-mono text-xs opacity-50">{tab.description}</p>
            </div>

            <div>{tab.component}</div>

            <div className="mt-4 py-3 border-t border-black">
              <p className="font-mono text-xs opacity-40">
                Tohle vsechno dostanete ve startovnim balicku. Staci vyplnit vlastni obsah.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  )
}

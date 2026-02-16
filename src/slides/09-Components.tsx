import { useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { SlideLayout } from '../components/presentation/SlideLayout'
import { BeforeAfter } from '../components/portfolio/BeforeAfter'
import { Gallery } from '../components/portfolio/Gallery'
import { VideoPlayer } from '../components/portfolio/VideoPlayer'
import { Turntable } from '../components/portfolio/Turntable'
import { ProcessSteps } from '../components/portfolio/ProcessSteps'
import { CodeBlock } from '../components/ui/CodeBlock'

const ThreeDViewer = lazy(() =>
  import('../components/portfolio/ThreeDViewer').then((m) => ({ default: m.ThreeDViewer }))
)

interface Tab {
  id: string
  label: string
  component: React.ReactNode
  code: string
}

const TABS: Tab[] = [
  {
    id: 'before-after',
    label: 'BEFORE/AFTER',
    component: <BeforeAfter />,
    code: `<BeforeAfter
  beforeSrc="/assets/before.jpg"
  afterSrc="/assets/after.jpg"
/>`,
  },
  {
    id: '3d-viewer',
    label: '3D PROHLIZEC',
    component: (
      <Suspense fallback={<div className="h-[400px] bg-black flex items-center justify-center text-white">Nacitam 3D...</div>}>
        <ThreeDViewer />
      </Suspense>
    ),
    code: `<ThreeDViewer
  modelSrc="/assets/model.glb"
/>`,
  },
  {
    id: 'gallery',
    label: 'GALERIE',
    component: <Gallery />,
    code: `<Gallery
  items={[
    { src: "/assets/01.jpg", label: "01" },
    { src: "/assets/02.jpg", label: "02" },
  ]}
/>`,
  },
  {
    id: 'video',
    label: 'VIDEO',
    component: <VideoPlayer breakdowns={[
      { timecode: '00:00', description: 'Uvodni sekvence' },
      { timecode: '00:15', description: 'Hlavni projekt' },
      { timecode: '00:45', description: 'Detail prace' },
    ]} />,
    code: `<VideoPlayer
  src="/assets/showreel.mp4"
  autoPlay
/>`,
  },
  {
    id: 'turntable',
    label: 'TURNTABLE',
    component: <Turntable />,
    code: `<model-viewer
  src="/assets/model.glb"
  auto-rotate
  camera-controls
/>`,
  },
  {
    id: 'process',
    label: 'PROCESS',
    component: <ProcessSteps />,
    code: `<ProcessSteps
  steps={[
    { label: "SKICA", imageSrc: "/assets/step1.jpg" },
    { label: "FINAL", imageSrc: "/assets/step4.jpg" },
  ]}
/>`,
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
            <h3 className="font-bold text-2xl tracking-wider mb-2">{tab.label}</h3>
            <p className="font-mono text-xs opacity-50 mb-6">
              Tohle dostanete ve startovnim balicku
            </p>

            <div className="mb-6">{tab.component}</div>

            <div className="mt-6">
              <div className="font-mono text-xs opacity-50 mb-2">POUZITI:</div>
              <CodeBlock code={tab.code} />
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  )
}

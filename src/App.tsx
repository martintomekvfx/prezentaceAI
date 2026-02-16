import { useState, useCallback, Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SLIDES, SLIDE_REGISTRY } from './data/slides'
import { Progress } from './components/presentation/Progress'
import { SlideOverview } from './components/presentation/SlideOverview'
import { AdminPanel } from './components/admin/AdminPanel'
import { useKeyboard } from './hooks/useKeyboard'
import { useProgress } from './hooks/useProgress'
import { useAdmin } from './hooks/useAdmin'

function getInitialSlide(): number {
  const hash = window.location.hash
  const match = hash.match(/#\/slide\/(\d+)/)
  if (match) {
    return parseInt(match[1], 10)
  }
  return 0
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(getInitialSlide)
  const [showOverview, setShowOverview] = useState(false)
  const { handleAdminToggle, visibleSlideIds } = useAdmin()

  const totalSlides = visibleSlideIds.length

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, totalSlides - 1))
      setCurrentIndex(clamped)
      window.location.hash = `#/slide/${clamped}`
    },
    [totalSlides]
  )

  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo])
  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo])
  const first = useCallback(() => goTo(0), [goTo])
  const last = useCallback(() => goTo(totalSlides - 1), [goTo, totalSlides])

  const toggleOverview = useCallback(() => setShowOverview((v) => !v), [])
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }, [])
  const handleEscape = useCallback(() => setShowOverview(false), [])

  useKeyboard({
    onNext: next,
    onPrev: prev,
    onFirst: first,
    onLast: last,
    onOverview: toggleOverview,
    onFullscreen: toggleFullscreen,
    onEscape: handleEscape,
    onAdmin: handleAdminToggle,
  })

  const progress = useProgress(currentIndex, totalSlides)

  const currentSlideId = visibleSlideIds[currentIndex]
  const slideInfo = currentSlideId ? SLIDE_REGISTRY[currentSlideId] : SLIDES[0]
  const SlideComponent = slideInfo?.component

  const variant = slideInfo?.variant ?? 'light'

  return (
    <div className="w-screen h-screen overflow-hidden">
      <Progress progress={progress} variant={variant} />

      <AnimatePresence mode="wait">
        {SlideComponent && (
          <motion.div
            key={currentSlideId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Suspense fallback={<div className="w-screen h-screen bg-black" />}>
              <SlideComponent />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {showOverview && (
        <SlideOverview
          currentSlide={currentIndex}
          visibleSlideIds={visibleSlideIds}
          onSelect={(i) => {
            goTo(i)
            setShowOverview(false)
          }}
          onClose={() => setShowOverview(false)}
        />
      )}

      <AdminPanel />

      {/* Slide counter */}
      <div className={`fixed bottom-4 right-4 font-mono text-xs z-30 ${
        variant === 'dark' ? 'text-white' : 'text-black'
      } opacity-30`}>
        {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
      </div>
    </div>
  )
}

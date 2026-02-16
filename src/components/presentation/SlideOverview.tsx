import { SLIDE_REGISTRY } from '../../data/slides'

interface SlideOverviewProps {
  currentSlide: number
  visibleSlideIds: string[]
  onSelect: (index: number) => void
  onClose: () => void
}

export function SlideOverview({ currentSlide, visibleSlideIds, onSelect, onClose }: SlideOverviewProps) {
  return (
    <div
      className="fixed inset-0 z-40 bg-black bg-opacity-95 overflow-auto p-8"
      onClick={onClose}
    >
      <div className="text-white text-sm font-mono mb-6 tracking-widest uppercase">
        Prehled slidu — klikni pro vyber
      </div>
      <div className="grid grid-cols-4 gap-4">
        {visibleSlideIds.map((id, index) => {
          const slide = SLIDE_REGISTRY[id]
          return (
            <button
              key={id}
              onClick={(e) => {
                e.stopPropagation()
                onSelect(index)
              }}
              className={`border text-left p-4 transition-colors ${
                index === currentSlide
                  ? 'border-white bg-white text-black'
                  : 'border-white border-opacity-30 text-white hover:border-opacity-100'
              }`}
            >
              <div className="font-mono text-xs opacity-50">{id}</div>
              <div className="text-sm font-medium mt-1">{slide?.title ?? id}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

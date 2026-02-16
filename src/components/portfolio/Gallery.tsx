import { useState, useEffect, useCallback } from 'react'

interface GalleryItem {
  src?: string
  label?: string
}

interface GalleryProps {
  items?: GalleryItem[]
}

const DEFAULT_ITEMS: GalleryItem[] = Array.from({ length: 6 }, (_, i) => ({
  label: `${String(i + 1).padStart(2, '0')}`,
}))

export function Gallery({ items = DEFAULT_ITEMS }: GalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])
  const prevItem = useCallback(
    () => setLightboxIndex((i) => (i !== null && i > 0 ? i - 1 : i)),
    []
  )
  const nextItem = useCallback(
    () => setLightboxIndex((i) => (i !== null && i < items.length - 1 ? i + 1 : i)),
    []
  )

  useEffect(() => {
    if (lightboxIndex === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prevItem()
      if (e.key === 'ArrowRight') nextItem()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxIndex, closeLightbox, prevItem, nextItem])

  return (
    <>
      <div className="grid grid-cols-3 gap-0 border border-current">
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => setLightboxIndex(i)}
            className="aspect-square border border-current flex items-center justify-center
              bg-white text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
          >
            {item.src ? (
              <img src={item.src} alt={item.label} className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl font-bold tracking-wider">{item.label}</span>
            )}
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          onClick={closeLightbox}
        >
          <div className="absolute top-6 right-6 text-white font-mono text-sm">
            {String(lightboxIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </div>
          <div className="absolute top-6 left-6">
            <button onClick={closeLightbox} className="text-white font-mono text-sm hover:opacity-50">
              ZAVRIT
            </button>
          </div>
          <div className="max-w-[80vw] max-h-[80vh] flex items-center justify-center">
            {items[lightboxIndex].src ? (
              <img
                src={items[lightboxIndex].src}
                alt=""
                className="max-w-full max-h-[80vh] object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <div
                className="w-[60vw] h-[60vh] border border-white flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="text-white text-8xl font-bold">{items[lightboxIndex].label}</span>
              </div>
            )}
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-8 text-white font-mono text-sm">
            <button onClick={(e) => { e.stopPropagation(); prevItem() }} className="hover:opacity-50">
              PREDCHOZI
            </button>
            <button onClick={(e) => { e.stopPropagation(); nextItem() }} className="hover:opacity-50">
              DALSI
            </button>
          </div>
        </div>
      )}
    </>
  )
}

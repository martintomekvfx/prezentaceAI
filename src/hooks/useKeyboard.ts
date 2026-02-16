import { useEffect } from 'react'

interface UseKeyboardProps {
  onNext: () => void
  onPrev: () => void
  onFirst: () => void
  onLast: () => void
  onOverview: () => void
  onFullscreen: () => void
  onEscape: () => void
  onAdmin: () => void
}

export function useKeyboard({
  onNext,
  onPrev,
  onFirst,
  onLast,
  onOverview,
  onFullscreen,
  onEscape,
  onAdmin,
}: UseKeyboardProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Admin: Ctrl+Shift+A
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault()
        onAdmin()
        return
      }

      // Don't capture if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return
      }

      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
          e.preventDefault()
          onNext()
          break
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault()
          onPrev()
          break
        case 'Home':
          e.preventDefault()
          onFirst()
          break
        case 'End':
          e.preventDefault()
          onLast()
          break
        case 'o':
        case 'O':
          if (!e.ctrlKey && !e.metaKey) onOverview()
          break
        case 'f':
        case 'F':
          if (!e.ctrlKey && !e.metaKey) onFullscreen()
          break
        case 'Escape':
          onEscape()
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onNext, onPrev, onFirst, onLast, onOverview, onFullscreen, onEscape, onAdmin])
}

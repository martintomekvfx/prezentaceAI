import { useState, useEffect } from 'react'

interface TerminalLine {
  text: string
  delay?: number
  isCommand?: boolean
}

interface TerminalProps {
  lines: TerminalLine[]
  autoStart?: boolean
}

export function Terminal({ lines, autoStart = true }: TerminalProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0)
  const [currentText, setCurrentText] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (!autoStart || visibleLines >= lines.length) return

    const line = lines[visibleLines]
    const delay = line.delay ?? 500

    if (line.isCommand) {
      setIsTyping(true)
      let charIndex = 0
      const typeInterval = setInterval(() => {
        if (charIndex < line.text.length) {
          setCurrentText(line.text.slice(0, charIndex + 1))
          charIndex++
        } else {
          clearInterval(typeInterval)
          setIsTyping(false)
          setTimeout(() => {
            setCurrentText('')
            setVisibleLines((v) => v + 1)
          }, 300)
        }
      }, 40)
      return () => clearInterval(typeInterval)
    } else {
      const timer = setTimeout(() => {
        setVisibleLines((v) => v + 1)
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [visibleLines, lines, autoStart])

  return (
    <div className="bg-black text-white border border-white p-6 font-mono text-sm">
      <div className="flex gap-3 mb-4 border-b border-white pb-3">
        <span className="text-white opacity-30">TERMINAL</span>
      </div>
      <div className="space-y-1">
        {lines.slice(0, visibleLines).map((line, i) => (
          <div key={i}>
            {line.isCommand && <span className="text-white opacity-50">$ </span>}
            {line.text}
          </div>
        ))}
        {isTyping && (
          <div>
            <span className="text-white opacity-50">$ </span>
            {currentText}
            <span className="animate-pulse">_</span>
          </div>
        )}
      </div>
    </div>
  )
}

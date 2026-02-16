import { useRef, useState, useEffect } from 'react'

interface VideoPlayerProps {
  src?: string
  autoPlay?: boolean
  breakdowns?: { timecode: string; description: string }[]
}

export function VideoPlayer({ src, autoPlay = false, breakdowns }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (autoPlay && videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [autoPlay])

  const togglePlay = () => {
    if (!videoRef.current) return
    if (playing) {
      videoRef.current.pause()
    } else {
      videoRef.current.play()
    }
    setPlaying(!playing)
  }

  const handleTimeUpdate = () => {
    if (!videoRef.current) return
    const { currentTime, duration } = videoRef.current
    setProgress(duration ? (currentTime / duration) * 100 : 0)
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    videoRef.current.currentTime = ratio * videoRef.current.duration
  }

  return (
    <div className="w-full border border-current">
      <div className="relative bg-black aspect-video flex items-center justify-center">
        {src ? (
          <video
            ref={videoRef}
            src={src}
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-white text-4xl font-bold tracking-widest">SHOWREEL</div>
        )}
      </div>
      {/* Progress bar */}
      <div
        className="h-[2px] bg-white bg-opacity-20 cursor-pointer"
        onClick={handleSeek}
      >
        <div className="h-full bg-current transition-all" style={{ width: `${progress}%` }} />
      </div>
      {/* Controls */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-current">
        <button
          onClick={togglePlay}
          className="font-mono text-xs tracking-widest hover:opacity-50 transition-opacity"
        >
          {playing ? 'PAUZA' : 'PREHRAT'}
        </button>
        <span className="font-mono text-xs opacity-50">
          {Math.round(progress)}%
        </span>
      </div>
      {breakdowns && breakdowns.length > 0 && (
        <div className="border-t border-current">
          {breakdowns.map((b, i) => (
            <div key={i} className="flex border-b border-current last:border-b-0 text-xs font-mono">
              <div className="px-4 py-2 border-r border-current w-24 shrink-0">{b.timecode}</div>
              <div className="px-4 py-2">{b.description}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

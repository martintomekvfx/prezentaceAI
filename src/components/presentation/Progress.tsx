interface ProgressProps {
  progress: number
  variant?: 'dark' | 'light'
}

export function Progress({ progress, variant = 'light' }: ProgressProps) {
  const bg = variant === 'dark' ? 'bg-white' : 'bg-black'

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] z-50">
      <div
        className={`h-full ${bg} transition-all duration-300 ease-out`}
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

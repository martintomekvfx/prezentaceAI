interface Step {
  label: string
  imageSrc?: string
}

interface ProcessStepsProps {
  steps?: Step[]
}

const DEFAULT_STEPS: Step[] = [
  { label: 'SKICA' },
  { label: 'LINEART' },
  { label: 'BARVA' },
  { label: 'FINAL' },
]

export function ProcessSteps({ steps = DEFAULT_STEPS }: ProcessStepsProps) {
  return (
    <div className="w-full border border-current">
      <div className="overflow-x-auto snap-x snap-mandatory">
        <div className="flex" style={{ width: `${steps.length * 300}px` }}>
          {steps.map((step, i) => (
            <div
              key={i}
              className="w-[300px] shrink-0 snap-center border-r border-current last:border-r-0"
            >
              <div className="aspect-square bg-white text-black flex items-center justify-center">
                {step.imageSrc ? (
                  <img src={step.imageSrc} alt={step.label} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-6xl font-bold opacity-10">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                )}
              </div>
              <div className="px-4 py-3 border-t border-current font-mono text-xs tracking-widest flex items-center gap-2">
                {i > 0 && <span className="opacity-30">—</span>}
                {step.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

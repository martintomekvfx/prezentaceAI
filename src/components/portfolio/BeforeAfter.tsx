import {
  ReactCompareSlider,
  ReactCompareSliderHandle,
} from 'react-compare-slider'

interface BeforeAfterProps {
  beforeSrc?: string
  afterSrc?: string
  beforeLabel?: string
  afterLabel?: string
}

function PlaceholderImage({ label, dark }: { label: string; dark?: boolean }) {
  return (
    <div
      className={`w-full h-full flex items-center justify-center text-2xl font-bold tracking-wider ${
        dark ? 'bg-black text-white' : 'bg-white text-black'
      }`}
      style={{ minHeight: '400px' }}
    >
      {label}
    </div>
  )
}

export function BeforeAfter({
  beforeSrc,
  afterSrc,
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
}: BeforeAfterProps) {
  return (
    <div className="w-full border border-current">
      <div className="flex justify-between px-4 py-2 border-b border-current text-xs font-mono tracking-widest">
        <span>{beforeLabel}</span>
        <span>{afterLabel}</span>
      </div>
      <ReactCompareSlider
        itemOne={
          beforeSrc ? (
            <img src={beforeSrc} alt={beforeLabel} className="w-full h-full object-cover" />
          ) : (
            <PlaceholderImage label={beforeLabel} />
          )
        }
        itemTwo={
          afterSrc ? (
            <img src={afterSrc} alt={afterLabel} className="w-full h-full object-cover" />
          ) : (
            <PlaceholderImage label={afterLabel} dark />
          )
        }
        handle={
          <ReactCompareSliderHandle
            buttonStyle={{ display: 'none' }}
            linesStyle={{ width: 2, color: 'currentColor' }}
          />
        }
        style={{ height: '400px' }}
      />
    </div>
  )
}

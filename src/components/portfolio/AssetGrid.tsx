import { useState } from 'react'

interface Asset {
  label: string
  description?: string
  imageSrc?: string
}

interface AssetGridProps {
  assets?: Asset[]
}

const DEFAULT_ASSETS: Asset[] = [
  { label: 'PROP A', description: 'High-poly model, 50k tris' },
  { label: 'PROP B', description: 'Game-ready asset, 5k tris' },
  { label: 'ENVIRONMENT', description: 'Modular kit, 12 pieces' },
  { label: 'CHARACTER', description: 'Full rig, PBR textures' },
]

export function AssetGrid({ assets = DEFAULT_ASSETS }: AssetGridProps) {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 gap-0 border border-current">
        {assets.map((asset, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className="aspect-video border border-current flex flex-col items-center justify-center
              bg-white text-black hover:bg-black hover:text-white transition-colors p-4"
          >
            <span className="text-lg font-bold tracking-wider">{asset.label}</span>
            {asset.description && (
              <span className="font-mono text-xs mt-2 opacity-50">{asset.description}</span>
            )}
          </button>
        ))}
      </div>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          onClick={() => setSelected(null)}
        >
          <div className="border border-white p-12 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="text-white text-4xl font-bold tracking-wider mb-4">
              {assets[selected].label}
            </div>
            {assets[selected].description && (
              <div className="text-white font-mono text-sm opacity-50">
                {assets[selected].description}
              </div>
            )}
            <button
              onClick={() => setSelected(null)}
              className="mt-8 text-white font-mono text-xs border border-white px-4 py-2
                hover:bg-white hover:text-black transition-colors"
            >
              ZAVRIT
            </button>
          </div>
        </div>
      )}
    </>
  )
}

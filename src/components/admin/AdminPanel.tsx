import { useState } from 'react'
import { useAdminStore } from '../../store/admin'
import { SLIDES } from '../../data/slides'

export function AdminPanel() {
  const store = useAdminStore()
  const [importJson, setImportJson] = useState('')
  const [tab, setTab] = useState<'slides' | 'export'>('slides')

  if (!store.isAdmin) return null

  const sortedSections = Object.entries(store.sections)
    .sort(([, a], [, b]) => a.order - b.order)

  return (
    <div className="fixed top-0 right-0 w-[350px] h-full z-50 bg-black text-white border-l border-white overflow-auto">
      <div className="p-4 border-b border-white flex justify-between items-center">
        <span className="font-bold tracking-wider text-sm">ADMIN</span>
        <button
          onClick={() => store.toggleAdmin()}
          className="font-mono text-xs hover:opacity-50"
        >
          ZAVRIT
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white">
        <button
          onClick={() => setTab('slides')}
          className={`flex-1 py-2 text-xs font-mono tracking-widest ${tab === 'slides' ? 'bg-white text-black' : ''}`}
        >
          SLIDY
        </button>
        <button
          onClick={() => setTab('export')}
          className={`flex-1 py-2 text-xs font-mono tracking-widest border-l border-white ${tab === 'export' ? 'bg-white text-black' : ''}`}
        >
          EXPORT
        </button>
      </div>

      {tab === 'slides' && (
        <div>
          {sortedSections.map(([id, section]) => {
            const slide = SLIDES.find((s) => s.id === id)
            return (
              <div key={id} className="border-b border-white p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => store.toggleSection(id)}
                    className={`w-5 h-5 border border-white text-xs flex items-center justify-center ${
                      section.visible ? 'bg-white text-black' : ''
                    }`}
                  >
                    {section.visible ? 'x' : ''}
                  </button>
                  <div>
                    <div className="text-xs font-mono opacity-50">{id}</div>
                    <div className="text-sm">{slide?.title ?? id}</div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => store.reorderSection(id, 'up')}
                    className="w-6 h-6 border border-white text-xs hover:bg-white hover:text-black"
                  >
                    ^
                  </button>
                  <button
                    onClick={() => store.reorderSection(id, 'down')}
                    className="w-6 h-6 border border-white text-xs hover:bg-white hover:text-black"
                  >
                    v
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'export' && (
        <div className="p-4 space-y-4">
          <div>
            <div className="text-xs font-mono mb-2 opacity-50">EXPORT</div>
            <textarea
              readOnly
              value={store.exportConfig()}
              className="w-full h-32 bg-black border border-white p-2 font-mono text-xs resize-none"
            />
            <button
              onClick={() => navigator.clipboard.writeText(store.exportConfig())}
              className="mt-2 w-full py-2 border border-white text-xs font-mono hover:bg-white hover:text-black transition-colors"
            >
              KOPIROVAT
            </button>
          </div>
          <div>
            <div className="text-xs font-mono mb-2 opacity-50">IMPORT</div>
            <textarea
              value={importJson}
              onChange={(e) => setImportJson(e.target.value)}
              placeholder="Vlozte JSON..."
              className="w-full h-32 bg-black border border-white p-2 font-mono text-xs resize-none"
            />
            <button
              onClick={() => { store.importConfig(importJson); setImportJson('') }}
              className="mt-2 w-full py-2 border border-white text-xs font-mono hover:bg-white hover:text-black transition-colors"
            >
              IMPORTOVAT
            </button>
          </div>
          <button
            onClick={() => { if (window.confirm('Obnovit vychozi nastaveni?')) store.resetAll() }}
            className="w-full py-2 border border-white text-xs font-mono hover:bg-white hover:text-black transition-colors"
          >
            RESET
          </button>
        </div>
      )}
    </div>
  )
}

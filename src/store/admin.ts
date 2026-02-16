import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SectionState {
  visible: boolean
  order: number
  editedContent?: Record<string, string>
}

interface AdminState {
  isAdmin: boolean
  authenticated: boolean
  sections: Record<string, SectionState>
  toggleAdmin: () => void
  authenticate: (password: string) => boolean
  toggleSection: (id: string) => void
  reorderSection: (id: string, direction: 'up' | 'down') => void
  updateContent: (sectionId: string, key: string, value: string) => void
  exportConfig: () => string
  importConfig: (json: string) => void
  resetAll: () => void
}

const DEFAULT_SECTIONS: Record<string, SectionState> = {
  '00': { visible: true, order: 0 },
  '01': { visible: true, order: 1 },
  '02': { visible: true, order: 2 },
  '03': { visible: true, order: 3 },
  '04': { visible: true, order: 4 },
  '05': { visible: true, order: 5 },
  '06': { visible: true, order: 6 },
  '07': { visible: true, order: 7 },
  '08': { visible: true, order: 8 },
  '09': { visible: true, order: 9 },
  '10': { visible: true, order: 10 },
  '11': { visible: true, order: 11 },
  '12': { visible: true, order: 12 },
  '13': { visible: true, order: 13 },
  '14': { visible: true, order: 14 },
  '15': { visible: true, order: 15 },
  '16': { visible: true, order: 16 },
}

const ADMIN_PASSWORD = 'portfolio2026'

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      isAdmin: false,
      authenticated: false,
      sections: { ...DEFAULT_SECTIONS },

      toggleAdmin: () => {
        const state = get()
        if (!state.isAdmin && !state.authenticated) return
        set({ isAdmin: !state.isAdmin })
      },

      authenticate: (password: string) => {
        if (password === ADMIN_PASSWORD) {
          set({ authenticated: true, isAdmin: true })
          return true
        }
        return false
      },

      toggleSection: (id: string) =>
        set((state) => ({
          sections: {
            ...state.sections,
            [id]: { ...state.sections[id], visible: !state.sections[id].visible },
          },
        })),

      reorderSection: (id: string, direction: 'up' | 'down') =>
        set((state) => {
          const entries = Object.entries(state.sections).sort(
            ([, a], [, b]) => a.order - b.order
          )
          const idx = entries.findIndex(([key]) => key === id)
          const swapIdx = direction === 'up' ? idx - 1 : idx + 1
          if (swapIdx < 0 || swapIdx >= entries.length) return state

          const newSections = { ...state.sections }
          const [currentId] = entries[idx]
          const [swapId] = entries[swapIdx]
          const tempOrder = newSections[currentId].order
          newSections[currentId] = { ...newSections[currentId], order: newSections[swapId].order }
          newSections[swapId] = { ...newSections[swapId], order: tempOrder }
          return { sections: newSections }
        }),

      updateContent: (sectionId: string, key: string, value: string) =>
        set((state) => ({
          sections: {
            ...state.sections,
            [sectionId]: {
              ...state.sections[sectionId],
              editedContent: {
                ...state.sections[sectionId].editedContent,
                [key]: value,
              },
            },
          },
        })),

      exportConfig: () => JSON.stringify(get().sections, null, 2),

      importConfig: (json: string) => {
        try {
          const sections = JSON.parse(json)
          set({ sections })
        } catch {
          // invalid JSON — ignore
        }
      },

      resetAll: () => set({ sections: { ...DEFAULT_SECTIONS } }),
    }),
    { name: 'portfolio-admin' }
  )
)

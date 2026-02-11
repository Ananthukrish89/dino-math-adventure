import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { unifiedStorage } from '../utils/storage'

const useSettingsStore = create(
  persist(
    (set) => ({
      musicOn: true,
      sfxOn: true,
      parentPIN: null,

      toggleMusic: () => set((state) => ({ musicOn: !state.musicOn })),
      toggleSfx: () => set((state) => ({ sfxOn: !state.sfxOn })),
      setParentPIN: (hash) => set({ parentPIN: hash }),

      resetSettings: () =>
        set({
          musicOn: true,
          sfxOn: true,
          parentPIN: null,
        }),
    }),
    {
      name: 'settings',
      storage: unifiedStorage,
      partialize: (state) => ({
        musicOn: state.musicOn,
        sfxOn: state.sfxOn,
        parentPIN: state.parentPIN,
      }),
    }
  )
)

export default useSettingsStore

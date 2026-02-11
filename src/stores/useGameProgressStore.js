import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { unifiedStorage, getDefaultState } from '../utils/storage'

const defaults = getDefaultState()

const useGameProgressStore = create(
  persist(
    (set, get) => ({
      tutorialCompleted: defaults.tutorialCompleted,
      worlds: defaults.worlds,
      dinosCollected: defaults.dinosCollected,
      parkLayout: defaults.parkLayout,

      completeTutorial: () => set({ tutorialCompleted: true }),

      completeLevel: (worldId, level, stars) =>
        set((state) => {
          const world = state.worlds[worldId]
          if (!world) return state
          const existing = world.levels[level] || { completed: false, stars: 0, attempts: 0 }
          return {
            worlds: {
              ...state.worlds,
              [worldId]: {
                ...world,
                levels: {
                  ...world.levels,
                  [level]: {
                    completed: true,
                    stars: Math.max(existing.stars, stars),
                    attempts: existing.attempts + 1,
                  },
                },
              },
            },
          }
        }),

      unlockWorld: (worldId) =>
        set((state) => {
          const world = state.worlds[worldId]
          if (!world) return state
          return {
            worlds: {
              ...state.worlds,
              [worldId]: { ...world, unlocked: true },
            },
          }
        }),

      collectDino: (dinoId) =>
        set((state) => {
          if (state.dinosCollected.includes(dinoId)) return state
          return { dinosCollected: [...state.dinosCollected, dinoId] }
        }),

      updateParkLayout: (layout) => set({ parkLayout: layout }),

      isLevelUnlocked: (worldId, level) => {
        const world = get().worlds[worldId]
        if (!world || !world.unlocked) return false
        if (level === 1) return true
        const prevLevel = world.levels[level - 1]
        return prevLevel?.completed === true
      },

      isWorldUnlocked: (worldId) => {
        return get().worlds[worldId]?.unlocked === true
      },

      checkAndUnlockWorlds: () =>
        set((state) => {
          const newWorlds = { ...state.worlds }
          // Addition Jungle unlocks after Counting Caves level 5
          const cc = state.worlds['counting-caves']
          if (cc?.levels[5]?.completed && !state.worlds['addition-jungle'].unlocked) {
            newWorlds['addition-jungle'] = { ...newWorlds['addition-jungle'], unlocked: true }
          }
          // Subtraction Summit unlocks after Addition Jungle level 5
          const aj = state.worlds['addition-jungle']
          if (aj?.levels[5]?.completed && !state.worlds['subtraction-summit'].unlocked) {
            newWorlds['subtraction-summit'] = { ...newWorlds['subtraction-summit'], unlocked: true }
          }
          return { worlds: newWorlds }
        }),

      resetProgress: () =>
        set({
          tutorialCompleted: false,
          worlds: defaults.worlds,
          dinosCollected: [],
          parkLayout: [],
        }),
    }),
    {
      name: 'game-progress',
      storage: unifiedStorage,
      partialize: (state) => ({
        tutorialCompleted: state.tutorialCompleted,
        worlds: state.worlds,
        dinosCollected: state.dinosCollected,
        parkLayout: state.parkLayout,
      }),
    }
  )
)

export default useGameProgressStore

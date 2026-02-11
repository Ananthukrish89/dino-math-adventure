import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { unifiedStorage, getDefaultState } from '../utils/storage'

const defaults = getDefaultState()

const useStatsStore = create(
  persist(
    (set) => ({
      totalQuestionsAnswered: 0,
      totalCorrect: 0,
      totalPlayTimeMinutes: 0,
      worldAccuracy: {},
      conceptAccuracy: defaults.stats.conceptAccuracy,

      recordAnswer: (concept, isCorrect, worldId) =>
        set((state) => {
          const conceptData = state.conceptAccuracy[concept] || { correct: 0, total: 0 }
          const newConceptAccuracy = {
            ...state.conceptAccuracy,
            [concept]: {
              correct: conceptData.correct + (isCorrect ? 1 : 0),
              total: conceptData.total + 1,
            },
          }

          // Calculate per-world accuracy from concept data
          const newWorldAccuracy = { ...state.worldAccuracy }
          if (worldId) {
            const worldCounts = newWorldAccuracy[worldId] || { correct: 0, total: 0 }
            newWorldAccuracy[worldId] = {
              correct: worldCounts.correct + (isCorrect ? 1 : 0),
              total: worldCounts.total + 1,
            }
          }

          return {
            totalQuestionsAnswered: state.totalQuestionsAnswered + 1,
            totalCorrect: state.totalCorrect + (isCorrect ? 1 : 0),
            worldAccuracy: newWorldAccuracy,
            conceptAccuracy: newConceptAccuracy,
          }
        }),

      addPlayTime: (minutes) =>
        set((state) => ({
          totalPlayTimeMinutes: state.totalPlayTimeMinutes + minutes,
        })),

      resetStats: () =>
        set({
          totalQuestionsAnswered: 0,
          totalCorrect: 0,
          totalPlayTimeMinutes: 0,
          worldAccuracy: {},
          conceptAccuracy: defaults.stats.conceptAccuracy,
        }),
    }),
    {
      name: 'stats',
      storage: unifiedStorage,
      partialize: (state) => ({
        totalQuestionsAnswered: state.totalQuestionsAnswered,
        totalCorrect: state.totalCorrect,
        totalPlayTimeMinutes: state.totalPlayTimeMinutes,
        worldAccuracy: state.worldAccuracy,
        conceptAccuracy: state.conceptAccuracy,
      }),
    }
  )
)

export default useStatsStore

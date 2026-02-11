import { describe, it, expect, beforeEach } from 'vitest'
import { validateState, getDefaultState, loadState, saveState, clearState } from '../../src/utils/storage'

// Simple localStorage mock for Node/jsdom
const store = {}
const localStorageMock = {
  getItem: (key) => store[key] ?? null,
  setItem: (key, value) => { store[key] = String(value) },
  removeItem: (key) => { delete store[key] },
  clear: () => { Object.keys(store).forEach((k) => delete store[k]) },
}
Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock, writable: true })

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('getDefaultState', () => {
    it('returns a valid default state', () => {
      const state = getDefaultState()
      expect(state.schemaVersion).toBe(1)
      expect(state.tutorialCompleted).toBe(false)
      expect(state.worlds['counting-caves'].unlocked).toBe(true)
      expect(state.worlds['addition-jungle'].unlocked).toBe(false)
      expect(state.worlds['subtraction-summit'].unlocked).toBe(false)
      expect(state.dinosCollected).toEqual([])
      expect(state.stats.conceptAccuracy['counting']).toEqual({ correct: 0, total: 0 })
    })
  })

  describe('validateState', () => {
    it('returns true for a valid state', () => {
      expect(validateState(getDefaultState())).toBe(true)
    })

    it('returns false for null', () => {
      expect(validateState(null)).toBe(false)
    })

    it('returns false for missing schemaVersion', () => {
      expect(validateState({ worlds: {}, stats: {}, settings: {} })).toBe(false)
    })

    it('returns false for missing worlds', () => {
      expect(validateState({ schemaVersion: 1, stats: {}, settings: {} })).toBe(false)
    })
  })

  describe('loadState / saveState', () => {
    it('returns default state when localStorage is empty', () => {
      const state = loadState()
      expect(state.schemaVersion).toBe(1)
      expect(state.tutorialCompleted).toBe(false)
    })

    it('persists and loads state', () => {
      const state = getDefaultState()
      state.tutorialCompleted = true
      saveState(state)

      const loaded = loadState()
      expect(loaded.tutorialCompleted).toBe(true)
    })

    it('returns default state on corrupted data', () => {
      localStorage.setItem('dino-math-save', 'not-json')
      const state = loadState()
      expect(state.schemaVersion).toBe(1)
      expect(state.tutorialCompleted).toBe(false)
    })

    it('returns default state on invalid schema', () => {
      localStorage.setItem('dino-math-save', JSON.stringify({ garbage: true }))
      const state = loadState()
      expect(state.schemaVersion).toBe(1)
    })
  })

  describe('clearState', () => {
    it('removes saved data', () => {
      saveState(getDefaultState())
      clearState()
      expect(localStorage.getItem('dino-math-save')).toBeNull()
    })
  })
})

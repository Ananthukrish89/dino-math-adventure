import { runMigrations } from './migrations'

const STORAGE_KEY = 'dino-math-save'
const CURRENT_SCHEMA_VERSION = 1

export function getDefaultState() {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    playerName: 'Buddy',
    tutorialCompleted: false,
    worlds: {
      'counting-caves': {
        unlocked: true,
        levels: {},
      },
      'addition-jungle': {
        unlocked: false,
        levels: {},
      },
      'subtraction-summit': {
        unlocked: false,
        levels: {},
      },
    },
    dinosCollected: [],
    parkLayout: [],
    stats: {
      totalQuestionsAnswered: 0,
      totalCorrect: 0,
      totalPlayTimeMinutes: 0,
      worldAccuracy: {},
      conceptAccuracy: {
        'counting': { correct: 0, total: 0 },
        'number-recognition': { correct: 0, total: 0 },
        'sequencing': { correct: 0, total: 0 },
        'addition-to-5': { correct: 0, total: 0 },
        'addition-to-10': { correct: 0, total: 0 },
        'subtraction-within-5': { correct: 0, total: 0 },
        'subtraction-within-10': { correct: 0, total: 0 },
      },
    },
    settings: {
      musicOn: true,
      sfxOn: true,
    },
    parentPIN: null,
  }
}

export function validateState(data) {
  if (!data || typeof data !== 'object') return false
  if (typeof data.schemaVersion !== 'number') return false
  if (!data.worlds || typeof data.worlds !== 'object') return false
  if (!data.stats || typeof data.stats !== 'object') return false
  if (!data.settings || typeof data.settings !== 'object') return false
  return true
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultState()

    const parsed = JSON.parse(raw)
    if (!validateState(parsed)) return getDefaultState()

    if (parsed.schemaVersion < CURRENT_SCHEMA_VERSION) {
      return runMigrations(parsed, CURRENT_SCHEMA_VERSION)
    }

    return parsed
  } catch {
    return getDefaultState()
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // localStorage full or unavailable — game continues in-memory
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

// Custom Zustand storage adapter for unified persistence
export const unifiedStorage = {
  getItem: () => {
    const state = loadState()
    return JSON.stringify({ state })
  },
  setItem: (_name, value) => {
    try {
      const { state } = JSON.parse(value)
      // Merge with existing saved data to keep other stores' data intact
      const existing = loadState()
      const merged = { ...existing, ...state, schemaVersion: CURRENT_SCHEMA_VERSION }
      saveState(merged)
    } catch {
      // ignore
    }
  },
  removeItem: () => {
    clearState()
  },
}

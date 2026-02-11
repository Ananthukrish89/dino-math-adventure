import { describe, it, expect } from 'vitest'
import { runMigrations } from '../../src/utils/migrations'

describe('runMigrations', () => {
  it('returns data unchanged when already at target version', () => {
    const data = {
      schemaVersion: 1,
      tutorialCompleted: true,
      worlds: { 'counting-caves': { unlocked: true } },
    }
    const result = runMigrations(data, 1)
    expect(result).toEqual(data)
  })

  it('handles missing schemaVersion by defaulting to 1', () => {
    const data = {
      tutorialCompleted: false,
      worlds: { 'counting-caves': { unlocked: true } },
    }
    // When schemaVersion is missing, runMigrations treats it as version 1.
    // If target is also 1, the while loop doesn't run, so schemaVersion remains unset.
    // Migrating to version 2 should properly step from 1->2.
    const result = runMigrations(data, 2)
    expect(result.schemaVersion).toBe(2)
    expect(result.tutorialCompleted).toBe(false)
    expect(result.worlds).toEqual(data.worlds)
  })

  it('sets schemaVersion on data with no schemaVersion when migrating to higher version', () => {
    const data = {
      tutorialCompleted: false,
      worlds: {},
    }
    const result = runMigrations(data, 2)
    expect(result.schemaVersion).toBe(2)
  })

  it('preserves existing data fields during migration', () => {
    const data = {
      schemaVersion: 1,
      tutorialCompleted: true,
      worlds: { 'counting-caves': { unlocked: true, levels: {} } },
      dinosCollected: ['baby-trex'],
      stats: { totalCorrect: 10 },
    }
    const result = runMigrations(data, 1)
    expect(result.tutorialCompleted).toBe(true)
    expect(result.dinosCollected).toEqual(['baby-trex'])
    expect(result.stats.totalCorrect).toBe(10)
  })

  it('increments schemaVersion step by step to reach target', () => {
    const data = { schemaVersion: 1, foo: 'bar' }
    const result = runMigrations(data, 3)
    // Even without migration functions defined, schemaVersion should be bumped
    expect(result.schemaVersion).toBe(3)
    // Original data should be preserved
    expect(result.foo).toBe('bar')
  })

  it('does not mutate the original data object', () => {
    const data = { schemaVersion: 1, tutorialCompleted: false }
    const original = { ...data }
    runMigrations(data, 2)
    expect(data).toEqual(original)
  })
})

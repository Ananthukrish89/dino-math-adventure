import { describe, it, expect } from 'vitest'
import { getSfxPath, getMusicPath, SFX_FILES, MUSIC_FILES } from '../../src/utils/audio'

describe('getSfxPath', () => {
  it('returns correct path for "correct" SFX', () => {
    expect(getSfxPath('correct')).toBe('/assets/audio/sfx/correct.mp3')
  })

  it('returns correct path for "wrong" SFX', () => {
    expect(getSfxPath('wrong')).toBe('/assets/audio/sfx/wrong.mp3')
  })

  it('returns correct path for "level-complete" SFX', () => {
    expect(getSfxPath('level-complete')).toBe('/assets/audio/sfx/level-complete.mp3')
  })

  it('returns correct path for "button-tap" SFX', () => {
    expect(getSfxPath('button-tap')).toBe('/assets/audio/sfx/button-tap.mp3')
  })

  it('returns correct path for "drag-pickup" SFX', () => {
    expect(getSfxPath('drag-pickup')).toBe('/assets/audio/sfx/drag-pickup.mp3')
  })

  it('returns correct path for "drag-place" SFX', () => {
    expect(getSfxPath('drag-place')).toBe('/assets/audio/sfx/drag-place.mp3')
  })

  it('returns correct path for "dino-unlock" SFX', () => {
    expect(getSfxPath('dino-unlock')).toBe('/assets/audio/sfx/dino-unlock.mp3')
  })

  it('returns null for unknown SFX name', () => {
    expect(getSfxPath('explosion')).toBeNull()
  })

  it('returns null for empty string', () => {
    expect(getSfxPath('')).toBeNull()
  })

  it('returns null for undefined', () => {
    expect(getSfxPath(undefined)).toBeNull()
  })

  it('returns paths for all defined SFX_FILES entries', () => {
    for (const name of Object.keys(SFX_FILES)) {
      const path = getSfxPath(name)
      expect(path).toBeTruthy()
      expect(path).toContain('/assets/audio/sfx/')
      expect(path).toMatch(/\.mp3$/)
    }
  })
})

describe('getMusicPath', () => {
  it('returns correct path for "menu" track', () => {
    expect(getMusicPath('menu')).toBe('/assets/audio/music/menu-loop.mp3')
  })

  it('returns correct path for "counting-caves" track', () => {
    expect(getMusicPath('counting-caves')).toBe('/assets/audio/music/counting-caves-loop.mp3')
  })

  it('returns correct path for "addition-jungle" track', () => {
    expect(getMusicPath('addition-jungle')).toBe('/assets/audio/music/addition-jungle-loop.mp3')
  })

  it('returns correct path for "subtraction-summit" track', () => {
    expect(getMusicPath('subtraction-summit')).toBe('/assets/audio/music/subtraction-summit-loop.mp3')
  })

  it('returns null for unknown track name', () => {
    expect(getMusicPath('boss-fight')).toBeNull()
  })

  it('returns null for empty string', () => {
    expect(getMusicPath('')).toBeNull()
  })

  it('returns null for undefined', () => {
    expect(getMusicPath(undefined)).toBeNull()
  })

  it('returns paths for all defined MUSIC_FILES entries', () => {
    for (const name of Object.keys(MUSIC_FILES)) {
      const path = getMusicPath(name)
      expect(path).toBeTruthy()
      expect(path).toContain('/assets/audio/music/')
      expect(path).toMatch(/\.mp3$/)
    }
  })
})

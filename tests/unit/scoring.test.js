import { describe, it, expect } from 'vitest'
import { calculateStars } from '../../src/utils/scoring'

describe('calculateStars', () => {
  it('returns 3 stars for 3 hearts remaining', () => {
    expect(calculateStars(3)).toBe(3)
  })

  it('returns 3 stars for more than 3 hearts remaining', () => {
    // Edge case: if hearts somehow exceed 3
    expect(calculateStars(5)).toBe(3)
  })

  it('returns 2 stars for 2 hearts remaining', () => {
    expect(calculateStars(2)).toBe(2)
  })

  it('returns 1 star for 1 heart remaining', () => {
    expect(calculateStars(1)).toBe(1)
  })

  it('returns 1 star for 0 hearts remaining (minimum)', () => {
    expect(calculateStars(0)).toBe(1)
  })

  it('returns 1 star for negative hearts (defensive)', () => {
    expect(calculateStars(-1)).toBe(1)
  })
})

import { describe, it, expect } from 'vitest'
import { generateQuestions } from '../../src/utils/questionGenerator'
import countingCaves from '../../src/data/levels/counting-caves'
import additionJungle from '../../src/data/levels/addition-jungle'
import subtractionSummit from '../../src/data/levels/subtraction-summit'

const allLevels = [
  ...countingCaves.map((l) => ({ ...l, worldId: 'counting-caves' })),
  ...additionJungle.map((l) => ({ ...l, worldId: 'addition-jungle' })),
  ...subtractionSummit.map((l) => ({ ...l, worldId: 'subtraction-summit' })),
]

describe('generateQuestions', () => {
  describe('generates correct number of questions', () => {
    for (const level of allLevels) {
      it(`${level.worldId} level ${level.level}`, () => {
        const questions = generateQuestions(level)
        const expected = level.isBoss ? level.questions.length : level.questionCount
        expect(questions.length).toBe(expected)
      })
    }
  })

  describe('all questions have valid structure', () => {
    for (const level of allLevels) {
      it(`${level.worldId} level ${level.level}`, () => {
        const questions = generateQuestions(level)
        for (const q of questions) {
          expect(q.id).toBeDefined()
          expect(['multiple-choice', 'drag-and-drop', 'sortable']).toContain(q.type)
          expect(q.prompt).toBeDefined()
          expect(typeof q.prompt).toBe('string')
          expect(q.correctAnswer).toBeDefined()
          expect(q.concept).toBeDefined()

          if (q.type === 'multiple-choice') {
            expect(q.choices).toBeDefined()
            expect(Array.isArray(q.choices)).toBe(true)
            expect(q.choices).toContain(q.correctAnswer)
            // No duplicate choices
            expect(new Set(q.choices).size).toBe(q.choices.length)
          }

          if (q.type === 'sortable') {
            expect(Array.isArray(q.correctAnswer)).toBe(true)
            expect(q.visualData.items).toBeDefined()
          }
        }
      })
    }
  })

  describe('subtraction never produces negative answers', () => {
    const subLevels = subtractionSummit.filter((l) => !l.isBoss)
    for (const level of subLevels) {
      it(`subtraction-summit level ${level.level}`, () => {
        // Run multiple times to catch random edge cases
        for (let i = 0; i < 10; i++) {
          const questions = generateQuestions(level)
          for (const q of questions) {
            if (q.type === 'multiple-choice') {
              expect(q.correctAnswer).toBeGreaterThanOrEqual(0)
              for (const choice of q.choices) {
                expect(choice).toBeGreaterThanOrEqual(0)
              }
            }
          }
        }
      })
    }
  })

  describe('boss levels return hand-authored questions', () => {
    it('counting-caves boss', () => {
      const boss = countingCaves.find((l) => l.isBoss)
      const questions = generateQuestions(boss)
      expect(questions).toEqual(boss.questions)
    })

    it('addition-jungle boss', () => {
      const boss = additionJungle.find((l) => l.isBoss)
      const questions = generateQuestions(boss)
      expect(questions).toEqual(boss.questions)
    })

    it('subtraction-summit boss', () => {
      const boss = subtractionSummit.find((l) => l.isBoss)
      const questions = generateQuestions(boss)
      expect(questions).toEqual(boss.questions)
    })
  })

  describe('multiple choice distractors are plausible', () => {
    it('distractors are within a reasonable range of the correct answer', () => {
      const level = countingCaves[0] // counting level 1
      for (let i = 0; i < 10; i++) {
        const questions = generateQuestions(level)
        for (const q of questions) {
          if (q.type === 'multiple-choice') {
            for (const choice of q.choices) {
              expect(Math.abs(choice - q.correctAnswer)).toBeLessThanOrEqual(10)
            }
          }
        }
      }
    })
  })

  describe('replays generate different questions', () => {
    it('two runs produce different question sets', () => {
      const level = countingCaves[0]
      const run1 = generateQuestions(level).map((q) => q.correctAnswer).join(',')
      let different = false
      // Try a few times since randomness could produce the same set
      for (let i = 0; i < 10; i++) {
        const run2 = generateQuestions(level).map((q) => q.correctAnswer).join(',')
        if (run1 !== run2) {
          different = true
          break
        }
      }
      expect(different).toBe(true)
    })
  })
})

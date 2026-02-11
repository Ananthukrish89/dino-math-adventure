import { create } from 'zustand'

const useGameplayStore = create((set, get) => ({
  hearts: 3,
  currentQuestionIndex: 0,
  questions: [],
  answers: [],
  isLevelComplete: false,
  isLevelFailed: false,
  showHint: false,
  wrongAttemptsOnCurrent: 0,

  startLevel: (questions) =>
    set({
      hearts: 3,
      currentQuestionIndex: 0,
      questions,
      answers: [],
      isLevelComplete: false,
      isLevelFailed: false,
      showHint: false,
      wrongAttemptsOnCurrent: 0,
    }),

  getCurrentQuestion: () => {
    const { questions, currentQuestionIndex } = get()
    return questions[currentQuestionIndex] || null
  },

  submitAnswer: (answer, isCorrect) =>
    set((state) => {
      const newAnswers = [...state.answers, { questionIndex: state.currentQuestionIndex, answer, isCorrect }]
      const newHearts = isCorrect ? state.hearts : state.hearts - 1
      const isLastQuestion = state.currentQuestionIndex >= state.questions.length - 1
      const wrongAttempts = isCorrect ? 0 : state.wrongAttemptsOnCurrent + 1

      if (newHearts <= 0) {
        return {
          answers: newAnswers,
          hearts: 0,
          isLevelFailed: true,
          wrongAttemptsOnCurrent: wrongAttempts,
          showHint: false,
        }
      }

      if (isCorrect && isLastQuestion) {
        return {
          answers: newAnswers,
          hearts: newHearts,
          isLevelComplete: true,
          wrongAttemptsOnCurrent: 0,
          showHint: false,
        }
      }

      if (isCorrect) {
        return {
          answers: newAnswers,
          hearts: newHearts,
          currentQuestionIndex: state.currentQuestionIndex + 1,
          wrongAttemptsOnCurrent: 0,
          showHint: false,
        }
      }

      // Wrong answer — show hint after first wrong attempt on this question
      return {
        answers: newAnswers,
        hearts: newHearts,
        wrongAttemptsOnCurrent: wrongAttempts,
        showHint: wrongAttempts >= 1,
      }
    }),

  resetLevel: () => {
    const { questions } = get()
    set({
      hearts: 3,
      currentQuestionIndex: 0,
      answers: [],
      isLevelComplete: false,
      isLevelFailed: false,
      showHint: false,
      wrongAttemptsOnCurrent: 0,
      questions, // keep same questions
    })
  },
}))

export default useGameplayStore

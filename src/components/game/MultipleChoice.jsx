import { motion } from 'framer-motion'
import { useState } from 'react'

function MultipleChoice({ question, onAnswer, showHint = false }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [feedback, setFeedback] = useState(null) // 'correct' | 'wrong' | null

  const handleChoice = (choice) => {
    if (feedback) return // prevent double-tap during animation

    const isCorrect = choice === question.correctAnswer
    setSelectedAnswer(choice)
    setFeedback(isCorrect ? 'correct' : 'wrong')

    setTimeout(() => {
      setSelectedAnswer(null)
      setFeedback(null)
      onAnswer(choice, isCorrect)
    }, isCorrect ? 600 : 800)
  }

  const colors = [
    'bg-dino-green',
    'bg-dino-orange',
    'bg-dino-blue',
    'bg-dino-yellow',
  ]

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="flex flex-wrap justify-center gap-3">
        {question.choices.map((choice, i) => {
          const isSelected = selectedAnswer === choice
          const isCorrectAnswer = choice === question.correctAnswer
          const isHinted = showHint && isCorrectAnswer

          let bgClass = colors[i % colors.length]
          if (isSelected && feedback === 'correct') bgClass = 'bg-dino-green-light'
          if (isSelected && feedback === 'wrong') bgClass = 'bg-dino-pink'

          return (
            <motion.button
              key={choice}
              whileTap={!feedback ? { scale: 0.9 } : undefined}
              whileHover={!feedback ? { scale: 1.05 } : undefined}
              animate={
                isSelected && feedback === 'correct'
                  ? { scale: [1, 1.2, 1] }
                  : isSelected && feedback === 'wrong'
                    ? { x: [0, -8, 8, -8, 0] }
                    : {}
              }
              transition={{ duration: 0.3 }}
              onClick={() => handleChoice(choice)}
              disabled={!!feedback}
              className={`
                ${bgClass}
                min-w-[80px] min-h-[80px] px-6 py-4
                rounded-2xl shadow-lg
                text-white text-3xl font-display font-bold
                border-4 border-white/30
                transition-colors
                ${isHinted ? 'ring-4 ring-dino-yellow animate-bounce-gentle' : ''}
                ${feedback && !isSelected ? 'opacity-50' : ''}
              `}
            >
              {choice}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export default MultipleChoice

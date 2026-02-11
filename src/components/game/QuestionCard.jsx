import { useEffect, useRef, useMemo } from 'react'
import MultipleChoice from './MultipleChoice'
import DragAndDrop from './DragAndDrop'
import SortableList from './SortableList'
import { motion } from 'framer-motion'
import useNarration from '../../hooks/useNarration'
import Egg from '../../assets/objects/Egg'
import Leaf from '../../assets/objects/Leaf'
import Rock from '../../assets/objects/Rock'

const objectComponents = {
  eggs: Egg,
  egg: Egg,
  leaves: Leaf,
  leaf: Leaf,
  rocks: Rock,
  rock: Rock,
}

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function QuestionCard({ question, onAnswer, showHint = false }) {
  const { speak, cancel } = useNarration()
  const lastQuestionId = useRef(null)

  // Shuffle choices once per question to guarantee randomness
  const shuffledQuestion = useMemo(() => {
    if (!question || !question.choices) return question
    return { ...question, choices: shuffleArray(question.choices) }
  }, [question?.id])

  // Speak the question prompt when a new question appears
  useEffect(() => {
    if (question && question.id !== lastQuestionId.current) {
      lastQuestionId.current = question.id
      cancel()
      speak(question.prompt)
    }
  }, [question, speak, cancel])

  if (!question) return null

  const renderInteraction = () => {
    switch (question.type) {
      case 'multiple-choice':
        return (
          <MultipleChoice
            question={shuffledQuestion}
            onAnswer={onAnswer}
            showHint={showHint}
          />
        )
      case 'drag-and-drop':
        return (
          <DragAndDrop
            question={question}
            onAnswer={onAnswer}
          />
        )
      case 'sortable':
        return (
          <SortableList
            question={question}
            onAnswer={onAnswer}
          />
        )
      default:
        return null
    }
  }

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center gap-6 w-full"
    >
      {/* Question prompt */}
      <h2 className="text-2xl md:text-3xl font-display text-dino-brown-dark text-center px-4">
        {question.prompt}
      </h2>

      {/* Visual objects for counting questions */}
      {question.type === 'multiple-choice' && question.visualData?.objectCount && (
        <div className="flex flex-wrap justify-center gap-2 max-w-[350px]">
          {Array.from({ length: question.visualData.objectCount }, (_, i) => {
            const ObjectComp = objectComponents[question.visualData.object] || Egg
            return (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="w-10 h-12"
              >
                <ObjectComp className="w-full h-full" />
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Interaction component */}
      {renderInteraction()}
    </motion.div>
  )
}

export default QuestionCard

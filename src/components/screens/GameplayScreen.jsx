import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import useGameplayStore from '../../stores/useGameplayStore'
import useStatsStore from '../../stores/useStatsStore'
import { getLevelConfig } from '../../data/levels'
import { generateQuestions } from '../../utils/questionGenerator'
import QuestionCard from '../game/QuestionCard'
import HeartsDisplay from '../ui/HeartsDisplay'
import ProgressBar from '../ui/ProgressBar'
import CelebrationOverlay from '../game/CelebrationOverlay'
import PauseOverlay from '../game/PauseOverlay'
import DinoCharacter from '../ui/DinoCharacter'
import Button from '../ui/Button'
import { correctMessages, wrongMessages, levelFailMessages, randomMessage } from '../../data/messages'
import useAudio from '../../hooks/useAudio'

function GameplayScreen() {
  const { worldId, level } = useParams()
  const levelNum = parseInt(level, 10)
  const navigate = useNavigate()

  const {
    hearts,
    currentQuestionIndex,
    questions,
    isLevelComplete,
    isLevelFailed,
    showHint,
    startLevel,
    submitAnswer,
    resetLevel,
    getCurrentQuestion,
  } = useGameplayStore()

  const recordAnswer = useStatsStore((s) => s.recordAnswer)

  const { playSfx, playMusic, stopMusic } = useAudio()

  const [showCelebration, setShowCelebration] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState(null)
  const [showPause, setShowPause] = useState(false)
  const [dinoExpression, setDinoExpression] = useState('happy')

  // Initialize level on mount + play world music
  useEffect(() => {
    const config = getLevelConfig(worldId, levelNum)
    if (config) {
      const generatedQuestions = generateQuestions(config)
      startLevel(generatedQuestions)
    }
    playMusic(worldId)
    return () => stopMusic()
  }, [worldId, levelNum, startLevel, playMusic, stopMusic])

  const handleAnswer = useCallback((answer, isCorrect) => {
    const question = getCurrentQuestion()
    if (!question) return

    // Record stats
    recordAnswer(question.concept, isCorrect, worldId)

    // Submit to gameplay store
    submitAnswer(answer, isCorrect)

    if (isCorrect) {
      playSfx('correct')
      setShowCelebration(true)
      setDinoExpression('celebrating')
      setFeedbackMessage(randomMessage(correctMessages))
      setTimeout(() => {
        setShowCelebration(false)
        setDinoExpression('happy')
        setFeedbackMessage(null)
      }, 800)
    } else {
      playSfx('wrong')
      setDinoExpression('surprised')
      setFeedbackMessage(randomMessage(wrongMessages))
      setTimeout(() => {
        setDinoExpression('happy')
        setFeedbackMessage(null)
      }, 1200)
    }
  }, [getCurrentQuestion, submitAnswer, recordAnswer, worldId, playSfx])

  // Navigate to complete screen when level is done
  useEffect(() => {
    if (isLevelComplete) {
      const timer = setTimeout(() => {
        navigate(`/complete/${worldId}/${level}`)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isLevelComplete, navigate, worldId, level])

  const currentQuestion = getCurrentQuestion()

  if (!currentQuestion && !isLevelComplete && !isLevelFailed) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-xl font-display text-dino-brown">Loading...</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: '60%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '-40%' }}
      transition={{
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      }}
      className="relative flex flex-col h-full p-4"
    >
      {/* Top bar: hearts, progress, pause */}
      <div className="flex items-center justify-between mb-4">
        <HeartsDisplay heartsRemaining={hearts} />
        <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
        <Button variant="secondary" size="sm" onClick={() => setShowPause(true)}>
          ||
        </Button>
      </div>

      {/* Dino companion */}
      <div className="flex justify-center mb-2">
        <DinoCharacter
          dinoId="baby-trex"
          expression={dinoExpression}
          className="w-20 h-20"
        />
      </div>

      {/* Feedback message */}
      <AnimatePresence>
        {feedbackMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center mb-2"
          >
            <span className="text-xl font-display text-dino-orange">
              {feedbackMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Question area */}
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        {isLevelFailed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <DinoCharacter
              dinoId="baby-trex"
              expression="surprised"
              className="w-24 h-24"
            />
            <p className="text-2xl font-display text-dino-brown-dark max-w-xs">
              {randomMessage(levelFailMessages)}
            </p>
            <Button variant="primary" size="lg" onClick={resetLevel}>
              Try Again!
            </Button>
          </motion.div>
        ) : isLevelComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <DinoCharacter
              dinoId="baby-trex"
              expression="celebrating"
              className="w-24 h-24"
            />
            <p className="text-3xl font-display text-dino-green-dark">
              Amazing!
            </p>
          </motion.div>
        ) : (
          <QuestionCard
            question={currentQuestion}
            onAnswer={handleAnswer}
            showHint={showHint}
          />
        )}
      </div>

      {/* Celebration particles */}
      <CelebrationOverlay show={showCelebration} />

      {/* Pause overlay */}
      <PauseOverlay
        show={showPause}
        onContinue={() => setShowPause(false)}
        onExit={() => navigate(`/worlds/${worldId}`)}
      />
    </motion.div>
  )
}

export default GameplayScreen

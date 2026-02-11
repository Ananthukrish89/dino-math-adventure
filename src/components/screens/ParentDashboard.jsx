import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useSettingsStore from '../../stores/useSettingsStore'
import useStatsStore from '../../stores/useStatsStore'
import useGameProgressStore from '../../stores/useGameProgressStore'
import { hashPin } from '../../utils/hashPin'
import worlds from '../../data/worlds'
import concepts from '../../data/concepts'
import PinPad from '../ui/PinPad'
import Button from '../ui/Button'

const containerVariants = {
  hidden: { opacity: 0, x: '60%' },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    x: '-40%',
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.15 },
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
}

function ParentDashboard() {
  const navigate = useNavigate()
  const parentPIN = useSettingsStore((s) => s.parentPIN)
  const setParentPIN = useSettingsStore((s) => s.setParentPIN)

  const totalQuestionsAnswered = useStatsStore((s) => s.totalQuestionsAnswered)
  const totalCorrect = useStatsStore((s) => s.totalCorrect)
  const totalPlayTimeMinutes = useStatsStore((s) => s.totalPlayTimeMinutes)
  const worldAccuracy = useStatsStore((s) => s.worldAccuracy)
  const conceptAccuracy = useStatsStore((s) => s.conceptAccuracy)

  const progressWorlds = useGameProgressStore((s) => s.worlds)

  const [authenticated, setAuthenticated] = useState(false)
  const [pinError, setPinError] = useState('')
  const [creatingPin, setCreatingPin] = useState(false)
  const [firstPin, setFirstPin] = useState(null)

  // --- PIN Creation Flow ---
  const handleCreatePin = useCallback(
    async (pin) => {
      if (!firstPin) {
        // First entry
        setFirstPin(pin)
        setCreatingPin(true)
        setPinError('')
      } else {
        // Confirm entry
        if (pin === firstPin) {
          const hash = await hashPin(pin)
          setParentPIN(hash)
          setAuthenticated(true)
          setPinError('')
        } else {
          setPinError('PINs do not match. Try again.')
          setFirstPin(null)
          setCreatingPin(false)
        }
      }
    },
    [firstPin, setParentPIN]
  )

  // --- PIN Verify Flow ---
  const handleVerifyPin = useCallback(
    async (pin) => {
      const hash = await hashPin(pin)
      if (hash === parentPIN) {
        setAuthenticated(true)
        setPinError('')
      } else {
        setPinError('Wrong PIN. Try again.')
      }
    },
    [parentPIN]
  )

  // --- Render PIN Gate ---
  if (!authenticated) {
    // No PIN set — create one
    if (parentPIN === null) {
      const title =
        creatingPin && firstPin ? 'Confirm Your PIN' : 'Create a PIN'
      return (
        <motion.div
          initial={{ opacity: 0, x: '60%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '-40%' }}
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="flex flex-col items-center justify-center h-full px-4 py-6"
        >
          <div className="mb-6">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/menu')}
            >
              &larr; Back
            </Button>
          </div>
          <PinPad
            title={title}
            onComplete={handleCreatePin}
            error={pinError}
          />
        </motion.div>
      )
    }

    // PIN exists — verify
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center h-full px-4 py-6"
      >
        <div className="mb-6">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/menu')}
          >
            &larr; Back
          </Button>
        </div>
        <PinPad
          title="Enter Parent PIN"
          onComplete={handleVerifyPin}
          error={pinError}
        />
      </motion.div>
    )
  }

  // --- Render Dashboard ---
  const overallAccuracy =
    totalQuestionsAnswered > 0
      ? Math.round((totalCorrect / totalQuestionsAnswered) * 100)
      : 0

  const formatTime = (minutes) => {
    if (minutes < 1) return 'Less than 1 min'
    const hrs = Math.floor(minutes / 60)
    const mins = Math.round(minutes % 60)
    if (hrs > 0) return `${hrs}h ${mins}m`
    return `${mins} min`
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      className="flex flex-col h-full px-4 py-6 overflow-y-auto"
    >
      {/* Back button */}
      <motion.div variants={itemVariants} className="self-start mb-4">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate('/menu')}
        >
          &larr; Back
        </Button>
      </motion.div>

      {/* Title */}
      <motion.h1
        variants={itemVariants}
        className="text-3xl md:text-4xl font-display text-dino-green-dark text-center drop-shadow-md mb-6"
      >
        Parent Dashboard
      </motion.h1>

      <div className="w-full max-w-2xl mx-auto space-y-6">
        {/* No data message */}
        {totalQuestionsAnswered === 0 && (
          <motion.div
            variants={itemVariants}
            className="bg-dino-cream rounded-2xl p-5 shadow-md border-2 border-dino-orange/30 text-center"
          >
            <p className="text-lg font-display text-dino-brown-dark">
              No gameplay data yet!
            </p>
            <p className="text-sm font-body text-dino-brown mt-1">
              Stats will appear here after your child plays some levels.
            </p>
          </motion.div>
        )}

        {/* Overall Stats */}
        <motion.div
          variants={itemVariants}
          className="bg-dino-cream rounded-2xl p-5 shadow-md border-2 border-dino-green/20"
        >
          <h2 className="text-xl font-display text-dino-green-dark mb-4">
            Overall Stats
          </h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-3xl font-display text-dino-green">
                {totalQuestionsAnswered}
              </p>
              <p className="text-sm font-body text-dino-brown">Questions</p>
            </div>
            <div>
              <p className="text-3xl font-display text-dino-green">
                {overallAccuracy}%
              </p>
              <p className="text-sm font-body text-dino-brown">Accuracy</p>
            </div>
            <div>
              <p className="text-3xl font-display text-dino-green">
                {formatTime(totalPlayTimeMinutes)}
              </p>
              <p className="text-sm font-body text-dino-brown">Play Time</p>
            </div>
          </div>
        </motion.div>

        {/* Per-World Accuracy */}
        <motion.div
          variants={itemVariants}
          className="bg-dino-cream rounded-2xl p-5 shadow-md border-2 border-dino-green/20"
        >
          <h2 className="text-xl font-display text-dino-green-dark mb-4">
            World Accuracy
          </h2>
          <div className="space-y-3">
            {worlds.map((world) => {
              const wData = worldAccuracy[world.id]
              const pct =
                wData && wData.total > 0
                  ? Math.round((wData.correct / wData.total) * 100)
                  : null

              return (
                <div key={world.id} className="flex items-center gap-3">
                  <span className="text-2xl">{world.emoji}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="font-display text-base text-dino-brown-dark">
                        {world.name}
                      </span>
                      <span className="font-display text-sm text-dino-green">
                        {pct !== null ? `${pct}%` : 'Not started'}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-white rounded-full border border-gray-200 overflow-hidden">
                      <motion.div
                        className="h-full bg-dino-green rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: pct !== null ? `${pct}%` : '0%' }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Per-Concept Accuracy */}
        <motion.div
          variants={itemVariants}
          className="bg-dino-cream rounded-2xl p-5 shadow-md border-2 border-dino-green/20"
        >
          <h2 className="text-xl font-display text-dino-green-dark mb-4">
            Concept Accuracy
          </h2>
          <div className="space-y-3">
            {Object.entries(concepts).map(([conceptId, conceptData]) => {
              const stats = conceptAccuracy[conceptId] || {
                correct: 0,
                total: 0,
              }
              const pct =
                stats.total > 0
                  ? Math.round((stats.correct / stats.total) * 100)
                  : null

              return (
                <div key={conceptId}>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-display text-base text-dino-brown-dark">
                      {conceptData.name}
                    </span>
                    <span className="font-display text-sm text-dino-green">
                      {pct !== null
                        ? `${pct}% (${stats.correct}/${stats.total})`
                        : 'Not started'}
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-white rounded-full border border-gray-200 overflow-hidden">
                    <motion.div
                      className="h-full bg-dino-orange rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: pct !== null ? `${pct}%` : '0%' }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Levels Completed Per World */}
        <motion.div
          variants={itemVariants}
          className="bg-dino-cream rounded-2xl p-5 shadow-md border-2 border-dino-green/20"
        >
          <h2 className="text-xl font-display text-dino-green-dark mb-4">
            Levels Completed
          </h2>
          <div className="space-y-3">
            {worlds.map((world) => {
              const worldProgress = progressWorlds[world.id]
              const levels = worldProgress?.levels || {}
              const completedCount = Object.values(levels).filter(
                (l) => l.completed
              ).length
              const totalStars = Object.values(levels).reduce(
                (sum, l) => sum + (l.stars || 0),
                0
              )

              return (
                <div
                  key={world.id}
                  className="flex items-center justify-between bg-white/50 rounded-xl px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{world.emoji}</span>
                    <span className="font-display text-base text-dino-brown-dark">
                      {world.name}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-base text-dino-green">
                      {completedCount} / {world.totalLevels}
                    </p>
                    <p className="font-body text-xs text-dino-brown">
                      {totalStars} stars
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Bottom spacer for scrolling */}
        <div className="h-4" />
      </div>
    </motion.div>
  )
}

export default ParentDashboard

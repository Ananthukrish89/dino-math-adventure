import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import useGameplayStore from '../../stores/useGameplayStore'
import useGameProgressStore from '../../stores/useGameProgressStore'
import { calculateStars } from '../../utils/scoring'
import { getWorldById } from '../../data/worlds'
import { getDinoByWorld } from '../../data/dinosaurs'
import StarsDisplay from '../ui/StarsDisplay'
import DinoCharacter from '../ui/DinoCharacter'
import Button from '../ui/Button'
import useAudio from '../../hooks/useAudio'

function LevelComplete() {
  const { worldId, level } = useParams()
  const levelNum = parseInt(level, 10)
  const navigate = useNavigate()

  const hearts = useGameplayStore((s) => s.hearts)
  const completeLevel = useGameProgressStore((s) => s.completeLevel)
  const collectDino = useGameProgressStore((s) => s.collectDino)
  const checkAndUnlockWorlds = useGameProgressStore((s) => s.checkAndUnlockWorlds)

  const { playSfx } = useAudio()

  const [stars, setStars] = useState(0)
  const [showDinoUnlock, setShowDinoUnlock] = useState(false)
  const [saved, setSaved] = useState(false)

  const worldData = getWorldById(worldId)
  const isBossLevel = levelNum === 8
  const unlockableDino = isBossLevel ? getDinoByWorld(worldId) : null

  // Play level-complete SFX on mount
  useEffect(() => {
    playSfx('level-complete')
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Save progress once
  useEffect(() => {
    if (saved) return
    const earnedStars = calculateStars(hearts)
    setStars(earnedStars)

    completeLevel(worldId, levelNum, earnedStars)
    checkAndUnlockWorlds()

    if (isBossLevel && unlockableDino) {
      collectDino(unlockableDino.id)
      setTimeout(() => {
        setShowDinoUnlock(true)
        playSfx('dino-unlock')
      }, 1500)
    }

    setSaved(true)
  }, [saved, hearts, worldId, levelNum, completeLevel, checkAndUnlockWorlds, collectDino, isBossLevel, unlockableDino, playSfx])

  const nextLevel = levelNum < 8 ? levelNum + 1 : null

  return (
    <motion.div
      initial={{ opacity: 0, x: '60%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '-40%' }}
      transition={{
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      }}
      className="flex flex-col items-center justify-center h-full p-6 text-center"
    >
      {/* Dino celebrating */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 120, delay: 0.2 }}
      >
        <DinoCharacter
          dinoId="baby-trex"
          expression="celebrating"
          className="w-28 h-28"
        />
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-4xl font-display text-dino-green-dark mt-4 mb-2"
      >
        {isBossLevel ? 'Boss Defeated!' : 'Level Complete!'}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-lg font-body text-dino-brown mb-4"
      >
        {worldData?.name} - Level {levelNum}
      </motion.p>

      {/* Stars */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.8 }}
      >
        <StarsDisplay stars={stars} className="mb-6" />
      </motion.div>

      {/* Dino unlock for boss levels */}
      {showDinoUnlock && unlockableDino && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="bg-dino-yellow/20 rounded-3xl p-4 mb-4 border-2 border-dino-yellow"
        >
          <p className="text-xl font-display text-dino-orange mb-2">
            New Dinosaur Unlocked!
          </p>
          <DinoCharacter
            dinoId={unlockableDino.id}
            expression="celebrating"
            className="w-20 h-20 mx-auto mb-2"
          />
          <p className="text-lg font-display text-dino-brown-dark">
            {unlockableDino.name}
          </p>
          <p className="text-sm font-body text-dino-brown mt-1 max-w-xs">
            {unlockableDino.funFact}
          </p>
        </motion.div>
      )}

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="flex gap-3 mt-4"
      >
        {nextLevel && (
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate(`/play/${worldId}/${nextLevel}`)}
          >
            Next Level
          </Button>
        )}
        <Button
          variant="secondary"
          size="lg"
          onClick={() => navigate(`/play/${worldId}/${levelNum}`)}
        >
          Replay
        </Button>
        <Button
          variant="secondary"
          size="lg"
          onClick={() => navigate(`/worlds/${worldId}`)}
        >
          Back to Map
        </Button>
      </motion.div>
    </motion.div>
  )
}

export default LevelComplete

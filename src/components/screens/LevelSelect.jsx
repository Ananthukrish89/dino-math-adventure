import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import useGameProgressStore from '../../stores/useGameProgressStore'
import { getWorldById } from '../../data/worlds'
import StarIcon from '../../assets/ui/StarIcon'
import LockIcon from '../../assets/ui/LockIcon'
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
  hidden: { y: 30, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
}

const TOTAL_LEVELS = 8

function LevelSelect() {
  const { worldId } = useParams()
  const navigate = useNavigate()
  const worldData = getWorldById(worldId)
  const worldProgress = useGameProgressStore((s) => s.worlds[worldId])
  const isLevelUnlocked = useGameProgressStore((s) => s.isLevelUnlocked)

  if (!worldData) {
    return (
      <motion.div
        initial={{ opacity: 0, x: '60%' }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: '-40%' }}
        transition={{
          x: { type: 'spring', stiffness: 300, damping: 30 },
          opacity: { duration: 0.2 },
        }}
        className="flex flex-col items-center justify-center h-full"
      >
        <h1 className="text-3xl font-display text-dino-brown-dark">
          World not found
        </h1>
        <Button
          variant="secondary"
          size="md"
          onClick={() => navigate('/worlds')}
          className="mt-4"
        >
          &larr; Back to Worlds
        </Button>
      </motion.div>
    )
  }

  const levels = worldProgress?.levels || {}

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      className="flex flex-col items-center h-full px-4 py-6 overflow-y-auto"
    >
      {/* Back button */}
      <motion.div variants={itemVariants} className="self-start mb-4">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate('/worlds')}
        >
          &larr; Back
        </Button>
      </motion.div>

      {/* World title */}
      <motion.h1
        variants={itemVariants}
        className="text-3xl md:text-4xl font-display text-dino-green-dark text-center drop-shadow-md mb-2"
      >
        {worldData.emoji} {worldData.name}
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="text-base md:text-lg font-body text-dino-brown mb-6 text-center"
      >
        {worldData.description}
      </motion.p>

      {/* Level grid: 2 rows of 4 */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-4 gap-3 md:gap-4 w-full max-w-lg"
      >
        {Array.from({ length: TOTAL_LEVELS }, (_, i) => {
          const level = i + 1
          const unlocked = isLevelUnlocked(worldId, level)
          const levelData = levels[level]
          const stars = levelData?.stars || 0
          const isBoss = level === TOTAL_LEVELS

          return (
            <motion.button
              key={level}
              variants={itemVariants}
              whileHover={unlocked ? { scale: 1.08 } : {}}
              whileTap={unlocked ? { scale: 0.92 } : {}}
              onClick={() => {
                if (unlocked) navigate(`/play/${worldId}/${level}`)
              }}
              disabled={!unlocked}
              className={`
                relative flex flex-col items-center justify-center
                rounded-2xl min-h-[80px] md:min-h-[100px] p-2
                font-display select-none transition-all duration-200
                ${
                  isBoss
                    ? unlocked
                      ? 'bg-dino-yellow border-4 border-dino-orange shadow-lg col-span-2'
                      : 'bg-gray-200 border-4 border-gray-300 opacity-50 cursor-not-allowed col-span-2'
                    : unlocked
                      ? 'bg-dino-cream border-3 border-dino-green shadow-md cursor-pointer'
                      : 'bg-gray-200 border-3 border-gray-300 opacity-50 cursor-not-allowed'
                }
              `}
            >
              {/* Lock overlay */}
              {!unlocked && (
                <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                  <LockIcon className="w-8 h-8 opacity-50" />
                </div>
              )}

              {/* Level content (visible when unlocked) */}
              {unlocked && (
                <>
                  {/* Boss label */}
                  {isBoss && (
                    <span className="text-xs md:text-sm font-bold text-dino-orange uppercase tracking-wide mb-1">
                      BOSS
                    </span>
                  )}

                  {/* Level number */}
                  <span
                    className={`font-bold ${
                      isBoss
                        ? 'text-2xl md:text-3xl text-dino-brown-dark'
                        : 'text-xl md:text-2xl text-dino-green-dark'
                    }`}
                  >
                    {level}
                  </span>

                  {/* Stars */}
                  <div className="flex gap-0.5 mt-1">
                    {[1, 2, 3].map((s) => (
                      <StarIcon
                        key={s}
                        filled={stars >= s}
                        className="w-4 h-4 md:w-5 md:h-5"
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Level number shown dimmed when locked */}
              {!unlocked && (
                <span className="text-lg text-gray-400 font-bold mt-6">
                  {level}
                </span>
              )}
            </motion.button>
          )
        })}
      </motion.div>
    </motion.div>
  )
}

export default LevelSelect

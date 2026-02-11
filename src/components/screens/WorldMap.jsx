import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useGameProgressStore from '../../stores/useGameProgressStore'
import worlds from '../../data/worlds'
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
      staggerChildren: 0.12,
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

const cardVariants = {
  hidden: { y: 40, opacity: 0, scale: 0.9 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
}

const comingSoonWorlds = [
  { name: 'Fraction Falls', emoji: '?' },
  { name: 'Multiplication Marsh', emoji: '?' },
  { name: 'Division Den', emoji: '?' },
]

function WorldMap() {
  const navigate = useNavigate()
  const isWorldUnlocked = useGameProgressStore((s) => s.isWorldUnlocked)

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      className="flex flex-col items-center h-full px-4 py-6 overflow-y-auto"
    >
      {/* Back button */}
      <motion.div variants={cardVariants} className="self-start mb-4">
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
        variants={cardVariants}
        className="text-4xl md:text-5xl font-display text-dino-green-dark text-center drop-shadow-md mb-6"
      >
        Choose Your World!
      </motion.h1>

      {/* Phase 1 world cards */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-3 gap-4 w-full max-w-2xl mb-8"
      >
        {worlds.map((world) => {
          const unlocked = isWorldUnlocked(world.id)

          return (
            <motion.button
              key={world.id}
              variants={cardVariants}
              whileHover={unlocked ? { scale: 1.05 } : {}}
              whileTap={unlocked ? { scale: 0.95 } : {}}
              onClick={() => {
                if (unlocked) navigate(`/worlds/${world.id}`)
              }}
              disabled={!unlocked}
              className={`
                relative flex flex-col items-center justify-center
                rounded-3xl p-4 min-h-[140px] md:min-h-[180px]
                font-display text-center cursor-pointer select-none
                transition-colors duration-200
                ${
                  unlocked
                    ? 'bg-dino-cream border-4 border-dino-green shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 border-4 border-gray-300 opacity-60 cursor-not-allowed'
                }
              `}
            >
              {/* World emoji */}
              <span className="text-4xl md:text-5xl mb-2">
                {unlocked ? world.emoji : ''}
              </span>

              {/* World name */}
              <span
                className={`text-base md:text-lg font-bold leading-tight ${
                  unlocked ? 'text-dino-brown-dark' : 'text-gray-400'
                }`}
              >
                {world.name}
              </span>

              {/* Lock overlay for locked worlds */}
              {!unlocked && (
                <div className="absolute inset-0 flex items-center justify-center rounded-3xl">
                  <LockIcon className="w-12 h-12 opacity-60" />
                </div>
              )}
            </motion.button>
          )
        })}
      </motion.div>

      {/* Phase 2 coming soon cards */}
      <motion.h2
        variants={cardVariants}
        className="text-2xl font-display text-dino-brown mb-4"
      >
        Coming Soon
      </motion.h2>

      <motion.div
        variants={containerVariants}
        className="grid grid-cols-3 gap-4 w-full max-w-2xl"
      >
        {comingSoonWorlds.map((world, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="flex flex-col items-center justify-center
              rounded-3xl p-4 min-h-[140px] md:min-h-[180px]
              bg-gray-200 border-4 border-dashed border-gray-300
              select-none"
          >
            <span className="text-4xl md:text-5xl mb-2 text-gray-400">?</span>
            <span className="text-sm md:text-base font-display text-gray-400">
              Coming Soon
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default WorldMap

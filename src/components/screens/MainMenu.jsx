import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useGameProgressStore from '../../stores/useGameProgressStore'
import DinoCharacter from '../ui/DinoCharacter'
import Button from '../ui/Button'
import useAudio from '../../hooks/useAudio'

const containerVariants = {
  hidden: { opacity: 0, x: '60%' },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
      staggerChildren: 0.1,
      delayChildren: 0.3,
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
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
}

function MainMenu() {
  const navigate = useNavigate()
  const tutorialCompleted = useGameProgressStore((s) => s.tutorialCompleted)
  const { playMusic } = useAudio()

  // Play menu music on mount
  useEffect(() => {
    playMusic('menu')
  }, [playMusic])

  const handlePlay = () => {
    if (tutorialCompleted) {
      navigate('/worlds')
    } else {
      navigate('/tutorial')
    }
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
      className="flex flex-col items-center justify-center h-full px-4 py-6"
    >
      {/* Title */}
      <motion.h1
        variants={itemVariants}
        className="text-4xl md:text-5xl font-display text-dino-green-dark text-center drop-shadow-md"
      >
        Dino Math Adventure
      </motion.h1>

      {/* Dino character */}
      <motion.div variants={itemVariants} className="my-6">
        <DinoCharacter
          dinoId="baby-trex"
          expression="happy"
          className="w-32 h-32 md:w-40 md:h-40"
        />
      </motion.div>

      {/* Button grid */}
      <motion.div
        variants={containerVariants}
        className="flex flex-col gap-3 w-full max-w-xs"
      >
        <motion.div variants={itemVariants}>
          <Button
            variant="primary"
            size="lg"
            onClick={handlePlay}
            className="w-full text-2xl"
          >
            Play!
          </Button>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/park')}
            className="w-full"
          >
            Dino Park
          </Button>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/album')}
            className="w-full"
          >
            Dino Album
          </Button>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/settings')}
            className="w-full"
          >
            Settings
          </Button>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/parent')}
            className="w-full"
          >
            Parent Dashboard
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default MainMenu

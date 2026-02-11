import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useSettingsStore from '../../stores/useSettingsStore'
import useStatsStore from '../../stores/useStatsStore'
import useGameProgressStore from '../../stores/useGameProgressStore'
import Button from '../ui/Button'

const containerVariants = {
  hidden: { opacity: 0, x: '60%' },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
      staggerChildren: 0.1,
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

function Toggle({ enabled, onToggle, label }) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center justify-between w-full cursor-pointer select-none"
      type="button"
    >
      <span className="font-display text-lg text-dino-brown-dark">{label}</span>
      <motion.div
        className={`
          relative w-16 h-9 rounded-full p-1
          transition-colors duration-200
          ${enabled ? 'bg-dino-green' : 'bg-gray-300'}
        `}
        layout
      >
        <motion.div
          className="w-7 h-7 rounded-full bg-white shadow-md"
          layout
          animate={{ x: enabled ? 28 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </motion.div>
    </button>
  )
}

function Settings() {
  const navigate = useNavigate()

  const musicOn = useSettingsStore((s) => s.musicOn)
  const sfxOn = useSettingsStore((s) => s.sfxOn)
  const toggleMusic = useSettingsStore((s) => s.toggleMusic)
  const toggleSfx = useSettingsStore((s) => s.toggleSfx)
  const resetSettings = useSettingsStore((s) => s.resetSettings)

  const resetStats = useStatsStore((s) => s.resetStats)
  const resetProgress = useGameProgressStore((s) => s.resetProgress)

  const [showResetConfirm, setShowResetConfirm] = useState(false)

  const handleResetProgress = () => {
    resetProgress()
    resetStats()
    resetSettings()
    setShowResetConfirm(false)
    navigate('/')
  }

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
          onClick={() => navigate('/menu')}
        >
          &larr; Back
        </Button>
      </motion.div>

      {/* Title */}
      <motion.h1
        variants={itemVariants}
        className="text-3xl md:text-4xl font-display text-dino-green-dark text-center drop-shadow-md mb-8"
      >
        Settings
      </motion.h1>

      <div className="w-full max-w-sm space-y-6">
        {/* Music Toggle */}
        <motion.div
          variants={itemVariants}
          className="bg-dino-cream rounded-2xl p-5 shadow-md border-2 border-dino-green/20"
        >
          <Toggle
            enabled={musicOn}
            onToggle={toggleMusic}
            label="Music"
          />
        </motion.div>

        {/* Sound Effects Toggle */}
        <motion.div
          variants={itemVariants}
          className="bg-dino-cream rounded-2xl p-5 shadow-md border-2 border-dino-green/20"
        >
          <Toggle
            enabled={sfxOn}
            onToggle={toggleSfx}
            label="Sound Effects"
          />
        </motion.div>

        {/* Replay Tutorial */}
        <motion.div variants={itemVariants}>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/tutorial')}
            className="w-full"
          >
            Replay Tutorial
          </Button>
        </motion.div>

        {/* Reset Progress */}
        <motion.div variants={itemVariants}>
          <Button
            variant="danger"
            size="lg"
            onClick={() => setShowResetConfirm(true)}
            className="w-full"
          >
            Reset All Progress
          </Button>
        </motion.div>
      </div>

      {/* Reset Confirmation Dialog */}
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="bg-dino-cream rounded-3xl p-6 mx-4 max-w-sm w-full shadow-xl border-4 border-dino-pink"
            >
              <h2 className="text-2xl font-display text-dino-brown-dark text-center mb-3">
                Are you sure?
              </h2>
              <p className="text-base font-body text-dino-brown text-center mb-6">
                This will erase all progress, stats, collected dinosaurs, and
                settings. This cannot be undone!
              </p>
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  size="md"
                  onClick={handleResetProgress}
                  className="flex-1"
                >
                  Reset
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default Settings

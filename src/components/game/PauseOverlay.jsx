import { motion, AnimatePresence } from 'framer-motion'
import Button from '../ui/Button'
import DinoCharacter from '../ui/DinoCharacter'

function PauseOverlay({ show, onContinue, onExit }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/40"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-dino-cream rounded-3xl p-8 shadow-2xl flex flex-col items-center gap-4 max-w-xs"
          >
            <DinoCharacter
              dinoId="baby-trex"
              expression="surprised"
              className="w-20 h-20"
            />
            <h2 className="text-2xl font-display text-dino-brown-dark text-center">
              Are you sure you want to leave?
            </h2>
            <div className="flex gap-3 mt-2">
              <Button variant="primary" size="lg" onClick={onContinue}>
                Continue
              </Button>
              <Button variant="danger" size="lg" onClick={onExit}>
                Exit
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PauseOverlay

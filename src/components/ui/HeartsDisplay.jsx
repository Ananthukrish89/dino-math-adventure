import { motion, AnimatePresence } from 'framer-motion'
import HeartIcon from '../../assets/ui/HeartIcon'

const TOTAL_HEARTS = 3

function HeartsDisplay({ heartsRemaining = 3, className = '' }) {
  return (
    <div className={`flex gap-1.5 ${className}`}>
      {Array.from({ length: TOTAL_HEARTS }, (_, i) => {
        const isFilled = i < heartsRemaining

        return (
          <AnimatePresence key={i} mode="wait">
            {isFilled ? (
              <motion.div
                key={`filled-${i}`}
                initial={{ scale: 1 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <HeartIcon filled className="w-8 h-8" />
              </motion.div>
            ) : (
              <motion.div
                key={`empty-${i}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <HeartIcon filled={false} className="w-8 h-8" />
              </motion.div>
            )}
          </AnimatePresence>
        )
      })}
    </div>
  )
}

export default HeartsDisplay

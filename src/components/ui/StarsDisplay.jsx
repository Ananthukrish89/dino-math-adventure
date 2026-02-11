import { motion } from 'framer-motion'
import StarIcon from '../../assets/ui/StarIcon'

const TOTAL_STARS = 3

function StarsDisplay({ stars = 0, className = '' }) {
  return (
    <div className={`flex gap-1.5 ${className}`}>
      {Array.from({ length: TOTAL_STARS }, (_, i) => {
        const isFilled = i < stars

        return (
          <motion.div
            key={i}
            initial={false}
            animate={
              isFilled
                ? { scale: [1, 1.4, 1], rotate: [0, 15, -15, 0] }
                : { scale: 1, rotate: 0 }
            }
            transition={
              isFilled
                ? { duration: 0.5, ease: 'easeOut' }
                : { duration: 0.2 }
            }
          >
            <StarIcon filled={isFilled} className="w-8 h-8" />
          </motion.div>
        )
      })}
    </div>
  )
}

export default StarsDisplay

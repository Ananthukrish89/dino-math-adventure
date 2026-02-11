import { motion } from 'framer-motion'

function ProgressBar({ current = 0, total = 5, className = '' }) {
  const percentage = total > 0 ? (current / total) * 100 : 0

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      {/* Dot indicators */}
      <div className="flex gap-2">
        {Array.from({ length: total }, (_, i) => {
          const isCompleted = i < current
          const isCurrent = i === current

          return (
            <motion.div
              key={i}
              className={`
                w-4 h-4 rounded-full border-2
                ${isCompleted
                  ? 'bg-dino-green border-dino-green-dark'
                  : isCurrent
                    ? 'bg-dino-yellow border-dino-orange'
                    : 'bg-white border-gray-300'
                }
              `}
              initial={false}
              animate={
                isCompleted
                  ? { scale: [1, 1.2, 1] }
                  : isCurrent
                    ? { scale: [1, 1.15, 1] }
                    : { scale: 1 }
              }
              transition={
                isCompleted || isCurrent
                  ? { duration: 0.3, ease: 'easeOut' }
                  : { duration: 0.2 }
              }
            />
          )
        })}
      </div>

      {/* Progress bar */}
      <div className="w-full h-3 bg-white rounded-full border border-gray-200 overflow-hidden">
        <motion.div
          className="h-full bg-dino-green rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      {/* Label */}
      <span className="text-sm font-body text-dino-brown">
        {current} / {total}
      </span>
    </div>
  )
}

export default ProgressBar

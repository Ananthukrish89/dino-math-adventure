import { motion } from 'framer-motion'

function LoadingScreen({ className = '' }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center bg-dino-cream ${className}`}
    >
      {/* Animated dino placeholder */}
      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [0, -5, 5, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="mb-6"
      >
        {/* Simple dino silhouette */}
        <svg
          viewBox="0 0 80 80"
          xmlns="http://www.w3.org/2000/svg"
          className="w-24 h-24"
        >
          {/* Body */}
          <ellipse cx="35" cy="50" rx="22" ry="16" fill="#4a7c59" opacity="0.7" />
          {/* Head */}
          <ellipse cx="50" cy="32" rx="15" ry="12" fill="#4a7c59" opacity="0.7" />
          {/* Eye */}
          <circle cx="55" cy="29" r="3" fill="#222" opacity="0.5" />
          <circle cx="56" cy="28" r="1" fill="white" opacity="0.5" />
          {/* Smile */}
          <path
            d="M50 36 Q55 40 60 36"
            fill="none"
            stroke="#222"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.5"
          />
          {/* Legs */}
          <rect x="24" y="62" width="8" height="12" rx="3" fill="#4a7c59" opacity="0.7" />
          <rect x="40" y="62" width="8" height="12" rx="3" fill="#4a7c59" opacity="0.7" />
          {/* Tail */}
          <path d="M14 48 Q8 42 12 36" fill="none" stroke="#4a7c59" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        </svg>
      </motion.div>

      {/* Loading text */}
      <motion.p
        className="text-2xl font-display text-dino-brown"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        Loading...
      </motion.p>

      {/* Animated dots bar */}
      <div className="flex gap-2 mt-4">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full bg-dino-green"
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default LoadingScreen

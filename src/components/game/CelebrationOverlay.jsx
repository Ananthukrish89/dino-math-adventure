import { motion, AnimatePresence } from 'framer-motion'
import { useMemo } from 'react'

const DINO_COLORS = ['#4a7c59', '#f5923e', '#f9d74c', '#5bb8e8', '#f0a0a0']

function Star({ delay, x, y, color }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 1, x, y }}
      animate={{
        scale: [0, 1.5, 0],
        opacity: [1, 1, 0],
        y: y - 60,
      }}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
      className="absolute text-2xl pointer-events-none"
      style={{ color }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 0l2.35 7.24H20l-6.18 4.49L16.18 20 10 15.51 3.82 20l2.36-8.27L0 7.24h7.65z" />
      </svg>
    </motion.div>
  )
}

function Circle({ delay, x, y, color, size }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 1, x, y }}
      animate={{
        scale: [0, 1.2, 0],
        opacity: [1, 0.8, 0],
        y: y - 50,
      }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className="absolute pointer-events-none"
    >
      <svg width={size} height={size} viewBox="0 0 16 16">
        <circle cx="8" cy="8" r="8" fill={color} />
      </svg>
    </motion.div>
  )
}

function Triangle({ delay, x, y, color, rotation }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 1, x, y, rotate: 0 }}
      animate={{
        scale: [0, 1.3, 0],
        opacity: [1, 0.9, 0],
        y: y - 55,
        rotate: rotation,
      }}
      transition={{ duration: 0.75, delay, ease: 'easeOut' }}
      className="absolute pointer-events-none"
    >
      <svg width="16" height="16" viewBox="0 0 16 16">
        <polygon points="8,0 16,16 0,16" fill={color} />
      </svg>
    </motion.div>
  )
}

function ConfettiPiece({ delay, x, startY, color, width, height, rotation }) {
  return (
    <motion.div
      initial={{ opacity: 1, x, y: startY, rotate: 0, scale: 1 }}
      animate={{
        opacity: [1, 1, 0],
        y: startY + 200,
        rotate: rotation,
        scale: [1, 0.8],
      }}
      transition={{ duration: 0.9, delay, ease: 'easeIn' }}
      className="absolute pointer-events-none"
    >
      <svg width={width} height={height}>
        <rect width={width} height={height} rx="1" fill={color} />
      </svg>
    </motion.div>
  )
}

function CelebrationOverlay({ show, onComplete }) {
  // Pre-generate random particle data so it stays stable during the animation
  const particles = useMemo(() => {
    // Burst particles (stars, circles, triangles in a ring)
    const burstCount = 12
    const burst = Array.from({ length: burstCount }, (_, i) => {
      const angle = (i / burstCount) * Math.PI * 2
      const radius = 70 + Math.random() * 30
      const type = i % 3 // 0=star, 1=circle, 2=triangle
      return {
        type,
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        delay: i * 0.03,
        color: DINO_COLORS[i % DINO_COLORS.length],
        size: 10 + Math.random() * 8,
        rotation: Math.random() * 360,
      }
    })

    // Confetti rain pieces
    const confettiCount = 16
    const confetti = Array.from({ length: confettiCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 280,
      startY: -80 - Math.random() * 40,
      color: DINO_COLORS[i % DINO_COLORS.length],
      width: 4 + Math.random() * 4,
      height: 8 + Math.random() * 6,
      delay: Math.random() * 0.15,
      rotation: 180 + Math.random() * 360,
    }))

    return { burst, confetti }
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-40"
        >
          {/* Burst particles — mix of stars, circles, triangles */}
          {particles.burst.map((p, i) => {
            if (p.type === 0) {
              return (
                <Star
                  key={`burst-${i}`}
                  delay={p.delay}
                  x={p.x}
                  y={p.y}
                  color={p.color}
                />
              )
            }
            if (p.type === 1) {
              return (
                <Circle
                  key={`burst-${i}`}
                  delay={p.delay}
                  x={p.x}
                  y={p.y}
                  color={p.color}
                  size={p.size}
                />
              )
            }
            return (
              <Triangle
                key={`burst-${i}`}
                delay={p.delay}
                x={p.x}
                y={p.y}
                color={p.color}
                rotation={p.rotation}
              />
            )
          })}

          {/* Confetti rain — small colored rectangles falling from top */}
          {particles.confetti.map((c, i) => (
            <ConfettiPiece
              key={`confetti-${i}`}
              delay={c.delay}
              x={c.x}
              startY={c.startY}
              color={c.color}
              width={c.width}
              height={c.height}
              rotation={c.rotation}
            />
          ))}

          {/* Center flash */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 0] }}
            transition={{ duration: 0.6 }}
            className="w-24 h-24 rounded-full bg-dino-yellow/30"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CelebrationOverlay

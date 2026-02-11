import { useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import DinoCharacter from '../ui/DinoCharacter'

function SplashScreen() {
  const navigate = useNavigate()

  const goToMenu = useCallback(() => {
    navigate('/menu')
  }, [navigate])

  useEffect(() => {
    const timer = setTimeout(goToMenu, 3000)
    return () => clearTimeout(timer)
  }, [goToMenu])

  return (
    <motion.div
      initial={{ opacity: 0, x: '60%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '-40%' }}
      transition={{
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      }}
      className="flex flex-col items-center justify-center h-full bg-dino-bg cursor-pointer select-none"
      onClick={goToMenu}
    >
      {/* Animated title */}
      <motion.h1
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.2 }}
        className="text-5xl md:text-6xl font-display text-dino-green-dark text-center leading-tight drop-shadow-md"
      >
        Dino Math
        <br />
        Adventure
      </motion.h1>

      {/* Dino character scales up */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 12, delay: 0.6 }}
        className="mt-8"
      >
        <DinoCharacter
          dinoId="baby-trex"
          expression="celebrating"
          className="w-40 h-40 md:w-52 md:h-52"
        />
      </motion.div>

      {/* Tap to start hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.5, 1] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="mt-10 text-xl font-body text-dino-brown"
      >
        Tap anywhere to start!
      </motion.p>
    </motion.div>
  )
}

export default SplashScreen

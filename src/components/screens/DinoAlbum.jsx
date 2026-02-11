import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useGameProgressStore from '../../stores/useGameProgressStore'
import dinosaurs from '../../data/dinosaurs'
import DinoCharacter from '../ui/DinoCharacter'
import Button from '../ui/Button'

const containerVariants = {
  hidden: { opacity: 0, x: '60%' },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
      staggerChildren: 0.15,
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
  hidden: { y: 40, opacity: 0, scale: 0.8 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
}

function DinoAlbum() {
  const navigate = useNavigate()
  const dinosCollected = useGameProgressStore((s) => s.dinosCollected)
  const [selectedDino, setSelectedDino] = useState(null)

  const handleDinoClick = (dino) => {
    if (dinosCollected.includes(dino.id)) {
      setSelectedDino(dino)
    }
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
        className="text-4xl md:text-5xl font-display text-dino-green-dark text-center drop-shadow-md mb-2"
      >
        Dino Album
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="text-lg font-body text-dino-brown mb-6"
      >
        {dinosCollected.length} of {dinosaurs.length} collected
      </motion.p>

      {/* Dino grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-3 gap-4 md:gap-6 w-full max-w-lg"
      >
        {dinosaurs.map((dino) => {
          const isCollected = dinosCollected.includes(dino.id)

          return (
            <motion.button
              key={dino.id}
              variants={itemVariants}
              whileHover={isCollected ? { scale: 1.08 } : {}}
              whileTap={isCollected ? { scale: 0.95 } : {}}
              onClick={() => handleDinoClick(dino)}
              className={`
                flex flex-col items-center justify-center
                rounded-3xl p-4 min-h-[160px] md:min-h-[200px]
                font-display text-center cursor-pointer select-none
                transition-colors duration-200
                ${
                  isCollected
                    ? 'bg-dino-cream border-4 border-dino-green shadow-lg hover:shadow-xl'
                    : 'bg-gray-200 border-4 border-gray-300'
                }
              `}
            >
              {isCollected ? (
                <>
                  <DinoCharacter
                    dinoId={dino.id}
                    expression="happy"
                    className="w-20 h-20 md:w-24 md:h-24 mb-2"
                  />
                  <span className="text-base md:text-lg font-bold text-dino-brown-dark leading-tight">
                    {dino.name}
                  </span>
                </>
              ) : (
                <>
                  {/* Gray silhouette */}
                  <div className="w-20 h-20 md:w-24 md:h-24 mb-2 opacity-30 grayscale">
                    <DinoCharacter
                      dinoId={dino.id}
                      expression="happy"
                      className="w-full h-full"
                    />
                  </div>
                  <span className="text-base md:text-lg font-bold text-gray-400 leading-tight">
                    ???
                  </span>
                </>
              )}
            </motion.button>
          )
        })}
      </motion.div>

      {/* Fun fact modal */}
      <AnimatePresence>
        {selectedDino && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            onClick={() => setSelectedDino(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Modal content */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-dino-cream rounded-3xl p-6 md:p-8 max-w-sm w-full shadow-2xl border-4 border-dino-green z-10"
            >
              <div className="flex flex-col items-center gap-4">
                <DinoCharacter
                  dinoId={selectedDino.id}
                  expression="celebrating"
                  className="w-28 h-28 md:w-32 md:h-32"
                />

                <h2 className="text-2xl md:text-3xl font-display text-dino-green-dark">
                  {selectedDino.name}
                </h2>

                <p className="text-lg text-dino-brown text-center leading-relaxed">
                  {selectedDino.funFact}
                </p>

                <Button
                  variant="primary"
                  size="md"
                  onClick={() => setSelectedDino(null)}
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default DinoAlbum

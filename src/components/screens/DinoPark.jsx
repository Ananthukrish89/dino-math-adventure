import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useGameProgressStore from '../../stores/useGameProgressStore'
import { getDinoById } from '../../data/dinosaurs'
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
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
}

/* ── SVG Park Decorations ────────────────────────────── */
function ParkDecorations() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 160 90"
      preserveAspectRatio="none"
    >
      {/* Tree 1 - left side */}
      <rect x="12" y="32" width="3" height="14" fill="#5a4530" rx="1" />
      <circle cx="13.5" cy="28" r="8" fill="#4a7c59" />
      <circle cx="10" cy="30" r="6" fill="#6db37e" />
      <circle cx="17" cy="31" r="5" fill="#3d6b4a" />

      {/* Tree 2 - right side */}
      <rect x="138" y="20" width="3" height="16" fill="#5a4530" rx="1" />
      <circle cx="139.5" cy="16" r="9" fill="#4a7c59" />
      <circle cx="135" cy="19" r="6" fill="#6db37e" />
      <circle cx="144" cy="18" r="5.5" fill="#3d6b4a" />

      {/* Small bush - bottom left */}
      <ellipse cx="28" cy="78" rx="8" ry="5" fill="#6db37e" />
      <ellipse cx="24" cy="79" rx="5" ry="3.5" fill="#4a7c59" />

      {/* Small bush - right */}
      <ellipse cx="125" cy="72" rx="7" ry="4.5" fill="#6db37e" />
      <ellipse cx="129" cy="73" rx="5" ry="3" fill="#4a7c59" />

      {/* Rock 1 */}
      <ellipse cx="50" cy="82" rx="6" ry="3.5" fill="#9ca3af" />
      <ellipse cx="50" cy="81" rx="5" ry="2.5" fill="#b0b8c4" />

      {/* Rock 2 */}
      <ellipse cx="110" cy="55" rx="4" ry="2.5" fill="#9ca3af" />
      <ellipse cx="110" cy="54.5" rx="3" ry="1.8" fill="#b0b8c4" />

      {/* Small flowers */}
      <circle cx="70" cy="75" r="1.5" fill="#f5923e" />
      <circle cx="72" cy="77" r="1.2" fill="#f9d74c" />
      <circle cx="90" cy="65" r="1.3" fill="#f0a0a0" />
      <circle cx="35" cy="60" r="1.4" fill="#f9d74c" />
      <circle cx="100" cy="80" r="1.2" fill="#f5923e" />
    </svg>
  )
}

function DinoPark() {
  const navigate = useNavigate()
  const dinosCollected = useGameProgressStore((s) => s.dinosCollected)
  const parkLayout = useGameProgressStore((s) => s.parkLayout)
  const updateParkLayout = useGameProgressStore((s) => s.updateParkLayout)
  const parkRef = useRef(null)

  // Which dino is selected from the panel to be placed
  const [selectedDinoId, setSelectedDinoId] = useState(null)

  // Dinos that are placed in the park (from parkLayout)
  const placedDinoIds = parkLayout.map((p) => p.dinoId)

  // Dinos that are collected but not yet placed
  const unplacedDinos = dinosCollected.filter((id) => !placedDinoIds.includes(id))

  const handleParkClick = useCallback(
    (e) => {
      if (!selectedDinoId) return

      const rect = parkRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height

      // Clamp values to keep dino within bounds
      const clampedX = Math.max(0.05, Math.min(0.95, x))
      const clampedY = Math.max(0.1, Math.min(0.9, y))

      // Check if we're re-placing an existing dino or adding a new one
      const existingIndex = parkLayout.findIndex((p) => p.dinoId === selectedDinoId)
      let newLayout

      if (existingIndex >= 0) {
        // Update position of existing dino
        newLayout = parkLayout.map((p, i) =>
          i === existingIndex ? { ...p, x: clampedX, y: clampedY } : p
        )
      } else {
        // Add new dino to park
        newLayout = [...parkLayout, { dinoId: selectedDinoId, x: clampedX, y: clampedY }]
      }

      updateParkLayout(newLayout)
      setSelectedDinoId(null)
    },
    [selectedDinoId, parkLayout, updateParkLayout]
  )

  const handlePlacedDinoClick = useCallback(
    (e, dinoId) => {
      e.stopPropagation()
      // Select placed dino for repositioning
      setSelectedDinoId(dinoId)
    },
    []
  )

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
        className="text-3xl md:text-4xl font-display text-dino-green-dark text-center drop-shadow-md mb-4"
      >
        Dino Park
      </motion.h1>

      {/* Park area — 16:9 aspect ratio */}
      <motion.div
        variants={itemVariants}
        className="w-full max-w-2xl"
      >
        <div
          ref={parkRef}
          onClick={handleParkClick}
          className={`
            relative w-full aspect-video rounded-3xl overflow-hidden
            border-4 shadow-lg
            ${selectedDinoId ? 'border-dino-orange cursor-crosshair' : 'border-dino-green cursor-default'}
          `}
          style={{
            background: 'linear-gradient(180deg, #87ceeb 0%, #87ceeb 35%, #6db37e 35%, #6db37e 50%, #4a7c59 100%)',
          }}
        >
          {/* Sky clouds */}
          <div className="absolute top-[8%] left-[15%] w-16 h-6 bg-white/60 rounded-full" />
          <div className="absolute top-[12%] left-[18%] w-10 h-4 bg-white/40 rounded-full" />
          <div className="absolute top-[5%] right-[20%] w-14 h-5 bg-white/50 rounded-full" />

          {/* Park decorations */}
          <ParkDecorations />

          {/* Placed dinos */}
          {parkLayout.map((placement) => {
            const dino = getDinoById(placement.dinoId)
            if (!dino) return null

            return (
              <motion.div
                key={placement.dinoId}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`
                  absolute -translate-x-1/2 -translate-y-1/2
                  ${selectedDinoId === placement.dinoId ? 'ring-4 ring-dino-orange rounded-full' : ''}
                `}
                style={{
                  left: `${placement.x * 100}%`,
                  top: `${placement.y * 100}%`,
                }}
                onClick={(e) => handlePlacedDinoClick(e, placement.dinoId)}
              >
                <DinoCharacter
                  dinoId={placement.dinoId}
                  expression="happy"
                  className="w-12 h-12 md:w-16 md:h-16 cursor-pointer"
                />
              </motion.div>
            )
          })}

          {/* Instruction overlay when selecting */}
          {selectedDinoId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-dino-cream/90 px-4 py-1.5 rounded-full shadow-md"
            >
              <p className="text-sm md:text-base font-display text-dino-brown-dark whitespace-nowrap">
                Tap the park to place {getDinoById(selectedDinoId)?.name || 'your dino'}!
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Unplaced dinos panel */}
      {unplacedDinos.length > 0 && (
        <motion.div
          variants={itemVariants}
          className="mt-4 w-full max-w-2xl"
        >
          <p className="text-lg font-display text-dino-brown mb-2 text-center">
            Tap a dino, then tap the park to place it!
          </p>
          <div className="flex justify-center gap-4">
            {unplacedDinos.map((dinoId) => {
              const dino = getDinoById(dinoId)
              if (!dino) return null

              return (
                <motion.button
                  key={dinoId}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedDinoId(dinoId)}
                  className={`
                    flex flex-col items-center p-3 rounded-2xl
                    cursor-pointer select-none transition-colors duration-200
                    ${
                      selectedDinoId === dinoId
                        ? 'bg-dino-orange/20 border-3 border-dino-orange shadow-md'
                        : 'bg-dino-cream border-3 border-dino-green shadow'
                    }
                  `}
                >
                  <DinoCharacter
                    dinoId={dinoId}
                    expression="happy"
                    className="w-14 h-14"
                  />
                  <span className="text-sm font-display text-dino-brown-dark mt-1">
                    {dino.name}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Placed dinos — tap to reposition */}
      {placedDinoIds.length > 0 && unplacedDinos.length === 0 && (
        <motion.p
          variants={itemVariants}
          className="mt-4 text-base text-dino-brown text-center"
        >
          Tap a dino in the park to move it!
        </motion.p>
      )}

      {/* Empty state */}
      {dinosCollected.length === 0 && (
        <motion.div
          variants={itemVariants}
          className="mt-6 flex flex-col items-center gap-4"
        >
          <DinoCharacter
            dinoId="baby-trex"
            expression="surprised"
            className="w-20 h-20 opacity-50"
          />
          <p className="text-xl font-display text-dino-brown text-center max-w-sm">
            Collect more dinosaurs to fill your park!
          </p>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/worlds')}
          >
            Go Play!
          </Button>
        </motion.div>
      )}

      {/* Encourage message when few dinos */}
      <AnimatePresence>
        {dinosCollected.length > 0 && dinosCollected.length < 3 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-base text-dino-brown text-center"
          >
            Collect more dinosaurs to fill your park!
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default DinoPark

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core'
import useGameProgressStore from '../../stores/useGameProgressStore'
import DinoCharacter from '../ui/DinoCharacter'
import Button from '../ui/Button'
import HeartsDisplay from '../ui/HeartsDisplay'
import StarsDisplay from '../ui/StarsDisplay'

const TOTAL_STEPS = 5

const stepVariants = {
  enter: { opacity: 0, x: 80 },
  center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, x: -80, transition: { duration: 0.3, ease: 'easeIn' } },
}

/* ── Step 0: Meet Rex ────────────────────────────────── */
function StepMeetRex({ onNext }) {
  return (
    <div className="flex flex-col items-center gap-6">
      <motion.div
        animate={{ rotate: [0, 12, -12, 12, 0] }}
        transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
      >
        <DinoCharacter
          dinoId="baby-trex"
          expression="happy"
          className="w-36 h-36 md:w-48 md:h-48"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-2xl md:text-3xl font-display text-dino-green-dark text-center"
      >
        Hi! I&apos;m Rex! Let&apos;s play together!
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
      >
        <Button variant="primary" size="lg" onClick={onNext} className="text-2xl px-10">
          Next
        </Button>
      </motion.div>
    </div>
  )
}

/* ── Step 1: Learn to Tap ────────────────────────────── */
function StepLearnTap({ onNext }) {
  const [tapped, setTapped] = useState(false)

  const handleTap = () => {
    setTapped(true)
    setTimeout(onNext, 800)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-3xl font-display text-dino-green-dark text-center"
      >
        Tap the big button!
      </motion.p>

      {/* Animated arrow pointing down */}
      {!tapped && (
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="text-5xl text-dino-orange"
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <path d="M24 4 L24 36 M12 28 L24 40 L36 28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      )}

      {!tapped ? (
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            boxShadow: [
              '0 0 0 0 rgba(245, 146, 62, 0.4)',
              '0 0 0 20px rgba(245, 146, 62, 0)',
              '0 0 0 0 rgba(245, 146, 62, 0.4)',
            ],
          }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="rounded-2xl"
        >
          <Button
            variant="secondary"
            size="lg"
            onClick={handleTap}
            className="text-2xl px-12 py-6"
          >
            Tap Me!
          </Button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.3, 1] }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-6xl">&#127881;</span>
          <p className="text-2xl font-display text-dino-orange">Amazing!</p>
        </motion.div>
      )}
    </div>
  )
}

/* ── Step 2: Learn to Drag ───────────────────────────── */
function DraggableEgg() {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: 'egg',
  })
  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="w-20 h-24 cursor-grab active:cursor-grabbing select-none touch-none"
    >
      <svg viewBox="0 0 80 96" className="w-full h-full drop-shadow-lg">
        <ellipse cx="40" cy="52" rx="32" ry="40" fill="#fef6e4" stroke="#c4a87a" strokeWidth="3" />
        <ellipse cx="40" cy="48" rx="24" ry="30" fill="#fef9f0" opacity="0.5" />
        <circle cx="32" cy="42" r="4" fill="#f5923e" opacity="0.4" />
        <circle cx="48" cy="50" r="3" fill="#f5923e" opacity="0.3" />
        <circle cx="36" cy="58" r="3.5" fill="#f5923e" opacity="0.35" />
      </svg>
    </div>
  )
}

function DroppableNest({ isOver, hasDropped }) {
  const { setNodeRef } = useDroppable({ id: 'nest' })

  return (
    <div
      ref={setNodeRef}
      className={`relative w-28 h-24 flex items-center justify-center rounded-xl transition-colors duration-200 ${
        isOver ? 'bg-dino-yellow/30 scale-110' : ''
      }`}
    >
      <svg viewBox="0 0 120 90" className="w-full h-full">
        {/* Nest base */}
        <ellipse cx="60" cy="65" rx="55" ry="22" fill="#8b6f47" />
        <ellipse cx="60" cy="62" rx="48" ry="18" fill="#c4a87a" />
        {/* Straw/twigs */}
        <path d="M15 60 Q30 50 50 58" stroke="#5a4530" strokeWidth="2" fill="none" />
        <path d="M70 55 Q90 48 105 60" stroke="#5a4530" strokeWidth="2" fill="none" />
        <path d="M25 68 Q45 60 80 65" stroke="#5a4530" strokeWidth="2" fill="none" />
        {/* Show egg if dropped */}
        {hasDropped && (
          <ellipse cx="60" cy="50" rx="16" ry="20" fill="#fef6e4" stroke="#c4a87a" strokeWidth="2" />
        )}
      </svg>
    </div>
  )
}

function StepLearnDrag({ onNext }) {
  const [hasDropped, setHasDropped] = useState(false)
  const [isOver, setIsOver] = useState(false)

  const handleDragEnd = (event) => {
    if (event.over && event.over.id === 'nest') {
      setHasDropped(true)
      setTimeout(onNext, 800)
    }
  }

  const handleDragOver = (event) => {
    setIsOver(!!event.over)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-3xl font-display text-dino-green-dark text-center"
      >
        Drag the egg to the nest!
      </motion.p>

      <DndContext onDragEnd={handleDragEnd} onDragOver={handleDragOver}>
        <div className="flex items-center gap-8 md:gap-16">
          {/* Egg */}
          {!hasDropped && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <DraggableEgg />
            </motion.div>
          )}

          {/* Animated arrow */}
          {!hasDropped && (
            <motion.div
              animate={{ x: [0, 16, 0] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="text-dino-orange"
            >
              <svg width="48" height="36" viewBox="0 0 48 36" fill="none">
                <path d="M4 18 L36 18 M28 8 L40 18 L28 28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          )}

          {/* Nest */}
          <DroppableNest isOver={isOver} hasDropped={hasDropped} />
        </div>
      </DndContext>

      {hasDropped && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.3, 1] }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-6xl">&#127881;</span>
          <p className="text-2xl font-display text-dino-orange">You did it!</p>
        </motion.div>
      )}
    </div>
  )
}

/* ── Step 3: Learn Hearts ────────────────────────────── */
function StepLearnHearts({ onNext }) {
  const [heartsShown, setHeartsShown] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setHeartsShown(1), 400)
    const t2 = setTimeout(() => setHeartsShown(2), 800)
    const t3 = setTimeout(() => setHeartsShown(3), 1200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-3xl font-display text-dino-green-dark text-center max-w-md"
      >
        Sometimes we make mistakes. That&apos;s okay! You have 3 hearts.
      </motion.p>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="my-4"
      >
        <HeartsDisplay heartsRemaining={heartsShown} className="scale-150" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <DinoCharacter
          dinoId="baby-trex"
          expression="surprised"
          className="w-24 h-24"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8 }}
      >
        <Button variant="primary" size="lg" onClick={onNext} className="text-2xl px-10">
          Next
        </Button>
      </motion.div>
    </div>
  )
}

/* ── Step 4: Learn Stars ─────────────────────────────── */
function StepLearnStars({ onFinish }) {
  const [starsLit, setStarsLit] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setStarsLit(1), 500)
    const t2 = setTimeout(() => setStarsLit(2), 1000)
    const t3 = setTimeout(() => setStarsLit(3), 1500)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  return (
    <div className="flex flex-col items-center gap-6">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-3xl font-display text-dino-green-dark text-center"
      >
        Get answers right to earn stars!
      </motion.p>

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="my-4"
      >
        <StarsDisplay stars={starsLit} className="scale-150" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <DinoCharacter
          dinoId="baby-trex"
          expression="celebrating"
          className="w-24 h-24"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.2 }}
      >
        <Button variant="primary" size="lg" onClick={onFinish} className="text-2xl px-10">
          Let&apos;s Go!
        </Button>
      </motion.div>
    </div>
  )
}

/* ── Tutorial Main ───────────────────────────────────── */
function Tutorial() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const completeTutorial = useGameProgressStore((s) => s.completeTutorial)

  const nextStep = useCallback(() => {
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1)
    }
  }, [step])

  const handleFinish = useCallback(() => {
    completeTutorial()
    navigate('/worlds')
  }, [completeTutorial, navigate])

  return (
    <motion.div
      initial={{ opacity: 0, x: '60%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '-40%' }}
      transition={{
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      }}
      className="flex flex-col items-center justify-center h-full px-4 py-6 overflow-hidden"
    >
      {/* Step indicator dots */}
      <div className="flex gap-2 mb-8">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => (
          <motion.div
            key={i}
            animate={{
              scale: i === step ? 1.3 : 1,
              backgroundColor: i <= step ? '#4a7c59' : '#d1d5db',
            }}
            className="w-3 h-3 rounded-full"
          />
        ))}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="flex flex-col items-center justify-center flex-1 w-full max-w-lg"
        >
          {step === 0 && <StepMeetRex onNext={nextStep} />}
          {step === 1 && <StepLearnTap onNext={nextStep} />}
          {step === 2 && <StepLearnDrag onNext={nextStep} />}
          {step === 3 && <StepLearnHearts onNext={nextStep} />}
          {step === 4 && <StepLearnStars onFinish={handleFinish} />}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

export default Tutorial

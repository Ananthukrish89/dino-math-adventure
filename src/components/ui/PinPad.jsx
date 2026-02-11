import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 14 },
  },
}

const buttonVariants = {
  tap: { scale: 0.9 },
  hover: { scale: 1.05 },
}

function PinPad({ onComplete, title = 'Enter PIN', error = '' }) {
  const [digits, setDigits] = useState([])

  const handleDigit = (digit) => {
    if (digits.length >= 4) return
    const next = [...digits, digit]
    setDigits(next)
    if (next.length === 4) {
      const pin = next.join('')
      // Small delay so the user sees the last dot fill in
      setTimeout(() => {
        onComplete(pin)
        setDigits([])
      }, 200)
    }
  }

  const handleBackspace = () => {
    setDigits((prev) => prev.slice(0, -1))
  }

  const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'blank', 0, 'back']

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center gap-6 w-full max-w-xs mx-auto"
    >
      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-display text-dino-green-dark text-center">
        {title}
      </h2>

      {/* PIN dots */}
      <div className="flex gap-4 justify-center">
        {Array.from({ length: 4 }, (_, i) => (
          <motion.div
            key={i}
            className={`
              w-5 h-5 rounded-full border-3
              ${
                i < digits.length
                  ? 'bg-dino-green border-dino-green-dark'
                  : 'bg-white border-dino-brown-light'
              }
            `}
            animate={
              i < digits.length
                ? { scale: [1, 1.3, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 0.2 }}
          />
        ))}
      </div>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-dino-pink font-display text-base text-center"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Number pad */}
      <div className="grid grid-cols-3 gap-3 w-full">
        {keys.map((key, i) => {
          if (key === 'blank') {
            return <div key={i} className="min-h-[60px]" />
          }

          if (key === 'back') {
            return (
              <motion.button
                key={i}
                variants={buttonVariants}
                whileTap="tap"
                whileHover="hover"
                onClick={handleBackspace}
                className="
                  min-h-[60px] min-w-[60px] rounded-2xl
                  bg-dino-brown-light text-white
                  font-display text-xl font-bold
                  cursor-pointer select-none
                  shadow-[0_3px_0_0_var(--color-dino-brown-dark)]
                  active:shadow-[0_1px_0_0_var(--color-dino-brown-dark)]
                  active:translate-y-[2px]
                  transition-all duration-100
                  flex items-center justify-center
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6"
                >
                  <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
                  <line x1="18" y1="9" x2="12" y2="15" />
                  <line x1="12" y1="9" x2="18" y2="15" />
                </svg>
              </motion.button>
            )
          }

          return (
            <motion.button
              key={i}
              variants={buttonVariants}
              whileTap="tap"
              whileHover="hover"
              onClick={() => handleDigit(key)}
              className="
                min-h-[60px] min-w-[60px] rounded-2xl
                bg-dino-cream border-3 border-dino-green
                text-dino-green-dark font-display text-2xl font-bold
                cursor-pointer select-none
                shadow-[0_3px_0_0_var(--color-dino-green-dark)]
                active:shadow-[0_1px_0_0_var(--color-dino-green-dark)]
                active:translate-y-[2px]
                transition-all duration-100
                flex items-center justify-center
              "
            >
              {key}
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

export default PinPad

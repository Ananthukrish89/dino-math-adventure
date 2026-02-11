import { motion } from 'framer-motion'
import useAudio from '../../hooks/useAudio'

const variantStyles = {
  primary: 'bg-dino-green hover:bg-dino-green-dark text-white shadow-[0_4px_0_0_var(--color-dino-green-dark)]',
  secondary: 'bg-dino-orange hover:bg-amber-600 text-white shadow-[0_4px_0_0_#c46e20]',
  danger: 'bg-dino-pink hover:bg-pink-400 text-white shadow-[0_4px_0_0_#d07070]',
}

const sizeStyles = {
  lg: 'min-h-[60px] px-8 py-4 text-xl',
  md: 'min-h-[48px] px-6 py-3 text-lg',
  sm: 'min-h-[40px] px-4 py-2 text-base',
}

function Button({
  variant = 'primary',
  size = 'lg',
  onClick,
  children,
  className = '',
  disabled = false,
  ...props
}) {
  const { playSfx } = useAudio()

  const handleClick = (e) => {
    playSfx('button-tap')
    if (onClick) onClick(e)
  }

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
      onClick={handleClick}
      disabled={disabled}
      className={`
        ${variantStyles[variant] || variantStyles.primary}
        ${sizeStyles[size] || sizeStyles.lg}
        rounded-2xl font-display font-bold
        min-w-[60px]
        cursor-pointer select-none
        transition-colors duration-150
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button

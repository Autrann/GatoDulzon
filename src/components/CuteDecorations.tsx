import { motion } from 'framer-motion'

interface CuteSparkleProps {
  className?: string
  color?: string
  delay?: number
  variant?: 'star' | 'heart'
}

export function CuteSparkle({
  className = 'size-4',
  color = '#FFE066',
  delay = 0,
  variant = 'star',
}: CuteSparkleProps) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      animate={{ y: [0, -6, 0], rotate: [0, 8, -8, 0] }}
      transition={{
        duration: 4.2,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`pointer-events-none select-none will-change-transform ${className}`}
    >
      {variant === 'heart' ? (
        <path
          d="M10 16.5S3.5 12.4 3.5 7.6C3.5 5.3 5.2 3.8 7.2 3.8C8.5 3.8 9.5 4.5 10 5.4C10.5 4.5 11.5 3.8 12.8 3.8C14.8 3.8 16.5 5.3 16.5 7.6C16.5 12.4 10 16.5 10 16.5Z"
          fill={color}
          stroke="#2A1610"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M10 1.8L12.2 7.8L18.2 10L12.2 12.2L10 18.2L7.8 12.2L1.8 10L7.8 7.8Z"
          fill={color}
          stroke="#2A1610"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      )}
    </motion.svg>
  )
}

import { motion } from 'framer-motion'
import { SITE } from '../config'

const letters = Array.from(SITE.name)

export default function Loader() {
  return (
    <motion.div
      className="loader"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader-mark">
        <svg viewBox="0 0 200 200" className="loader-ring" aria-hidden="true">
          <motion.circle
            cx="100"
            cy="100"
            r="92"
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.3, ease: 'easeInOut' }}
          />
        </svg>
        <motion.img
          src="/favicon.png"
          alt=""
          initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.2 }}
        />
      </div>
      <p className="loader-title" aria-label={SITE.name}>
        {letters.map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45 + i * 0.035, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        ))}
      </p>
    </motion.div>
  )
}

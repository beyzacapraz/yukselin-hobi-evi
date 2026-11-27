import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

// Sayfa kaydırıldıkça çözülen yün yumağı — sol kenarda sabit durur (geniş ekranlarda).
export default function YarnThread() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  const spin = useTransform(progress, [0, 1], [0, 900])
  const shrink = useTransform(progress, [0, 1], [1, 0.55])

  return (
    <div className="yarn" aria-hidden="true">
      <svg viewBox="0 0 40 1000" preserveAspectRatio="none" className="yarn-line">
        <motion.path
          d="M20 0 C 36 60, 4 120, 20 180 S 36 300, 20 360 S 4 480, 20 540 S 36 660, 20 720 S 4 840, 20 900 S 30 970, 20 1000"
          style={{ pathLength: progress }}
        />
      </svg>
      <motion.svg viewBox="0 0 40 40" className="yarn-ball" style={{ rotate: spin, scale: shrink }}>
        <circle cx="20" cy="20" r="17" />
        <path d="M6 14c8 2 20 0 28 6M5 22c10 0 22 6 26 12M12 6c4 8 4 22-2 30M24 4c-6 10-4 24 6 32" />
      </motion.svg>
    </div>
  )
}

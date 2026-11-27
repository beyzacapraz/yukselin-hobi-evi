import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'

const wrap = (min, max, v) => ((((v - min) % (max - min)) + (max - min)) % (max - min)) + min

// Kaydırma hızına göre hızlanan, yön değiştiren kayan yazı şeridi
function Row({ items, speed, className }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    let move = dir.current * speed * (delta / 1000)
    if (factor.get() < 0) dir.current = -1
    else if (factor.get() > 0) dir.current = 1
    move += dir.current * move * factor.get()
    baseX.set(baseX.get() + move)
  })

  const content = [...items, ...items]
  return (
    <div className={`marquee-row ${className}`}>
      <motion.div className="marquee-track" style={{ x }}>
        {[0, 1].map((half) => (
          <span className="marquee-half" key={half} aria-hidden={half === 1}>
            {content.map((t, i) => (
              <span className="marquee-item" key={i}>
                {t}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M4 9c5 1 11 0 16 3M4 14c6 0 12 3 14 6M9 3.5c2 5 2 12-1 17" />
                </svg>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Çanta, punch, nakış, bebek yeleği, sepet, şapka">
      <Row items={['Çanta', 'Punch', 'Nakış', 'Bebek Yeleği', 'Sepet', 'Şapka']} speed={-2.2} className="one" />
      <Row items={['El emeği', 'Her parça tek', 'Özel sipariş', 'Sevgiyle hazırlanır', 'Hediyelik']} speed={2} className="two" />
    </div>
  )
}

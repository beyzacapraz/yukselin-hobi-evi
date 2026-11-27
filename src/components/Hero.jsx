import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { SITE } from '../config'
import { imageUrl } from '../lib/products'
import { scrollToId } from '../lib/scroll'
import Icon from './Icon'
import Leaf from './Leaf'

// Fotoğraf kartlarının yerleşimi: masaüstü (x,y) / mobil (mx,my), eğim, derinlik
const SLOTS = [
  { x: '4%', y: '16%', mx: 0, my: '14%', r: -8, depth: 1.4 },
  { x: '80%', y: '13%', mx: 1, my: '8%', r: 7, depth: 1 },
  { x: '9%', y: '58%', mx: 0.5, my: '0%', r: 5, depth: 0.8 },
  { x: '74%', y: '60%', r: -6, depth: 1.6 },
  { x: '85%', y: '36%', r: 10, depth: 0.6 },
]

const lines = [['Her', 'ilmekte'], ['bir', 'hikâye,'], ['sevgiyle', 'örülür.']]

function FloatingCard({ product, slot, index, mouseX, mouseY, scrollY, onOpen }) {
  const px = useTransform(mouseX, (v) => v * 26 * slot.depth)
  const py = useTransform(mouseY, (v) => v * 20 * slot.depth)
  const sy = useTransform(scrollY, [0, 800], [0, -260 * slot.depth])
  const y = useTransform([py, sy], ([a, b]) => a + b)

  return (
    <motion.button
      className="hero-card"
      style={{ '--x': slot.x, '--y': slot.y, '--mx': slot.mx, '--my': slot.my, x: px, y }}
      initial={{ opacity: 0, scale: 0.6, rotate: slot.r * 3 }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: slot.r,
        transition: { type: 'spring', stiffness: 90, damping: 14, delay: 0.5 + index * 0.12 },
      }}
      whileHover={{ scale: 1.08, rotate: 0, zIndex: 5 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      onClick={() => onOpen(product.id)}
      aria-label={product.title}
    >
      <img src={imageUrl(product.images[0])} alt="" loading="eager" />
      <span className="hero-card-tag hand">{product.title}</span>
    </motion.button>
  )
}

export default function Hero({ products, onOpen }) {
  const ref = useRef(null)
  const mouseX = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const mouseY = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const { scrollY } = useScroll()
  const textY = useTransform(scrollY, [0, 600], [0, 120])
  const textOpacity = useTransform(scrollY, [0, 450], [1, 0])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5)
      mouseY.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [mouseX, mouseY])

  const featured = products.filter((p) => p.featured && p.images.length)
  const cards = (featured.length >= 3 ? featured : products.filter((p) => p.images.length)).slice(0, SLOTS.length)

  return (
    <section className="hero" ref={ref}>
      <Leaf className="float" size={90} rotate={-20} style={{ left: '30%', top: '9%' }} />
      <Leaf className="float slow" size={64} rotate={140} color="#d9b48a" style={{ right: '28%', bottom: '12%' }} />
      <Leaf className="float" size={48} rotate={60} style={{ left: '60%', bottom: '5%' }} />

      <div className="hero-cards">
        {cards.map((p, i) => (
          <FloatingCard
            key={p.id}
            product={p}
            slot={SLOTS[i]}
            index={i}
            mouseX={mouseX}
            mouseY={mouseY}
            scrollY={scrollY}
            onOpen={onOpen}
          />
        ))}
      </div>

      <motion.div className="hero-text" style={{ y: textY, opacity: textOpacity }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {SITE.name}
        </motion.p>
        <h1 className="hero-title">
          {lines.map((words, li) => (
            <span className="line" key={li}>
              {words.map((w, wi) => (
                <span className="word-mask" key={wi}>
                  <motion.span
                    className={li === 1 && wi === 1 ? 'accent' : undefined}
                    initial={{ y: '115%', rotate: 6 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ delay: 0.35 + li * 0.14 + wi * 0.06, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <svg className="hero-stitch" viewBox="0 0 300 20" aria-hidden="true">
          <motion.path
            d="M2 12 C 60 2, 120 20, 170 9 S 260 4, 298 12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.1, duration: 1.2, ease: 'easeInOut' }}
          />
        </svg>
        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          Çantalar, punch işleri, nakışlar, bebek yelekleri, sepetler ve şapkalar — hepsi tek tek, elde ve sevgiyle hazırlanıyor.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15 }}
        >
          <button className="btn btn-clay" onClick={() => scrollToId('portfolyo')}>
            Yaptıklarımızı gör <Icon name="arrow" />
          </button>
          <a className="btn btn-ghost" href={SITE.instagram} target="_blank" rel="noreferrer">
            <Icon name="instagram" /> {SITE.instagramHandle}
          </a>
        </motion.div>
      </motion.div>

      <motion.button
        className="scroll-hint"
        onClick={() => scrollToId('hikayemiz')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        aria-label="Aşağı kaydır"
      >
        <span className="hand">kaydır</span>
        <Icon name="down" />
      </motion.button>
    </section>
  )
}

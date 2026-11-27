import { forwardRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { categoryLabel } from '../config'
import { imageUrl } from '../lib/products'
import Icon from './Icon'

const finePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

const ProductCard = forwardRef(function ProductCard({ product, index, onOpen }, ref) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [9, -9]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 200, damping: 20 })
  const glare = useTransform(
    [mx, my],
    ([x, y]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,253,248,.35), transparent 55%)`,
  )

  const onMove = (e) => {
    if (!finePointer) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  const [cover, second] = product.images

  return (
    <motion.article
      ref={ref}
      layout
      className="card"
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.button
        className="card-inner"
        style={{ rotateX, rotateY }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={() => onOpen(product.id)}
        aria-label={`${product.title} — detayları gör`}
      >
        <div className="card-media">
          <img src={imageUrl(cover)} alt={product.title} loading="lazy" />
          {second && <img className="card-alt" src={imageUrl(second)} alt="" loading="lazy" />}
          {finePointer && (
            <motion.span className="card-glare" style={{ background: glare }} />
          )}
          {product.images.length > 1 && <span className="card-count">+{product.images.length - 1}</span>}
        </div>
        <div className="card-body">
          <span className="card-cat">{categoryLabel(product.category)}</span>
          <h3>{product.title}</h3>
          <span className="card-more">
            İncele <Icon name="arrow" size={18} />
          </span>
        </div>
      </motion.button>
    </motion.article>
  )
})

export default ProductCard

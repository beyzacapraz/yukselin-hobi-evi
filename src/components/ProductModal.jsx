import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SITE, categoryLabel } from '../config'
import { imageUrl } from '../lib/products'
import { lockScroll } from '../lib/scroll'
import Icon from './Icon'

function Gallery({ images, title }) {
  const [[index, dir], setIndex] = useState([0, 0])
  const go = (step) => setIndex(([i]) => [(i + step + images.length) % images.length, step])

  return (
    <div className="gallery">
      <div className="gallery-stage">
        <AnimatePresence initial={false} custom={dir}>
          <motion.img
            key={index}
            src={imageUrl(images[index])}
            alt={`${title} — fotoğraf ${index + 1}`}
            custom={dir}
            variants={{
              enter: (d) => ({ x: d > 0 ? '60%' : '-60%', opacity: 0, rotate: d * 4 }),
              center: { x: 0, opacity: 1, rotate: 0 },
              exit: (d) => ({ x: d > 0 ? '-60%' : '60%', opacity: 0, rotate: d * -4 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            drag={images.length > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1)
              else if (info.offset.x > 60) go(-1)
            }}
          />
        </AnimatePresence>
        {images.length > 1 && (
          <>
            <button className="gallery-nav prev" onClick={() => go(-1)} aria-label="Önceki fotoğraf">
              <Icon name="left" />
            </button>
            <button className="gallery-nav next" onClick={() => go(1)} aria-label="Sonraki fotoğraf">
              <Icon name="right" />
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              className={i === index ? 'is-active' : ''}
              onClick={() => setIndex([i, i > index ? 1 : -1])}
              aria-label={`Fotoğraf ${i + 1}`}
            >
              <img src={imageUrl(src)} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return
    lockScroll(true)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={product.title}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            initial={{ y: 80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Kapat">
              <Icon name="close" />
            </button>
            <Gallery key={product.id} images={product.images} title={product.title} />
            <div className="modal-info">
              <span className="card-cat">{categoryLabel(product.category)}</span>
              <h2>{product.title}</h2>
              {product.description && <p className="modal-desc">{product.description}</p>}

              <div className="modal-actions">
                <a className="btn btn-clay" href={SITE.instagramDM} target="_blank" rel="noreferrer">
                  <Icon name="send" /> Benzerini istiyorum
                </a>
              </div>
              <p className="modal-note hand">Bu parça daha önce yaptığımız işlerden. Benzerini farklı renk ya da ölçüde hazırlayabiliriz; çok emek isteyen bazı modelleri ise yeniden yapamayabiliriz. Mesajla birlikte netleştirelim.</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

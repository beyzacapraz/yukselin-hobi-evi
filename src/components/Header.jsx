import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { SITE } from '../config'
import { scrollToId, lockScroll } from '../lib/scroll'
import Icon from './Icon'

const LINKS = [
  { id: 'hikayemiz', label: 'Hikâyemiz' },
  { id: 'portfolyo', label: 'Yaptıklarımız' },
  { id: 'siparis', label: 'Sipariş' },
]

export default function Header() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  // Aşağı kaydırınca gizlen, yukarı kaydırınca geri gel
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 300)
    setSolid(y > 40)
  })

  const toggleMenu = (next) => {
    setOpen(next)
    lockScroll(next)
  }

  const go = (id) => {
    toggleMenu(false)
    scrollToId(id)
  }

  return (
    <>
      <motion.header
        className={`header ${solid ? 'is-solid' : ''}`}
        animate={{ y: hidden && !open ? '-110%' : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#" className="brand" onClick={(e) => (e.preventDefault(), go('top'))}>
          <img src="/favicon.png" alt="" width="40" height="40" />
          <span>{SITE.name}</span>
        </a>
        <nav className="nav">
          {LINKS.map((l) => (
            <button key={l.id} className="nav-link" onClick={() => go(l.id)}>
              {l.label}
            </button>
          ))}
          <a className="btn btn-sm btn-olive" href={SITE.instagram} target="_blank" rel="noreferrer">
            <Icon name="instagram" /> Takip et
          </a>
        </nav>
        <button className="menu-btn" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => toggleMenu(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                onClick={() => go(l.id)}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.08 }}
              >
                {l.label}
              </motion.button>
            ))}
            <motion.a
              className="btn btn-olive"
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              <Icon name="instagram" /> {SITE.instagramHandle}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

import { motion } from 'framer-motion'
import { SITE } from '../config'
import Icon from './Icon'
import Leaf from './Leaf'

const words = ['Bir', 'sonraki', 'parçayı', 'birlikte', 'tasarlayalım.']

// Tetikleyici başlığın kendisinde: maskelenmiş kelimeler görünür alanda sayılmadığı için
const title = { show: { transition: { staggerChildren: 0.07 } } }
const word = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Footer() {
  return (
    <footer className="footer">
      <Leaf className="float" size={120} rotate={-30} style={{ left: '-20px', bottom: '30%' }} />
      <Leaf className="float slow" size={90} rotate={110} color="#d9b48a" style={{ right: '4%', top: '10%' }} />
      <div className="container">
        <motion.h2
          className="footer-title"
          variants={title}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {words.map((w, i) => (
            <span className="word-mask" key={i}>
              <motion.span variants={word}>{w}</motion.span>
            </span>
          ))}
        </motion.h2>
        <div className="footer-cta">
          <a className="btn btn-clay" href={SITE.instagram} target="_blank" rel="noreferrer">
            <Icon name="instagram" /> {SITE.instagramHandle}
          </a>
        </div>

        <div className="footer-bottom">
          <img src="/brand/logo.webp" alt={SITE.name} className="footer-logo" loading="lazy" />
          <p>
            © {new Date().getFullYear()} {SITE.name} · {SITE.tagline}
            <br />
            <span className="hand">Her ilmekte biraz sevgi</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

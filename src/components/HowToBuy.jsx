import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { SITE } from '../config'
import Reveal from './Reveal'
import Icon from './Icon'

const STEPS = [
  {
    icon: 'heart',
    title: 'Yaptıklarımıza göz atın',
    text: 'Beğendiğiniz bir model varsa aynısını ya da farklı renk ve ölçüde benzerini sizin için hazırlayabiliriz.',
  },
  {
    icon: 'send',
    title: 'DM ile yazın',
    text: "Instagram'dan bize yazın; fiyat bilgisi ve süreci birlikte konuşalım.",
  },
  {
    icon: 'pin',
    title: 'Özel sipariş verin',
    text: "Pinterest vb. platformlarda beğendiğiniz bir çanta varsa DM ile iletin. Yapılabilirliğini kontrol edip size bir zaman çizelgesi ve üretim maliyetine göre fiyat bilgisi sunalım.",
  },
]

export default function HowToBuy() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const thread = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section className="howto" id="siparis">
      <div className="container howto-grid">
        <div className="howto-visual">
          <motion.div
            className="howto-img"
            initial={{ clipPath: 'circle(10% at 50% 50%)' }}
            whileInView={{ clipPath: 'circle(75% at 50% 50%)' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.img src="/brand/atolye.webp" alt="Duvardaki ağaç resmi ve makrome baykuş" loading="lazy" style={{ y: imgY }} />
          </motion.div>
          <p className="howto-caption hand">Atölyemizin duvarından ♡</p>
        </div>

        <div>
          <Reveal as="p" className="eyebrow">Sipariş</Reveal>
          <Reveal as="h2" className="section-title" delay={0.05}>
            Sizin için de <em>yapabiliriz</em>
          </Reveal>

          <div className="steps" ref={ref}>
            <svg className="steps-thread" viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true">
              <motion.path d="M5 0 V100" style={{ pathLength: thread }} />
            </svg>
            <ol>
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                className="step"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="step-icon">
                  <Icon name={s.icon} size={26} />
                </span>
                <div>
                  <h3>
                    <span className="hand step-no">{i + 1}.</span> {s.title}
                  </h3>
                  <p>{s.text}</p>
                </div>
              </motion.li>
            ))}
            </ol>
          </div>

          <Reveal className="howto-actions" delay={0.1}>
            <a className="btn btn-clay" href={SITE.instagramDM} target="_blank" rel="noreferrer">
              <Icon name="send" /> Bize yazın
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

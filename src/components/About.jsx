import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from './Reveal'
import Leaf from './Leaf'
import Icon from './Icon'

// Tetikleyici çerçevede (figure): tamamen kırpılmış eleman görünür alanda sayılmıyor
const frame = { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } }
const photoReveal = (delay = 0) => ({
  variants: {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.15 },
    show: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, transition: { duration: 1.2, delay, ease: [0.76, 0, 0.24, 1] } },
  },
})

const crafts = ['çantalar', 'punch işleri', 'bebek yelekleri', 'sepetler', 'yastıklar', 'şapkalar', 'atkılar']

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bigY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const smallY = useTransform(scrollYProgress, [0, 1], [140, -140])

  return (
    <section className="about" id="hikayemiz" ref={ref}>
      <Leaf className="float slow" size={110} rotate={200} color="#d9b48a" style={{ right: '3%', top: '6%' }} />
      <div className="container about-grid">
        <div className="about-photos">
          <motion.figure className="polaroid big" style={{ y: bigY }} {...frame}>
            <span className="tape" />
            <motion.div className="polaroid-img" {...photoReveal()}>
              <img src="/brand/yuksel.webp" alt="Yüksel, deniz kenarında bir kediyle" loading="lazy" />
            </motion.div>
            <figcaption className="hand">Deniz, kedi ve yeni bir fikir…</figcaption>
          </motion.figure>
          <motion.figure className="polaroid small" style={{ y: smallY }} {...frame}>
            <span className="tape" />
            <motion.div className="polaroid-img" {...photoReveal(0.25)}>
              <img src="/brand/sergi.webp" alt="Yüksel, el emeği ürünlerinin sergilendiği masanın önünde" loading="lazy" />
            </motion.div>
            <figcaption className="hand">Sergiden bir an</figcaption>
          </motion.figure>
        </div>

        <div className="about-text">
          <Reveal as="p" className="eyebrow">Biz kimiz?</Reveal>
          <Reveal as="h2" className="section-title" delay={0.05}>
            Ben <em>Yüksel.</em>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            Uzun yıllardır{' '}
            {crafts.map((c, i) => (
              <span key={c}>
                <span className="craft">{c}</span>
                {i < crafts.length - 1 ? ', ' : ' '}
              </span>
            ))}
            ve daha nice el emeği ürün hazırlıyorum.
          </Reveal>
          <Reveal as="p" delay={0.15}>
            Bu sevgimi ve yeteneğimi daha çok kişiyle paylaşmak için kızlarımla birlikte bu yolculuğa çıktık. Şimdilik
            ağırlıklı olarak çanta modelleri hazırlıyoruz; bebek yelekleri ve punch çalışmalarımızı da paylaşıyoruz.
          </Reveal>
          <Reveal className="note" delay={0.2}>
            <Icon name="heart" size={26} />
            <p className="hand">
              Gelen taleplere göre farklı ürünlere de gönül vermeye açığız. İlginiz ve desteğiniz bu güzel yolculuğun en
              kıymetli parçası!
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

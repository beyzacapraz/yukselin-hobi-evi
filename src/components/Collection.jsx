import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CATEGORIES } from '../config'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import Leaf from './Leaf'

export default function Collection({ products, loading, onOpen }) {
  const [active, setActive] = useState('all')

  // Sadece ürünü olan kategoriler gösterilir
  const chips = useMemo(() => {
    const used = new Set(products.map((p) => p.category))
    return [{ id: 'all', label: 'Tümü' }, ...CATEGORIES.filter((c) => used.has(c.id))]
  }, [products])

  const visible = active === 'all' ? products : products.filter((p) => p.category === active)

  return (
    <section className="collection" id="portfolyo">
      <Leaf className="float" size={70} rotate={30} style={{ left: '2%', top: '4%' }} />
      <div className="container">
        <div className="collection-head">
          <div>
            <Reveal as="p" className="eyebrow">Bu zamana kadar yaptıklarımız</Reveal>
            <Reveal as="h2" className="section-title" delay={0.05}>
              El emeğimizle, <em>sevgiyle</em>
            </Reveal>
          </div>
          <Reveal as="p" className="collection-intro" delay={0.1}>
            Yıllar içinde elde hazırladığımız parçalardan bir seçki. Neler yapabildiğimize dair fikir versin diye
            paylaşıyoruz; beğendiğiniz bir modelin benzerini Instagram'dan isteyebilirsiniz.
          </Reveal>
        </div>

        <Reveal className="chips" role="tablist" aria-label="Kategoriler" delay={0.1}>
          {chips.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              className={`chip ${active === c.id ? 'is-active' : ''}`}
              onClick={() => setActive(c.id)}
            >
              {active === c.id && (
                <motion.span layoutId="chip-pill" className="chip-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
              <span className="chip-label">{c.label}</span>
            </button>
          ))}
        </Reveal>

        {loading ? (
          <div className="grid">
            {Array.from({ length: 6 }, (_, i) => (
              <div className="card skeleton" key={i} />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <p className="empty hand">Yakında burada yeni parçalar olacak…</p>
        ) : (
          <motion.div className="grid" layout>
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onOpen={onOpen} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}

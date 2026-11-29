import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CATEGORIES } from '../config'
import { scrollToId } from '../lib/scroll'
import ProductCard from './ProductCard'
import Icon from './Icon'
import Reveal from './Reveal'
import Leaf from './Leaf'

const PAGE_SIZE = 12

// 1 … 4 5 6 … 9 gibi kısaltılmış sayfa listesi
function pageList(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total))
  const sorted = [...pages].sort((a, b) => a - b)
  return sorted.flatMap((p, i) => (i && p - sorted[i - 1] > 1 ? ['…', p] : [p]))
}

function Pagination({ page, total, onChange }) {
  if (total <= 1) return null
  return (
    <nav className="pagination" aria-label="Sayfalar">
      <button className="page-btn" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Önceki sayfa">
        <Icon name="left" size={18} />
      </button>
      {pageList(page, total).map((p, i) =>
        p === '…' ? (
          <span key={`gap${i}`} className="page-gap">…</span>
        ) : (
          <button
            key={p}
            className={`page-btn ${p === page ? 'is-active' : ''}`}
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        ),
      )}
      <button className="page-btn" onClick={() => onChange(page + 1)} disabled={page === total} aria-label="Sonraki sayfa">
        <Icon name="right" size={18} />
      </button>
    </nav>
  )
}

export default function Collection({ products, loading, onOpen }) {
  const [active, setActive] = useState('all')
  const [page, setPage] = useState(1)

  // Sadece ürünü olan kategoriler gösterilir
  const chips = useMemo(() => {
    const used = new Set(products.map((p) => p.category))
    return [{ id: 'all', label: 'Tümü' }, ...CATEGORIES.filter((c) => used.has(c.id))]
  }, [products])

  const filtered = active === 'all' ? products : products.filter((p) => p.category === active)
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const selectCategory = (id) => {
    setActive(id)
    setPage(1)
  }
  const goToPage = (p) => {
    setPage(p)
    scrollToId('portfolyo')
  }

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
          <Reveal className="collection-intro" delay={0.1}>
            <p>
              Yıllar içinde elde hazırladığımız parçalardan bir seçki. Neler yapabildiğimize dair fikir versin diye
              paylaşıyoruz; beğendiğiniz bir modelin benzerini Instagram'dan isteyebilirsiniz.
            </p>
            <p className="collection-note">
              <strong>Not:</strong> Bazı parçalar uzun emek ve zaman isteyen, bir kez yapılmış işlerdir. Bu yüzden her
              modeli yeniden yapamayabiliriz. İlgilendiğiniz ürünü Instagram'dan mesajla sorarsanız, neler
              yapabileceğimizi birlikte netleştiririz.
            </p>
          </Reveal>
        </div>

        <Reveal className="chips" role="tablist" aria-label="Kategoriler" delay={0.1}>
          {chips.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              className={`chip ${active === c.id ? 'is-active' : ''}`}
              onClick={() => selectCategory(c.id)}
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
          <>
            <motion.div className="grid" layout>
              <AnimatePresence mode="popLayout">
                {visible.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} onOpen={onOpen} />
                ))}
              </AnimatePresence>
            </motion.div>
            <Pagination page={current} total={totalPages} onChange={goToPage} />
          </>
        )}
      </div>
    </section>
  )
}

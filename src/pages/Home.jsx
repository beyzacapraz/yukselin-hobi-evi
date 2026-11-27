import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { fetchProducts } from '../lib/products'
import { SEED_PRODUCTS } from '../lib/seed'
import { useSmoothScroll } from '../lib/scroll'
import Loader from '../components/Loader'
import Header from '../components/Header'
import YarnThread from '../components/YarnThread'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Collection from '../components/Collection'
import HowToBuy from '../components/HowToBuy'
import Footer from '../components/Footer'
import ProductModal from '../components/ProductModal'
import '../styles/home.css'

// Açılış animasyonu oturum başına bir kez gösterilir
const firstVisit = (() => {
  try {
    if (sessionStorage.getItem('intro')) return false
    sessionStorage.setItem('intro', '1')
  } catch {
    /* gizli pencere vb. */
  }
  return true
})()

export default function Home() {
  useSmoothScroll()
  const [intro, setIntro] = useState(firstVisit)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [params, setParams] = useSearchParams()

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => {
        console.error(err)
        setProducts(SEED_PRODUCTS)
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!intro) return
    const t = setTimeout(() => setIntro(false), 2100)
    return () => clearTimeout(t)
  }, [intro])

  // Ürün detayı ?urun=<id> ile açılır, böylece link paylaşılabilir
  const openId = params.get('urun')
  const openProduct = products.find((p) => String(p.id) === openId)
  const open = useCallback((id) => setParams({ urun: id }, { preventScrollReset: true }), [setParams])
  const close = useCallback(() => setParams({}, { preventScrollReset: true }), [setParams])

  return (
    <>
      <AnimatePresence>{intro && <Loader key="loader" />}</AnimatePresence>
      <Header />
      <YarnThread />
      <main>
        {!intro && <Hero products={products} onOpen={open} />}
        {intro && <div className="hero" />}
        <Marquee />
        <About />
        <Collection products={products} loading={loading} onOpen={open} />
        <HowToBuy />
      </main>
      <Footer />
      <ProductModal product={openProduct} onClose={close} />
    </>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase, isConfigured } from '../lib/supabase'
import { fetchProducts, deleteProduct, saveProduct, imageUrl, importSeedProducts } from '../lib/products'
import { SITE, categoryLabel } from '../config'
import ProductForm from '../components/admin/ProductForm'
import Icon from '../components/Icon'
import '../styles/admin.css'

function SetupGuide() {
  return (
    <div className="admin-center">
      <div className="admin-card">
        <h1>Kurulum gerekli</h1>
        <p>Admin paneli için Supabase bağlantısı henüz yapılmamış. Site şu an örnek ürünlerle "demo modunda" çalışıyor.</p>
        <ol>
          <li>supabase.com'da ücretsiz bir proje oluşturun.</li>
          <li>
            <code>supabase/schema.sql</code> dosyasını SQL Editor'da çalıştırın.
          </li>
          <li>
            Proje kökünde <code>.env</code> dosyası oluşturup <code>VITE_SUPABASE_URL</code> ve{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> değerlerini girin.
          </li>
          <li>Admin kullanıcısını ekleyin (schema.sql'in sonundaki adımlar).</li>
        </ol>
        <Link to="/" className="btn btn-ghost btn-sm">
          Siteye dön
        </Link>
      </div>
    </div>
  )
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setError('E-posta veya şifre hatalı.')
    setBusy(false)
  }

  return (
    <div className="admin-center">
      <form className="admin-card login" onSubmit={submit}>
        <img src="/favicon.png" alt="" width="84" height="84" />
        <h1>Hoş geldin Yüksel</h1>
        <label>
          E-posta
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Şifre
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-clay" disabled={busy}>
          {busy ? 'Giriş yapılıyor…' : 'Giriş yap'}
        </button>
      </form>
    </div>
  )
}

function Dashboard({ onSignOut }) {
  const [products, setProducts] = useState(null)
  const [editing, setEditing] = useState(null) // null | {} (yeni) | ürün
  const [importing, setImporting] = useState(null)
  const [toast, setToast] = useState('')

  const load = () => fetchProducts().then(setProducts)
  useEffect(() => {
    load()
  }, [])

  const notify = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2600)
  }

  const remove = async (p) => {
    if (!confirm(`"${p.title}" silinsin mi? Bu işlem geri alınamaz.`)) return
    await deleteProduct(p)
    notify('Ürün silindi')
    load()
  }

  const toggleFeatured = async (p) => {
    await saveProduct({ id: p.id, featured: !p.featured })
    load()
  }

  const runImport = async () => {
    setImporting([0, 1])
    try {
      await importSeedProducts((done, total) => setImporting([done, total]))
      notify('Örnek ürünler eklendi')
    } catch (err) {
      alert('Aktarım sırasında hata: ' + err.message)
    }
    setImporting(null)
    load()
  }

  return (
    <div className="admin">
      <header className="admin-bar">
        <Link to="/" className="admin-brand">
          <img src="/favicon.png" alt="" width="36" height="36" />
          <span>Yönetim</span>
        </Link>
        <div className="admin-bar-actions">
          <Link to="/" className="icon-btn" aria-label="Siteyi gör" target="_blank">
            <Icon name="eye" />
          </Link>
          <button className="icon-btn" onClick={onSignOut} aria-label="Çıkış yap">
            <Icon name="logout" />
          </button>
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-head">
          <div>
            <h1>Ürünler</h1>
            <p>{products ? `${products.length} ürün` : 'Yükleniyor…'}</p>
          </div>
          <button className="btn btn-clay" onClick={() => setEditing({})}>
            <Icon name="plus" /> Yeni ürün
          </button>
        </div>

        {products?.length === 0 && (
          <div className="admin-card import">
            <h2>Henüz ürün yok</h2>
            <p>Eski sitedeki 16 ürün fotoğrafını tek tıkla buraya aktarabilirsin. Sonra her birini düzenleyebilirsin.</p>
            <button className="btn btn-olive" onClick={runImport} disabled={!!importing}>
              <Icon name="upload" />
              {importing ? `Aktarılıyor… ${importing[0]}/${importing[1]}` : 'Örnek ürünleri aktar'}
            </button>
          </div>
        )}

        <ul className="admin-list">
          {products?.map((p) => (
            <li key={p.id} className="admin-item">
              <button className="admin-thumb" onClick={() => setEditing(p)} aria-label={`${p.title} düzenle`}>
                {p.images[0] ? <img src={imageUrl(p.images[0])} alt="" loading="lazy" /> : <Icon name="camera" />}
              </button>
              <div className="admin-item-info" onClick={() => setEditing(p)}>
                <strong>{p.title}</strong>
                <span>
                  {categoryLabel(p.category)} · {p.images.length} foto
                </span>
              </div>
              <div className="admin-item-actions">
                <button
                  className={`icon-btn ${p.featured ? 'is-on' : ''}`}
                  onClick={() => toggleFeatured(p)}
                  aria-label={p.featured ? 'Öne çıkarmayı kaldır' : 'Öne çıkar'}
                  title="Ana sayfada öne çıkar"
                >
                  <Icon name="star" />
                </button>
                <button className="icon-btn" onClick={() => setEditing(p)} aria-label="Düzenle">
                  <Icon name="edit" />
                </button>
                <button className="icon-btn danger" onClick={() => remove(p)} aria-label="Sil">
                  <Icon name="trash" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>

      {editing && (
        <ProductForm
          product={editing}
          nextOrder={(products?.reduce((m, p) => Math.max(m, p.sort_order), 0) ?? 0) + 1}
          onClose={() => setEditing(null)}
          onSaved={(isNew) => {
            setEditing(null)
            notify(isNew ? 'Ürün eklendi 🎉' : 'Değişiklikler kaydedildi')
            load()
          }}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default function Admin() {
  const [session, setSession] = useState(undefined)
  const [isAdmin, setIsAdmin] = useState(null)

  useEffect(() => {
    document.title = `Yönetim · ${SITE.name}`
    if (!isConfigured) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = supabase.auth.onAuthStateChange((_, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) return setIsAdmin(null)
    supabase
      .from('admins')
      .select('user_id')
      .eq('user_id', session.user.id)
      .maybeSingle()
      .then(({ data }) => setIsAdmin(Boolean(data)))
  }, [session])

  if (!isConfigured) return <SetupGuide />
  if (session === undefined) return null
  if (!session) return <Login />
  if (isAdmin === null) return null
  if (!isAdmin)
    return (
      <div className="admin-center">
        <div className="admin-card">
          <h1>Yetki yok</h1>
          <p>Bu hesap admin olarak tanımlı değil.</p>
          <button className="btn btn-ghost btn-sm" onClick={() => supabase.auth.signOut()}>
            Çıkış yap
          </button>
        </div>
      </div>
    )
  return <Dashboard onSignOut={() => supabase.auth.signOut()} />
}

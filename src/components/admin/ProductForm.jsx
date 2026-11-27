import { useEffect, useRef, useState } from 'react'
import { CATEGORIES } from '../../config'
import { imageUrl, removeImages, saveProduct, uploadImage } from '../../lib/products'
import Icon from '../Icon'

let keySeq = 0
const toItem = (path) => ({ key: ++keySeq, path, preview: imageUrl(path) })

export default function ProductForm({ product, nextOrder, onClose, onSaved }) {
  const isNew = !product.id
  const [form, setForm] = useState({
    title: product.title ?? '',
    category: product.category ?? CATEGORIES[0].id,
    description: product.description ?? '',
    featured: product.featured ?? false,
  })
  const [images, setImages] = useState(() => (product.images ?? []).map(toItem))
  const [dragging, setDragging] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const fileInput = useRef(null)
  const uploadedNow = useRef(new Set()) // vazgeçilirse silinecek yeni yüklemeler

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    return () => (document.documentElement.style.overflow = '')
  }, [])

  const set = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const addFiles = (files) => {
    const list = [...files].filter((f) => f.type.startsWith('image/'))
    for (const file of list) {
      const item = { key: ++keySeq, preview: URL.createObjectURL(file), uploading: true }
      setImages((imgs) => [...imgs, item])
      uploadImage(file)
        .then((path) => {
          uploadedNow.current.add(path)
          setImages((imgs) => imgs.map((i) => (i.key === item.key ? { ...i, path, uploading: false } : i)))
        })
        .catch((err) => {
          console.error(err)
          setImages((imgs) => imgs.map((i) => (i.key === item.key ? { ...i, uploading: false, failed: true } : i)))
        })
    }
  }

  const move = (index, step) =>
    setImages((imgs) => {
      const next = [...imgs]
      const target = index + step
      if (target < 0 || target >= next.length) return imgs
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })

  const removeAt = (index) => setImages((imgs) => imgs.filter((_, i) => i !== index))

  const cancel = async () => {
    const orphans = [...uploadedNow.current]
    onClose()
    if (orphans.length) await removeImages(orphans)
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (images.some((i) => i.uploading)) return setError('Fotoğraflar hâlâ yükleniyor, birkaç saniye bekle.')
    const paths = images.filter((i) => i.path).map((i) => i.path)
    if (!paths.length) return setError('En az bir fotoğraf ekle.')

    setSaving(true)
    try {
      await saveProduct({
        ...(isNew ? { sort_order: nextOrder } : { id: product.id }),
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        images: paths,
      })
      // Kaldırılan eski fotoğrafları depodan da sil
      const dropped = [...(product.images ?? []), ...uploadedNow.current].filter((p) => !paths.includes(p))
      if (dropped.length) await removeImages(dropped)
      onSaved(isNew)
    } catch (err) {
      setError('Kaydedilemedi: ' + err.message)
      setSaving(false)
    }
  }

  return (
    <div className="sheet-backdrop">
      <form className="sheet" onSubmit={submit}>
        <div className="sheet-head">
          <h2>{isNew ? 'Yeni ürün' : 'Ürünü düzenle'}</h2>
          <button type="button" className="icon-btn" onClick={cancel} aria-label="Kapat">
            <Icon name="close" />
          </button>
        </div>

        <div className="sheet-body">
          <section
            className={`photo-zone ${dragging ? 'is-drag' : ''}`}
            onDragOver={(e) => (e.preventDefault(), setDragging(true))}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              addFiles(e.dataTransfer.files)
            }}
          >
            <span className="field-label">Fotoğraflar</span>
            <div className="photo-grid">
              {images.map((img, i) => (
                <figure key={img.key} className={`photo ${img.failed ? 'failed' : ''}`}>
                  <img src={img.preview} alt="" />
                  {i === 0 && <span className="photo-cover">Kapak</span>}
                  {img.uploading && <span className="photo-status">Yükleniyor…</span>}
                  {img.failed && <span className="photo-status">Yüklenemedi</span>}
                  <div className="photo-tools">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Sola taşı">
                      <Icon name="left" size={18} />
                    </button>
                    <button type="button" onClick={() => removeAt(i)} aria-label="Fotoğrafı kaldır">
                      <Icon name="trash" size={18} />
                    </button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === images.length - 1} aria-label="Sağa taşı">
                      <Icon name="right" size={18} />
                    </button>
                  </div>
                </figure>
              ))}
              <button type="button" className="photo-add" onClick={() => fileInput.current.click()}>
                <Icon name="camera" size={30} />
                <span>Fotoğraf ekle</span>
              </button>
            </div>
            <p className="hint">İlk fotoğraf kapak olur. Telefondan galeriden birden fazla seçebilirsin.</p>
            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => {
                addFiles(e.target.files)
                e.target.value = ''
              }}
            />
          </section>

          <label>
            <span className="field-label">Ürün adı</span>
            <input value={form.title} onChange={set('title')} required placeholder="ör. Çiçekli Örgü Omuz Çantası" />
          </label>

          <label>
            <span className="field-label">Kategori</span>
            <select value={form.category} onChange={set('category')}>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="field-label">Açıklama</span>
            <textarea
              rows={4}
              value={form.description}
              onChange={set('description')}
              placeholder="Malzeme, teknik, ölçü, hikâyesi…"
            />
          </label>

          <label className="check">
            <input type="checkbox" checked={form.featured} onChange={set('featured')} />
            <span>Ana sayfanın en üstünde öne çıkar</span>
          </label>

          {error && <p className="form-error">{error}</p>}
        </div>

        <div className="sheet-foot">
          <button type="button" className="btn btn-ghost" onClick={cancel}>
            Vazgeç
          </button>
          <button className="btn btn-clay" disabled={saving}>
            {saving ? 'Kaydediliyor…' : isNew ? 'Ürünü ekle' : 'Kaydet'}
          </button>
        </div>
      </form>
    </div>
  )
}

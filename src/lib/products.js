import { supabase, isConfigured, BUCKET } from './supabase'
import { SEED_PRODUCTS } from './seed'

// "/seed/..." gibi yerel yollar ve tam URL'ler olduğu gibi, diğerleri storage yolu kabul edilir.
export function imageUrl(path) {
  if (!path) return ''
  if (path.startsWith('/') || path.startsWith('http')) return path
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}

export async function fetchProducts() {
  if (!isConfigured) return SEED_PRODUCTS
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('sort_order', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function saveProduct(product) {
  const { id, ...fields } = product
  const query = id
    ? supabase.from('products').update(fields).eq('id', id)
    : supabase.from('products').insert(fields)
  const { data, error } = await query.select().single()
  if (error) throw error
  return data
}

export async function deleteProduct(product) {
  const { error } = await supabase.from('products').delete().eq('id', product.id)
  if (error) throw error
  await removeImages(product.images)
}

export async function removeImages(paths) {
  const stored = paths.filter((p) => !p.startsWith('/') && !p.startsWith('http'))
  if (stored.length) await supabase.storage.from(BUCKET).remove(stored)
}

// Telefon fotoğrafları 3-8 MB olabiliyor: yüklemeden önce 1600px WebP'ye küçültülür (~200 KB).
export async function compressImage(file, maxSize = 1600, quality = 0.82) {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Görsel işlenemedi'))), 'image/webp', quality),
  )
}

export async function uploadImage(fileOrBlob) {
  const blob = await compressImage(fileOrBlob)
  const path = `${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.webp`
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' })
  if (error) throw error
  return path
}

// Başlangıç ürünlerini fotoğraflarıyla birlikte veritabanına aktarır.
export async function importSeedProducts(onProgress) {
  const total = SEED_PRODUCTS.length
  for (const [i, { id, images, ...seed }] of SEED_PRODUCTS.entries()) {
    onProgress?.(i, total)
    const blob = await fetch(images[0]).then((r) => r.blob())
    const path = await uploadImage(blob)
    await saveProduct({ ...seed, images: [path], sort_order: total - i })
  }
  onProgress?.(total, total)
}

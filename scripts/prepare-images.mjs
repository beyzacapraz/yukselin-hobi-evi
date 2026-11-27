// Tek seferlik: ham fotoğrafları web için küçültür ve public/ altına WebP olarak yazar.
// Kullanım: npm run images
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const OLD = '../yuksel-el-emegi/frontend/public/images'
const RAW = 'raw' // Instagram görselleri ve logo buraya konur

const seeds = {
  'nakis-aycicegi': '70408.jpg',
  'nakis-mavi-guller': '70409.jpg',
  'nakis-family-buket': '70410.jpg',
  'jut-kelebek': '70411.jpg',
  'mozaik-omuz-cantasi': '70412.jpg',
  'bebek-yelegi-lale': '70413.jpg',
  'bebek-yelegi-ayicik': '70414.jpg',
  'punch-gunbatimi-canta': '70417.jpg',
  'punch-balon-kasnak': '70418.jpg',
  'kagit-ip-canta-boncuk': '70419.jpg',
  'cicekli-orgu-canta': '70420.jpg',
  'halat-canta-hardal': '70421.jpg',
  'hasir-orgu-canta': '70422.jpg',
  'krem-hasir-sapka': '70423.jpg',
  'fiyonklu-sapka': '70424.jpg',
  'halat-sepet-seti': '70425.jpg',
}

mkdirSync('public/seed', { recursive: true })
mkdirSync('public/brand', { recursive: true })

for (const [slug, file] of Object.entries(seeds)) {
  await sharp(join(OLD, file))
    .rotate()
    .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(`public/seed/${slug}.webp`)
}

await sharp(join(OLD, '70416.jpg')).rotate().resize({ width: 1000 }).webp({ quality: 82 }).toFile('public/brand/yuksel.webp')

// Instagram görsellerinden fotoğraf kısımlarını kırp
await sharp(join(RAW, '3.png'))
  .extract({ left: 62, top: 400, width: 525, height: 690 })
  .webp({ quality: 82 })
  .toFile('public/brand/sergi.webp')
await sharp(join(RAW, '4.png'))
  .extract({ left: 0, top: 340, width: 1080, height: 1010 })
  .resize({ width: 1000 })
  .webp({ quality: 80 })
  .toFile('public/brand/atolye.webp')

await sharp(join(RAW, 'logo.jpg')).resize({ width: 640 }).webp({ quality: 88 }).toFile('public/brand/logo.webp')
// Favicon: logonun ortasındaki kedi
await sharp(join(RAW, 'logo.jpg'))
  .extract({ left: 380, top: 300, width: 260, height: 260 })
  .resize(192)
  .png()
  .toFile('public/favicon.png')

console.log('Görseller hazır.')

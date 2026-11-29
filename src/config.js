// Sitenin değiştirilebilir ayarları — linkler, kategoriler, metinler.
export const SITE = {
  name: "Yüksel'in Hobi Evi",
  tagline: 'El Emeği ve Tasarım',
  instagram: 'https://www.instagram.com/yukselinhobievi/',
  instagramHandle: '@yukselinhobievi',
  // Doğrudan Instagram mesaj (DM) ekranını açar
  instagramDM: 'https://ig.me/m/yukselinhobievi',
}

export const CATEGORIES = [
  { id: 'canta', label: 'Çanta' },
  { id: 'orgu', label: 'Örgü İşleri' }, // bebek yeleği, hırka, bere, atkı, şal
  { id: 'punch', label: 'Punch' },
  { id: 'nakis', label: 'Nakış' },
  { id: 'yastik', label: 'Yastık' },
  { id: 'sepet', label: 'Sepet' },
  { id: 'sapka', label: 'Şapka' },
  { id: 'dekor', label: 'Ev & Dekor' },
]

export const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? id

// Arama eşleştirmesi: ürün adı, marka ve kategoride arar; büyük/küçük harf ve aksan fark etmez
// ("kerastase" yazınca "Kérastase" bulunur). Menüdeki arama ile mağaza sayfası aynı kuralı kullanır.
export const normalize = (s) => (s || '').toLocaleLowerCase('en').normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export function matchesQuery(product, query) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return true
  const hay = normalize(`${product.name} ${product.brand} ${product.categoryName}`)
  return words.every((w) => hay.includes(w))
}

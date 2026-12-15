import { categories } from '../data/products'

export function formatPrice(value) {
  return `${Number(value || 0).toLocaleString('ru-RU')} ₽`
}

export function hasDiscount(product) {
  return Boolean(product && Number(product.discountPercent) > 0)
}

export function getFinalPrice(product) {
  if (!product) return 0
  const price = Number(product.price) || 0
  const discount = Number(product.discountPercent) || 0
  if (discount <= 0) return price
  return Math.round(price * (1 - discount / 100))
}

export function getCategoryTitle(category) {
  const found = categories.find((item) => item.value === category)
  return found ? found.title : category
}

export function filterProducts(products, { query = '', category = 'all', sort = 'default' } = {}) {
  let result = Array.isArray(products) ? [...products] : []
  const normalizedQuery = query.trim().toLowerCase()

  if (normalizedQuery) {
    result = result.filter((product) => product.title.toLowerCase().includes(normalizedQuery))
  }

  if (category !== 'all') {
    result = result.filter((product) => product.category === category)
  }

  switch (sort) {
    case 'price-asc':
      result.sort((a, b) => getFinalPrice(a) - getFinalPrice(b))
      break
    case 'price-desc':
      result.sort((a, b) => getFinalPrice(b) - getFinalPrice(a))
      break
    case 'title-asc':
      result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
      break
    default:
      break
  }

  return result
}

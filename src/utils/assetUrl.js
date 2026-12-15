// Формирует путь к файлу из public/ с учётом базового пути приложения.
// На GitHub Pages проект опубликован по подпути /kr5-vue-shop/,
// поэтому абсолютные пути вида "/images/product-1.jpg" там не сработают.
export function assetUrl(path) {
  if (!path) return ''

  const value = String(path)

  if (/^(https?:)?\/\//.test(value) || value.startsWith('data:')) {
    return value
  }

  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${value.replace(/^\//, '')}`
}

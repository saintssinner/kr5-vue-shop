// Справочные данные каталога.
// Сами товары хранятся в public/products.json и загружаются через src/api/productsApi.js
// (подготовка к подключению backend API, повышенный уровень КР №5).

export const categories = [
  { value: 'bags', title: 'Рюкзаки и сумки' },
  { value: 'stationery', title: 'Канцтовары' },
  { value: 'tech', title: 'Техника' },
  { value: 'light', title: 'Освещение' }
]

export const sortOptions = [
  { value: 'default', title: 'По умолчанию' },
  { value: 'price-asc', title: 'Сначала дешевле' },
  { value: 'price-desc', title: 'Сначала дороже' },
  { value: 'title-asc', title: 'По названию (А–Я)' }
]

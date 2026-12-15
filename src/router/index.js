import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../views/HomePage.vue'
import CatalogPage from '../views/CatalogPage.vue'
import ProductPage from '../views/ProductPage.vue'
import OrderPage from '../views/OrderPage.vue'
import CartPage from '../views/CartPage.vue'
import NotFoundPage from '../views/NotFoundPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { title: 'Главная' }
  },
  {
    path: '/catalog',
    name: 'catalog',
    component: CatalogPage,
    meta: { title: 'Каталог товаров' }
  },
  {
    path: '/catalog/:productId',
    name: 'product',
    component: ProductPage,
    meta: { title: 'Страница товара' }
  },
  {
    path: '/order',
    name: 'order',
    component: OrderPage,
    meta: { title: 'Оставить заявку' }
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartPage,
    meta: { title: 'Корзина' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage,
    meta: { title: 'Страница не найдена' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} — Зачётка`
    : 'Зачётка — учебный магазин'
})

export default router

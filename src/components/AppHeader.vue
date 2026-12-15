<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink class="logo" to="/">🎓 Зачётка</RouterLink>

      <nav class="site-nav" aria-label="Основная навигация">
        <RouterLink
          class="site-nav__link"
          :class="{ 'site-nav__link--active': isActive('/') }"
          :aria-current="isActive('/') ? 'page' : undefined"
          to="/"
        >
          Главная
        </RouterLink>
        <RouterLink
          class="site-nav__link"
          :class="{ 'site-nav__link--active': isActive('/catalog') }"
          :aria-current="isActive('/catalog') ? 'page' : undefined"
          to="/catalog"
        >
          Каталог
        </RouterLink>
        <RouterLink
          class="site-nav__link"
          :class="{ 'site-nav__link--active': isActive('/order') }"
          :aria-current="isActive('/order') ? 'page' : undefined"
          to="/order"
        >
          Заявка
        </RouterLink>
        <RouterLink
          class="site-nav__link site-nav__link--cart"
          :class="{ 'site-nav__link--active': isActive('/cart') }"
          :aria-current="isActive('/cart') ? 'page' : undefined"
          to="/cart"
        >
          🛒 Корзина
          <span v-if="totalCount > 0" class="cart-badge" :aria-label="`Товаров в корзине: ${totalCount}`">
            {{ totalCount }}
          </span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useCart } from '../composables/useCart'

const route = useRoute()
const { totalCount } = useCart()

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm) var(--space-lg);
  width: min(100% - 32px, 1200px);
  min-height: var(--header-h);
  margin-inline: auto;
  padding-block: var(--space-xs);
}

.logo {
  font-size: 20px;
  font-weight: 800;
  color: var(--color-text);
  text-decoration: none;
  white-space: nowrap;
}

.site-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.site-nav__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s, color 0.2s;
}

.site-nav__link:hover {
  background: var(--color-bg);
}

.site-nav__link--active {
  color: var(--color-primary);
  background: var(--color-primary-soft);
}

.site-nav__link:focus-visible {
  outline: 3px solid rgb(79 70 229 / 0.35);
  outline-offset: 2px;
}

.cart-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--color-primary);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}
</style>

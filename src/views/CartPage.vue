<template>
  <div class="cart-page">
    <nav aria-label="Хлебные крошки">
      <ol class="breadcrumbs">
        <li><RouterLink to="/">Главная</RouterLink></li>
        <li aria-current="page">Корзина</li>
      </ol>
    </nav>

    <div class="page-head">
      <h1 class="page-title">Корзина</h1>
      <p>Корзина сохраняется в браузере (localStorage) и не пропадает после перезагрузки страницы.</p>
    </div>

    <div v-if="isLoading" class="status-box" aria-live="polite">
      <div class="spinner" aria-hidden="true"></div>
      <p>Загружаем товары корзины…</p>
    </div>

    <div v-else-if="error" class="status-box status-box--error" role="alert">
      <p>{{ error }}</p>
      <button class="btn btn--primary btn--small" type="button" @click="loadProducts">
        Повторить загрузку
      </button>
    </div>

    <template v-else>
      <div v-if="cartLines.length === 0" class="status-box">
        <p>Ваша корзина пока пуста.</p>
        <RouterLink class="btn btn--primary" to="/catalog">Перейти в каталог</RouterLink>
      </div>

      <template v-else>
        <ul class="cart-list">
          <li v-for="line in cartLines" :key="line.id" class="cart-item">
            <RouterLink
              class="cart-item__media"
              :to="`/catalog/${line.id}`"
              :aria-label="`Открыть товар: ${line.title}`"
            >
              <img
                v-if="line.image"
                class="cart-item__image"
                :src="assetUrl(line.image)"
                alt=""
                width="800"
                height="800"
                loading="lazy"
              >
            </RouterLink>

            <div class="cart-item__info">
              <RouterLink class="cart-item__title" :to="`/catalog/${line.id}`">
                {{ line.title }}
              </RouterLink>
              <p class="cart-item__meta">
                {{ formatPrice(line.finalPrice) }} / шт.
                <span v-if="line.discountPercent > 0" class="badge-discount">−{{ line.discountPercent }}%</span>
              </p>
              <p v-if="!line.isAvailable" class="cart-item__unavailable">Товара нет в наличии</p>
            </div>

            <div class="cart-item__controls">
              <div class="quantity" role="group" :aria-label="`Количество товара «${line.title}»`">
                <button
                  class="quantity__btn"
                  type="button"
                  :aria-label="`Уменьшить количество: ${line.title}`"
                  @click="decreaseQuantity(line.id)"
                >
                  −
                </button>
                <span class="quantity__value">{{ line.quantity }}</span>
                <button
                  class="quantity__btn"
                  type="button"
                  :aria-label="`Увеличить количество: ${line.title}`"
                  @click="increaseQuantity(line.id)"
                >
                  +
                </button>
              </div>
              <p class="cart-item__sum">{{ formatPrice(line.finalPrice * line.quantity) }}</p>
              <button class="link-button cart-item__remove" type="button" @click="removeFromCart(line.id)">
                Удалить
              </button>
            </div>
          </li>
        </ul>

        <section class="cart-summary" aria-labelledby="cart-summary-title">
          <h2 id="cart-summary-title" class="cart-summary__title">Итого</h2>

          <dl class="cart-summary__list">
            <div class="cart-summary__row">
              <dt>Товаров</dt>
              <dd>{{ totalCount }} шт.</dd>
            </div>
            <div v-if="totalDiscount > 0" class="cart-summary__row">
              <dt>Скидка по акциям</dt>
              <dd>−{{ formatPrice(totalDiscount) }}</dd>
            </div>
            <div class="cart-summary__row cart-summary__row--total">
              <dt>Сумма к оплате</dt>
              <dd>{{ formatPrice(totalPrice) }}</dd>
            </div>
          </dl>

          <div class="cart-summary__actions">
            <RouterLink class="btn btn--primary" to="/order">Оформить заявку</RouterLink>
            <button class="btn btn--ghost" type="button" @click="handleClearCart">Очистить корзину</button>
          </div>
        </section>
      </template>
    </template>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { getProducts } from '../api/productsApi'
import { useCart } from '../composables/useCart'
import { formatPrice, getFinalPrice } from '../utils/productUtils'
import { assetUrl } from '../utils/assetUrl'

const { cartItems, totalCount, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } =
  useCart()

const catalogProducts = ref([])
const isLoading = ref(true)
const error = ref('')

let activeController = null

async function loadProducts() {
  const currentController = new AbortController()
  if (activeController) activeController.abort()
  activeController = currentController

  isLoading.value = true
  error.value = ''

  try {
    const data = await getProducts({ signal: currentController.signal })
    if (currentController.signal.aborted) return
    catalogProducts.value = Array.isArray(data) ? data : []
  } catch (err) {
    if (err.name === 'AbortError') return
    error.value = 'Не удалось загрузить товары корзины. Попробуйте повторить загрузку.'
  } finally {
    if (activeController === currentController) isLoading.value = false
  }
}

// Соединяем сохранённые в корзине позиции с актуальными данными товаров из API
const cartLines = computed(() => {
  return cartItems.value
    .map((item) => {
      const product = catalogProducts.value.find((entry) => entry.id === item.id)
      if (!product) return null

      return {
        ...product,
        quantity: item.quantity,
        finalPrice: getFinalPrice(product)
      }
    })
    .filter(Boolean)
})

const totalPrice = computed(() =>
  cartLines.value.reduce((sum, line) => sum + line.finalPrice * line.quantity, 0)
)

const totalDiscount = computed(() =>
  cartLines.value.reduce(
    (sum, line) => sum + (line.price - line.finalPrice) * line.quantity,
    0
  )
)

function handleClearCart() {
  clearCart()
}

onMounted(loadProducts)

onBeforeUnmount(() => {
  if (activeController) activeController.abort()
})
</script>

<style scoped>
.cart-page {
  display: grid;
  gap: var(--space-lg);
}

.cart-page .page-head {
  margin-bottom: 0;
}

.cart-list {
  display: grid;
  gap: var(--space-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.cart-item {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: var(--space-md);
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.cart-item__media {
  display: block;
  overflow: hidden;
  border-radius: var(--radius-sm);
  background: #f1f2f7;
}

.cart-item__image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.cart-item__info {
  display: grid;
  align-content: center;
  gap: 4px;
  min-width: 0;
}

.cart-item__title {
  color: var(--color-text);
  font-weight: 700;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.cart-item__title:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

.cart-item__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-xs);
  margin: 0;
  color: var(--color-muted);
  font-size: 14px;
}

.cart-item__unavailable {
  margin: 0;
  color: var(--color-danger);
  font-size: 13px;
  font-weight: 600;
}

.cart-item__controls {
  display: flex;
  flex-wrap: wrap;
  grid-column: 1 / -1;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

.quantity {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
}

.quantity__btn {
  width: 38px;
  height: 38px;
  border: none;
  background: transparent;
  color: var(--color-text);
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
}

.quantity__btn:hover {
  background: var(--color-bg);
}

.quantity__value {
  min-width: 34px;
  text-align: center;
  font-weight: 700;
}

.cart-item__sum {
  margin: 0;
  font-weight: 800;
  white-space: nowrap;
}

.cart-item__remove {
  color: var(--color-danger);
}

.cart-summary {
  display: grid;
  gap: var(--space-md);
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.cart-summary__title {
  margin: 0;
  font-size: 20px;
}

.cart-summary__list {
  display: grid;
  gap: var(--space-xs);
  margin: 0;
}

.cart-summary__row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-sm);
}

.cart-summary__row dt {
  color: var(--color-muted);
}

.cart-summary__row dd {
  margin: 0;
  font-weight: 700;
}

.cart-summary__row--total {
  padding-top: var(--space-xs);
  border-top: 1px solid var(--color-border);
  font-size: 18px;
}

.cart-summary__row--total dd,
.cart-summary__row--total dt {
  color: var(--color-text);
  font-weight: 800;
}

.cart-summary__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

@media (min-width: 768px) {
  .cart-item {
    grid-template-columns: 96px minmax(0, 1fr) auto;
    align-items: center;
  }

  .cart-item__controls {
    grid-column: auto;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--space-xs);
  }

  .cart-summary {
    justify-self: end;
    width: min(100%, 420px);
  }
}
</style>

<template>
  <div class="product-page">
    <nav aria-label="Хлебные крошки">
      <ol class="breadcrumbs">
        <li><RouterLink to="/">Главная</RouterLink></li>
        <li><RouterLink to="/catalog">Каталог</RouterLink></li>
        <li aria-current="page">{{ product ? product.title : 'Товар' }}</li>
      </ol>
    </nav>

    <RouterLink class="back-link" to="/catalog">← Назад в каталог</RouterLink>

    <div v-if="isLoading" class="status-box" aria-live="polite">
      <div class="spinner" aria-hidden="true"></div>
      <p>Загружаем товар…</p>
    </div>

    <div v-else-if="error" class="status-box status-box--error" role="alert">
      <p>{{ error }}</p>
      <button class="btn btn--primary btn--small" type="button" @click="loadProduct">
        Повторить загрузку
      </button>
    </div>

    <article v-else-if="product" class="product-details">
      <div class="product-details__media">
        <img
          v-if="product.image"
          class="product-details__image"
          :src="assetUrl(product.image)"
          :alt="product.title"
          width="800"
          height="800"
        >
      </div>

      <div class="product-details__content">
        <p class="product-details__category">{{ getCategoryTitle(product.category) }}</p>
        <h1 class="product-details__title">{{ product.title }}</h1>

        <div class="product-details__prices">
          <span class="product-details__price">{{ formatPrice(getFinalPrice(product)) }}</span>
          <template v-if="hasDiscount(product)">
            <span class="price--old">{{ formatPrice(product.price) }}</span>
            <span class="badge-discount">−{{ product.discountPercent }}%</span>
          </template>
        </div>

        <p class="product-details__description">{{ product.description }}</p>

        <dl class="product-meta">
          <div class="product-meta__row">
            <dt>Рейтинг</dt>
            <dd>★ {{ product.rating }} из 5</dd>
          </div>
          <div class="product-meta__row">
            <dt>Наличие</dt>
            <dd
              :class="product.isAvailable ? 'product-meta__in' : 'product-meta__out'"
            >
              {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}
            </dd>
          </div>
          <div class="product-meta__row">
            <dt>Категория</dt>
            <dd>{{ getCategoryTitle(product.category) }}</dd>
          </div>
          <div class="product-meta__row">
            <dt>Артикул</dt>
            <dd>ZACH-{{ String(product.id).padStart(3, '0') }}</dd>
          </div>
        </dl>

        <div class="product-details__actions">
          <button
            class="btn btn--primary"
            type="button"
            :disabled="!product.isAvailable"
            @click="handleAddToCart"
          >
            {{ product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии' }}
          </button>

          <RouterLink
            class="btn btn--ghost"
            :to="{ path: '/order', query: { productId: product.id } }"
          >
            Оставить заявку
          </RouterLink>
        </div>

        <p v-if="addedMessage" class="form-message form-message--success" role="status">
          {{ addedMessage }}
          <RouterLink class="added-message__link" to="/cart">Перейти в корзину</RouterLink>
        </p>
      </div>
    </article>

    <div v-else class="status-box product-not-found">
      <h2>Товар не найден</h2>
      <p>Проверьте адрес страницы или вернитесь в каталог.</p>
      <RouterLink class="btn btn--primary" to="/catalog">Вернуться в каталог</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProductById } from '../api/productsApi'
import { useCart } from '../composables/useCart'
import { formatPrice, getCategoryTitle, getFinalPrice, hasDiscount } from '../utils/productUtils'
import { assetUrl } from '../utils/assetUrl'

const route = useRoute()
const { addToCart } = useCart()

const product = ref(null)
const isLoading = ref(true)
const error = ref('')
const addedMessage = ref('')

let activeController = null
let messageTimer = null

const productId = computed(() => route.params.productId)

async function loadProduct() {
  const currentController = new AbortController()
  if (activeController) activeController.abort()
  activeController = currentController

  isLoading.value = true
  error.value = ''
  product.value = null
  addedMessage.value = ''

  try {
    const found = await getProductById(productId.value, { signal: currentController.signal })
    if (currentController.signal.aborted) return
    product.value = found
  } catch (err) {
    if (err.name === 'AbortError') return
    error.value = 'Не удалось загрузить товар. Попробуйте повторить загрузку.'
  } finally {
    if (activeController === currentController) isLoading.value = false
  }
}

function handleAddToCart() {
  if (!product.value || !product.value.isAvailable) return

  addToCart(product.value)
  addedMessage.value = `Товар «${product.value.title}» добавлен в корзину.`

  if (messageTimer) clearTimeout(messageTimer)
  messageTimer = setTimeout(() => {
    addedMessage.value = ''
  }, 4000)
}

watch(
  productId,
  () => {
    loadProduct()
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  if (activeController) activeController.abort()
  if (messageTimer) clearTimeout(messageTimer)
})
</script>

<style scoped>
.product-page {
  display: grid;
  gap: var(--space-md);
}

.back-link {
  width: fit-content;
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
}

.back-link:hover {
  text-decoration: underline;
}

.product-details {
  display: grid;
  gap: var(--space-lg);
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.product-details__media {
  overflow: hidden;
  border-radius: var(--radius-md);
  background: #f1f2f7;
}

.product-details__image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.product-details__content {
  display: grid;
  align-content: start;
  gap: var(--space-sm);
}

.product-details__category {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.product-details__title {
  margin: 0;
  font-size: clamp(24px, 4vw, 34px);
}

.product-details__prices {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-sm);
}

.product-details__price {
  font-size: 30px;
  font-weight: 800;
  color: var(--color-primary);
}

.product-details__description {
  margin: 0;
  color: var(--color-muted);
  font-size: 16px;
}

.product-meta {
  display: grid;
  gap: var(--space-xs);
  margin: 0;
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg);
}

.product-meta__row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-sm);
}

.product-meta dt {
  color: var(--color-muted);
}

.product-meta dd {
  margin: 0;
  font-weight: 600;
}

.product-meta__in {
  color: var(--color-success);
}

.product-meta__out {
  color: var(--color-danger);
}

.product-details__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
}

.added-message__link {
  color: inherit;
}

.product-not-found h2 {
  margin: 0;
}

@media (min-width: 900px) {
  .product-details {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
  }
}
</style>

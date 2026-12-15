<template>
  <div class="catalog-page">
    <nav aria-label="Хлебные крошки">
      <ol class="breadcrumbs">
        <li><RouterLink to="/">Главная</RouterLink></li>
        <li aria-current="page">Каталог</li>
      </ol>
    </nav>

    <div class="page-head">
      <h1 class="page-title">Каталог товаров</h1>
      <p>Все товары для учёбы: от ручек до техники. Используйте поиск, категории и сортировку.</p>
    </div>

    <CatalogControls
      v-model:search="searchQuery"
      v-model:category="selectedCategory"
      v-model:sort="sortType"
    />

    <p v-if="addedMessage" class="form-message form-message--success added-message" role="status">
      {{ addedMessage }}
      <RouterLink class="added-message__link" to="/cart">Перейти в корзину</RouterLink>
    </p>

    <div class="catalog-summary">
      <p class="catalog-summary__count" aria-live="polite">
        <template v-if="isLoading">Загрузка товаров…</template>
        <template v-else-if="error">Каталог недоступен</template>
        <template v-else>
          Найдено товаров: <strong>{{ visibleProducts.length }}</strong> из {{ products.length }}
        </template>
      </p>
      <RouterLink class="catalog-summary__link" to="/cart">
        🛒 В корзине: <strong>{{ totalCount }}</strong>
      </RouterLink>
    </div>

    <div v-if="error" class="status-box status-box--error" role="alert">
      <p>{{ error }}</p>
      <button class="btn btn--primary btn--small" type="button" @click="loadProducts">
        Повторить загрузку
      </button>
    </div>

    <ProductList
      v-else
      :products="visibleProducts"
      :loading="isLoading"
      @add-to-cart="handleAddToCart"
    />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import CatalogControls from '../components/CatalogControls.vue'
import ProductList from '../components/ProductList.vue'
import { getProducts } from '../api/productsApi'
import { useCart } from '../composables/useCart'
import { filterProducts } from '../utils/productUtils'

const { totalCount, addToCart } = useCart()

const searchQuery = ref('')
const selectedCategory = ref('all')
const sortType = ref('default')

const products = ref([])
const isLoading = ref(true)
const error = ref('')

let activeController = null
let messageTimer = null

const addedMessage = ref('')

const visibleProducts = computed(() =>
  filterProducts(products.value, {
    query: searchQuery.value,
    category: selectedCategory.value,
    sort: sortType.value
  })
)

async function loadProducts() {
  const currentController = new AbortController()
  if (activeController) activeController.abort()
  activeController = currentController

  isLoading.value = true
  error.value = ''

  try {
    const data = await getProducts({ signal: currentController.signal })
    if (currentController.signal.aborted) return
    products.value = Array.isArray(data) ? data : []
  } catch (err) {
    if (err.name === 'AbortError') return
    error.value = 'Не удалось загрузить каталог товаров. Попробуйте повторить загрузку.'
  } finally {
    if (activeController === currentController) isLoading.value = false
  }
}

function handleAddToCart(product) {
  if (!product || !product.isAvailable) return

  addToCart(product)
  addedMessage.value = `Товар «${product.title}» добавлен в корзину.`

  if (messageTimer) clearTimeout(messageTimer)
  messageTimer = setTimeout(() => {
    addedMessage.value = ''
  }, 4000)
}

onMounted(loadProducts)

onBeforeUnmount(() => {
  if (activeController) activeController.abort()
  if (messageTimer) clearTimeout(messageTimer)
})
</script>

<style scoped>
.catalog-page {
  display: grid;
  gap: var(--space-lg);
}

.page-head {
  margin-bottom: 0;
}

.catalog-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

.catalog-summary__count,
.catalog-summary__link {
  margin: 0;
  color: var(--color-muted);
}

.catalog-summary__link {
  text-decoration: none;
  font-weight: 600;
}

.catalog-summary__link:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

.added-message {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

.added-message__link {
  color: inherit;
}
</style>

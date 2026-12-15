<template>
  <section class="products-section" aria-labelledby="products-title">
    <h2 id="products-title" class="visually-hidden">Список товаров</h2>

    <div v-if="loading" class="products-grid" aria-hidden="true">
      <div v-for="n in 6" :key="n" class="product-skeleton">
        <div class="product-skeleton__image"></div>
        <div class="product-skeleton__body">
          <div class="product-skeleton__line"></div>
          <div class="product-skeleton__line product-skeleton__line--short"></div>
          <div class="product-skeleton__line product-skeleton__line--button"></div>
        </div>
      </div>
    </div>

    <div v-else-if="products.length > 0" class="products-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @add-to-cart="$emit('add-to-cart', $event)"
      />
    </div>

    <div v-else class="status-box">
      <p>По выбранным условиям товары не найдены.</p>
      <p class="form-hint">Попробуйте изменить поисковый запрос или выбрать другую категорию.</p>
    </div>
  </section>
</template>

<script setup>
import ProductCard from './ProductCard.vue'

defineProps({
  products: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['add-to-cart'])
</script>

<style scoped>
.products-section {
  display: grid;
  gap: var(--space-md);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--space-md);
}

.product-skeleton {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.product-skeleton__image {
  aspect-ratio: 1 / 1;
  background: #e8eaf1;
  animation: pulse 1.2s ease-in-out infinite;
}

.product-skeleton__body {
  display: grid;
  gap: 10px;
  padding: var(--space-md);
}

.product-skeleton__line {
  height: 14px;
  border-radius: 999px;
  background: #e8eaf1;
  animation: pulse 1.2s ease-in-out infinite;
}

.product-skeleton__line--short {
  width: 60%;
}

.product-skeleton__line--button {
  height: 36px;
  margin-top: 8px;
  border-radius: var(--radius-sm);
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.55;
  }
}

@media (max-width: 560px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>

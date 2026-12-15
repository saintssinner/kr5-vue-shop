<template>
  <article class="product-card" :class="{ 'product-card--unavailable': !product.isAvailable }">
    <RouterLink
      class="product-card__media"
      :to="`/catalog/${product.id}`"
      :aria-label="`Открыть товар: ${product.title}`"
    >
      <img
        v-if="product.image"
        class="product-card__image"
        :src="assetUrl(product.image)"
        alt=""
        width="800"
        height="800"
        loading="lazy"
      >
    </RouterLink>

    <div class="product-card__body">
      <p class="product-card__category">{{ getCategoryTitle(product.category) }}</p>

      <h3 class="product-card__title">
        <RouterLink class="product-card__title-link" :to="`/catalog/${product.id}`">
          {{ product.title }}
        </RouterLink>
      </h3>

      <p class="product-card__description">{{ product.description }}</p>

      <p class="product-card__meta">
        <span class="product-card__rating" :aria-label="`Рейтинг ${product.rating} из 5`">
          ★ {{ product.rating }}
        </span>
        <span
          class="product-card__status"
          :class="product.isAvailable ? 'product-card__status--in' : 'product-card__status--out'"
        >
          {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}
        </span>
      </p>

      <div class="product-card__footer">
        <p class="product-card__prices">
          <span v-if="hasDiscount(product)" class="badge-discount">−{{ product.discountPercent }}%</span>
          <span class="price">{{ formatPrice(getFinalPrice(product)) }}</span>
          <span v-if="hasDiscount(product)" class="price--old">{{ formatPrice(product.price) }}</span>
        </p>

        <div class="product-card__actions">
          <RouterLink class="btn btn--ghost btn--small" :to="`/catalog/${product.id}`">
            Подробнее
          </RouterLink>
          <button
            class="btn btn--primary btn--small"
            type="button"
            :disabled="!product.isAvailable"
            @click="$emit('add-to-cart', product)"
          >
            {{ product.isAvailable ? 'В корзину' : 'Недоступно' }}
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { formatPrice, getCategoryTitle, getFinalPrice, hasDiscount } from '../utils/productUtils'
import { assetUrl } from '../utils/assetUrl'

defineProps({
  product: {
    type: Object,
    required: true
  }
})

defineEmits(['add-to-cart'])
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.product-card--unavailable {
  opacity: 0.8;
}

.product-card__media {
  display: block;
  background: #f1f2f7;
}

.product-card__image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.product-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--space-xs);
  padding: var(--space-md);
}

.product-card__category {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.product-card__title {
  margin: 0;
  font-size: 18px;
  overflow-wrap: anywhere;
}

.product-card__title-link {
  color: inherit;
  text-decoration: none;
}

.product-card__title-link:hover,
.product-card__title-link:focus-visible {
  color: var(--color-primary);
  text-decoration: underline;
}

.product-card__description {
  flex: 1;
  margin: 0;
  font-size: 14px;
  color: var(--color-muted);
  overflow-wrap: anywhere;
}

.product-card__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-sm);
  margin: 0;
  font-size: 14px;
}

.product-card__rating {
  font-weight: 700;
  color: #92400e;
}

.product-card__status--in {
  color: var(--color-success);
  font-weight: 600;
}

.product-card__status--out {
  color: var(--color-danger);
  font-weight: 600;
}

.product-card__footer {
  display: grid;
  gap: var(--space-sm);
  margin-top: var(--space-xs);
}

.product-card__prices {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-xs);
  margin: 0;
}

.product-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.product-card__actions .btn {
  flex: 1 1 auto;
}
</style>

<template>
  <form class="catalog-controls" aria-label="Поиск и фильтры каталога" @submit.prevent>
    <SearchInput
      v-model="searchModel"
      input-id="catalog-search"
      label="Поиск товара"
      placeholder="Введите название товара"
    />

    <div class="catalog-controls__group">
      <label class="catalog-controls__label" for="category-filter">Категория</label>
      <select id="category-filter" v-model="categoryModel" class="catalog-controls__select">
        <option value="all">Все категории</option>
        <option v-for="category in categories" :key="category.value" :value="category.value">
          {{ category.title }}
        </option>
      </select>
    </div>

    <div class="catalog-controls__group">
      <label class="catalog-controls__label" for="sort-select">Сортировка</label>
      <select id="sort-select" v-model="sortModel" class="catalog-controls__select">
        <option v-for="option in sortOptions" :key="option.value" :value="option.value">
          {{ option.title }}
        </option>
      </select>
    </div>
  </form>
</template>

<script setup>
import SearchInput from './SearchInput.vue'
import { categories, sortOptions } from '../data/products'

// Именованные компонентные v-model: search, category, sort
const searchModel = defineModel('search', {
  type: String,
  default: ''
})

const categoryModel = defineModel('category', {
  type: String,
  default: 'all'
})

const sortModel = defineModel('sort', {
  type: String,
  default: 'default'
})
</script>

<style scoped>
.catalog-controls {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-md);
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.catalog-controls__group {
  display: grid;
  gap: 6px;
}

.catalog-controls__label {
  font-size: 14px;
  font-weight: 600;
}

.catalog-controls__select {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.catalog-controls__select:focus-visible {
  outline: 3px solid rgb(79 70 229 / 0.35);
  border-color: var(--color-primary);
}

@media (max-width: 768px) {
  .catalog-controls {
    grid-template-columns: 1fr;
  }
}
</style>

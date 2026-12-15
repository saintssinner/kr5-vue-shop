<template>
  <div class="search-input">
    <label class="search-input__label" :for="inputId">{{ label }}</label>

    <input
      :id="inputId"
      v-model="model"
      class="search-input__control"
      type="search"
      :placeholder="placeholder"
      autocomplete="off"
    >
  </div>
</template>

<script setup>
// Компонентный v-model: родитель использует компонент как обычное поле
// <SearchInput v-model="searchQuery" />
const model = defineModel({
  type: String,
  default: ''
})

defineProps({
  inputId: {
    type: String,
    default: 'search-input'
  },
  label: {
    type: String,
    default: 'Поиск'
  },
  placeholder: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.search-input {
  display: grid;
  gap: 6px;
}

.search-input__label {
  font-size: 14px;
  font-weight: 600;
}

.search-input__control {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.search-input__control:focus-visible {
  outline: 3px solid rgb(79 70 229 / 0.35);
  border-color: var(--color-primary);
}
</style>

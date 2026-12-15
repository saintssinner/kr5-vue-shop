<template>
  <div class="not-found-page">
    <div class="status-box">
      <p class="not-found-page__code" aria-hidden="true">404</p>
      <h1>Страница не найдена</h1>
      <p>Возможно, адрес введён неправильно или такой страницы больше не существует.</p>
      <p class="not-found-page__path">Запрошенный путь: <code>{{ route.fullPath }}</code></p>

      <div class="not-found-page__actions">
        <RouterLink class="btn btn--primary" to="/">Вернуться на главную</RouterLink>
        <RouterLink class="btn btn--ghost" to="/catalog">Открыть каталог</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style scoped>
.not-found-page__code {
  margin: 0;
  font-size: clamp(56px, 12vw, 96px);
  font-weight: 800;
  line-height: 1;
  color: var(--color-primary);
  opacity: 0.85;
}

.not-found-page h1 {
  margin: 0;
  font-size: clamp(22px, 4vw, 30px);
}

.not-found-page__path {
  margin: 0;
  color: var(--color-muted);
  font-size: 14px;
  overflow-wrap: anywhere;
}

.not-found-page__path code {
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--color-bg);
  color: var(--color-text);
}

.not-found-page__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-sm);
  margin-top: var(--space-xs);
}
</style>

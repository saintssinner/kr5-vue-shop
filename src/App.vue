<template>
  <div class="app">
    <a class="skip-link" href="#main">Перейти к содержимому</a>

    <AppHeader />

    <main id="main" class="app-main">
      <RouterView />
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-main {
  flex: 1;
  width: min(100% - 32px, 1200px);
  margin-inline: auto;
  padding-block: var(--space-lg) var(--space-xl);
}
</style>

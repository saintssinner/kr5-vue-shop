<template>
  <footer class="site-footer">
    <div class="footer-grid">
      <div>
        <h3>🎓 Зачётка</h3>
        <p>Учебный магазин: канцтовары, аксессуары и техника для учёбы.</p>
      </div>
      <div>
        <h3>Навигация</h3>
        <ul class="footer-nav">
          <li><RouterLink to="/">Главная</RouterLink></li>
          <li><RouterLink to="/catalog">Каталог</RouterLink></li>
          <li><RouterLink to="/order">Заявка</RouterLink></li>
          <li><RouterLink to="/cart">Корзина</RouterLink></li>
        </ul>
      </div>
      <div>
        <h3>Контакты</h3>
        <ul class="footer-nav">
          <li><a href="mailto:info@zachetka.example">info@zachetka.example</a></li>
          <li><a href="tel:+78000000000">8 (800) 000-00-00</a></li>
          <li>г. Москва, ул. Студенческая, 12</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        © 2026 «Зачётка». Контрольная работа №5 — SPA на Vue 3 + Vite.
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: var(--space-xl);
  background: #111827;
  color: #cbd5e1;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
  width: min(100% - 32px, 1200px);
  margin-inline: auto;
  padding-block: var(--space-xl);
}

.footer-grid h3 {
  margin-bottom: var(--space-xs);
  color: #ffffff;
  font-size: 16px;
}

.footer-grid p {
  margin: 0;
}

.footer-grid a {
  color: #cbd5e1;
  text-decoration: none;
}

.footer-grid a:hover {
  color: #ffffff;
}

.footer-nav {
  display: grid;
  gap: var(--space-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-bottom {
  padding-block: var(--space-md);
  border-top: 1px solid rgb(255 255 255 / 0.12);
  font-size: 14px;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.2fr 1fr 1fr;
  }
}
</style>

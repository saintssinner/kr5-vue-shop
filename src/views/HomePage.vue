<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero__content">
        <span class="hero__badge">Учебный сезон 2026/2027</span>
        <h1 class="hero__title">Всё для учёбы в одном месте</h1>
        <p class="hero__text">
          Канцтовары, рюкзаки, техника и освещение для школы и университета.
          Соберём заказ за один день и доставим в удобный пункт выдачи.
        </p>
        <div class="hero__actions">
          <RouterLink class="btn btn--primary" to="/catalog">Смотреть каталог</RouterLink>
          <RouterLink class="btn btn--ghost" to="/order">Оставить заявку</RouterLink>
        </div>
      </div>

      <img
        class="hero__image"
        :src="heroImage"
        alt="Три весёлых персонажа учебного магазина «Зачётка»"
        width="1200"
        height="338"
      >
    </section>

    <section class="home-section" aria-labelledby="features-title">
      <h2 id="features-title" class="home-section__title">Почему выбирают «Зачётку»</h2>

      <div class="features-grid">
        <article class="feature-card">
          <div class="feature-card__icon" aria-hidden="true">🚚</div>
          <h3>Доставка за 1–3 дня</h3>
          <p>Привозим заказ в пункт выдачи или курьером до двери.</p>
        </article>
        <article class="feature-card">
          <div class="feature-card__icon" aria-hidden="true">🛡️</div>
          <h3>Гарантия на товары</h3>
          <p>На всю технику действует гарантия от 12 месяцев.</p>
        </article>
        <article class="feature-card">
          <div class="feature-card__icon" aria-hidden="true">💳</div>
          <h3>Удобная оплата</h3>
          <p>Карта, СБП или оплата при получении заказа.</p>
        </article>
        <article class="feature-card">
          <div class="feature-card__icon" aria-hidden="true">💬</div>
          <h3>Поддержка 24/7</h3>
          <p>Отвечаем на вопросы в чате и по телефону в любое время.</p>
        </article>
      </div>
    </section>

    <section class="home-section" aria-labelledby="steps-title">
      <h2 id="steps-title" class="home-section__title">Как сделать заказ</h2>

      <ol class="steps-list">
        <li class="step-card">
          <span class="step-card__num">1</span>
          <div>
            <h3>Выберите товары</h3>
            <p>Воспользуйтесь поиском, фильтром по категории и сортировкой в каталоге.</p>
          </div>
        </li>
        <li class="step-card">
          <span class="step-card__num">2</span>
          <div>
            <h3>Добавьте в корзину</h3>
            <p>Корзина сохраняется в браузере и помнит выбранные товары.</p>
          </div>
        </li>
        <li class="step-card">
          <span class="step-card__num">3</span>
          <div>
            <h3>Оставьте заявку</h3>
            <p>Менеджер свяжется с вами и подтвердит состав заказа.</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="cta">
      <h2>Не нашли нужный товар?</h2>
      <p>Оставьте заявку — подберём и привезём под заказ в течение недели.</p>
      <div class="cta__actions">
        <RouterLink class="btn btn--ghost" to="/order">Оставить заявку</RouterLink>
        <RouterLink class="btn cta__light-btn" to="/catalog">Перейти в каталог</RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { assetUrl } from '../utils/assetUrl'

const heroImage = assetUrl('images/hero.jpg')
</script>

<style scoped>
.home-page {
  display: grid;
  gap: var(--space-xl);
}

.hero {
  display: grid;
  gap: var(--space-lg);
  align-items: center;
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.hero__content {
  display: grid;
  justify-items: start;
  gap: var(--space-sm);
}

.hero__badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgb(245 158 11 / 0.15);
  color: #92400e;
  font-size: 13px;
  font-weight: 700;
}

.hero__title {
  margin: 0;
  font-size: clamp(28px, 5vw, 44px);
  line-height: 1.1;
}

.hero__text {
  max-width: 60ch;
  margin: 0;
  color: var(--color-muted);
  font-size: 17px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-xs);
}

.hero__image {
  width: 100%;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.home-section__title {
  margin-bottom: var(--space-md);
  font-size: clamp(22px, 3.5vw, 28px);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-md);
}

.feature-card {
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.feature-card__icon {
  font-size: 28px;
}

.feature-card h3 {
  margin: var(--space-xs) 0;
  font-size: 18px;
}

.feature-card p {
  margin: 0;
  color: var(--color-muted);
}

.steps-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.step-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.step-card__num {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-weight: 800;
}

.step-card h3 {
  margin: 0 0 4px;
  font-size: 17px;
}

.step-card p {
  margin: 0;
  color: var(--color-muted);
  font-size: 15px;
}

.cta {
  padding: var(--space-xl) var(--space-lg);
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #ffffff;
  text-align: center;
}

.cta h2 {
  margin-bottom: var(--space-xs);
  color: #ffffff;
}

.cta p {
  color: rgb(255 255 255 / 0.85);
}

.cta__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-sm);
}

.cta :deep(.btn--ghost) {
  border-color: rgb(255 255 255 / 0.5);
  background: transparent;
  color: #ffffff;
}

.cta__light-btn {
  background: #ffffff;
  color: #4f46e5;
}

@media (min-width: 900px) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

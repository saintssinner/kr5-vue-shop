<template>
  <div class="order-page">
    <nav aria-label="Хлебные крошки">
      <ol class="breadcrumbs">
        <li><RouterLink to="/">Главная</RouterLink></li>
        <li aria-current="page">Заявка</li>
      </ol>
    </nav>

    <div class="page-head">
      <h1 class="page-title">Оставить заявку</h1>
      <p>
        Заполните форму — мы свяжемся с вами в течение рабочего дня и подтвердим заказ.
        Черновик формы автоматически сохраняется в браузере.
      </p>
    </div>

    <p v-if="draftRestored" class="form-message form-message--success" role="status">
      Черновик заявки восстановлен из браузера.
    </p>

    <form class="order-form" novalidate @submit.prevent="handleSubmit">
      <div class="form-field">
        <label class="form-field__label" for="order-name">Имя *</label>
        <input
          id="order-name"
          v-model="formData.name"
          class="form-field__control"
          :class="{ 'form-field__control--error': showFieldError('name') }"
          type="text"
          name="name"
          autocomplete="name"
          placeholder="Иван Петров"
          :aria-invalid="showFieldError('name') ? 'true' : undefined"
          :aria-describedby="showFieldError('name') ? 'order-name-error' : undefined"
          @blur="touched.name = true"
        >
        <p v-if="showFieldError('name')" id="order-name-error" class="form-error">
          {{ errors.name }}
        </p>
      </div>

      <div class="form-field">
        <label class="form-field__label" for="order-email">E-mail *</label>
        <input
          id="order-email"
          v-model="formData.email"
          class="form-field__control"
          :class="{ 'form-field__control--error': showFieldError('email') }"
          type="email"
          name="email"
          autocomplete="email"
          placeholder="student@example.ru"
          :aria-invalid="showFieldError('email') ? 'true' : undefined"
          :aria-describedby="showFieldError('email') ? 'order-email-error' : undefined"
          @blur="touched.email = true"
        >
        <p v-if="showFieldError('email')" id="order-email-error" class="form-error">
          {{ errors.email }}
        </p>
      </div>

      <div class="form-field">
        <label class="form-field__label" for="order-phone">Телефон *</label>
        <input
          id="order-phone"
          v-model="formData.phone"
          class="form-field__control"
          :class="{ 'form-field__control--error': showFieldError('phone') }"
          type="tel"
          name="phone"
          autocomplete="tel"
          placeholder="+7 (999) 000-00-00"
          :aria-invalid="showFieldError('phone') ? 'true' : undefined"
          :aria-describedby="showFieldError('phone') ? 'order-phone-error' : undefined"
          @blur="touched.phone = true"
        >
        <p v-if="showFieldError('phone')" id="order-phone-error" class="form-error">
          {{ errors.phone }}
        </p>
      </div>

      <div class="form-field form-field--wide">
        <label class="form-field__label" for="order-product">Товар или тема заявки *</label>
        <select
          id="order-product"
          v-model="formData.productId"
          class="form-field__control"
          :class="{ 'form-field__control--error': showFieldError('productId') }"
          name="productId"
          :aria-invalid="showFieldError('productId') ? 'true' : undefined"
          :aria-describedby="showFieldError('productId') ? 'order-product-error' : undefined"
          @blur="touched.productId = true"
        >
          <option value="">— Выберите товар или тему —</option>
          <option v-for="product in catalogProducts" :key="product.id" :value="String(product.id)">
            {{ product.title }} — {{ formatPrice(getFinalPrice(product)) }}
          </option>
          <option value="other">Другое / консультация</option>
        </select>

        <p v-if="showFieldError('productId')" id="order-product-error" class="form-error">
          {{ errors.productId }}
        </p>

        <p v-if="productsError" class="form-hint form-hint--warning">
          Список товаров сейчас недоступен: можно выбрать «Другое / консультация».
          <button class="link-button" type="button" @click="loadProducts">Повторить</button>
        </p>
      </div>

      <div class="form-field form-field--wide">
        <label class="form-field__label" for="order-comment">Комментарий</label>
        <textarea
          id="order-comment"
          v-model="formData.comment"
          class="form-field__control form-field__control--textarea"
          name="comment"
          rows="4"
          placeholder="Например: нужна доставка до 18:00"
        ></textarea>
        <p class="form-hint">Необязательное поле. До 500 символов.</p>
      </div>

      <div class="form-field form-field--wide">
        <label class="checkbox-row" for="order-agree">
          <input
            id="order-agree"
            v-model="formData.agree"
            type="checkbox"
            name="agree"
            :aria-invalid="showFieldError('agree') ? 'true' : undefined"
            :aria-describedby="showFieldError('agree') ? 'order-agree-error' : undefined"
            @blur="touched.agree = true"
          >
          <span>Соглашаюсь с обработкой персональных данных *</span>
        </label>
        <p v-if="showFieldError('agree')" id="order-agree-error" class="form-error">
          {{ errors.agree }}
        </p>
      </div>

      <p
        v-if="formMessage.text"
        class="form-message form-field--wide"
        :class="formMessage.type === 'success' ? 'form-message--success' : 'form-message--error'"
        role="status"
      >
        {{ formMessage.text }}
      </p>

      <div class="order-form__actions form-field--wide">
        <button class="btn btn--primary" type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Отправляем…' : 'Отправить заявку' }}
        </button>
        <button class="btn btn--ghost" type="button" :disabled="isSubmitting" @click="resetForm">
          Очистить форму
        </button>
        <p class="form-note">Поля со * обязательны для заполнения.</p>
      </div>
    </form>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProducts } from '../api/productsApi'
import { validateOrderForm } from '../utils/formValidation'
import { formatPrice, getFinalPrice } from '../utils/productUtils'

const DRAFT_KEY = 'zachetka-order-draft'

const route = useRoute()

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  productId: '',
  comment: '',
  agree: false
}

const formData = reactive({ ...initialFormData })
const touched = reactive({
  name: false,
  email: false,
  phone: false,
  productId: false,
  agree: false
})

const submitted = ref(false)
const isSubmitting = ref(false)
const draftRestored = ref(false)

const formMessage = reactive({
  type: '',
  text: ''
})

const catalogProducts = ref([])
const productsError = ref('')

const errors = computed(() => validateOrderForm(formData))
const isFormValid = computed(() => Object.keys(errors.value).length === 0)

function showFieldError(field) {
  return (
    Boolean(errors.value[field]) &&
    (submitted.value || touched[field]) &&
    formMessage.type !== 'success'
  )
}

function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return parsed
  } catch (error) {
    return null
  }
}

function saveDraft() {
  try {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        productId: formData.productId,
        comment: formData.comment,
        agree: formData.agree
      })
    )
  } catch (error) {
    // localStorage недоступен — черновик просто не сохраняется
  }
}

function isDraftEmpty() {
  return Object.keys(initialFormData).every(
    (key) => formData[key] === '' || formData[key] === false
  )
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY)
  } catch (error) {
    // ignore
  }
}

function restoreDraft() {
  const draft = readDraft()
  if (!draft) return

  const hasContent = Object.keys(initialFormData).some(
    (key) => draft[key] !== undefined && draft[key] !== '' && draft[key] !== false
  )
  if (!hasContent) return

  formData.name = typeof draft.name === 'string' ? draft.name : ''
  formData.email = typeof draft.email === 'string' ? draft.email : ''
  formData.phone = typeof draft.phone === 'string' ? draft.phone : ''
  formData.productId = typeof draft.productId === 'string' ? draft.productId : ''
  formData.comment = typeof draft.comment === 'string' ? draft.comment : ''
  formData.agree = Boolean(draft.agree)
  draftRestored.value = true
}

async function loadProducts() {
  productsError.value = ''
  try {
    const data = await getProducts()
    catalogProducts.value = Array.isArray(data) ? data : []
  } catch (error) {
    productsError.value = 'Не удалось загрузить список товаров.'
  }
}

watch(
  formData,
  () => {
    if (isSubmitting.value) return

    if (isDraftEmpty()) {
      clearDraft()
    } else {
      saveDraft()
    }

    // После правки полей общее сообщение об ошибке сбрасывается
    if (formMessage.type === 'error') {
      formMessage.type = ''
      formMessage.text = ''
    }
  },
  { deep: true }
)

function resetForm() {
  Object.assign(formData, initialFormData)
  Object.keys(touched).forEach((key) => {
    touched[key] = false
  })
  submitted.value = false
  formMessage.type = ''
  formMessage.text = ''
  draftRestored.value = false
  clearDraft()
}

async function handleSubmit() {
  submitted.value = true
  formMessage.type = ''
  formMessage.text = ''

  if (!isFormValid.value) {
    formMessage.type = 'error'
    formMessage.text = 'Проверьте выделенные поля формы: данные заполнены некорректно.'
    return
  }

  if ((formData.comment || '').trim().length > 500) {
    formMessage.type = 'error'
    formMessage.text = 'Комментарий не должен превышать 500 символов.'
    return
  }

  isSubmitting.value = true

  // Имитация отправки на backend API: после подключения API здесь будет fetch('/api/orders', ...)
  await new Promise((resolve) => setTimeout(resolve, 600))

  const selectedProduct = catalogProducts.value.find(
    (product) => String(product.id) === String(formData.productId)
  )
  const subject = selectedProduct ? selectedProduct.title : 'Другое / консультация'

  // eslint-disable-next-line no-console
  console.info('Заявка подготовлена к отправке:', {
    name: formData.name.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    product: subject,
    comment: formData.comment.trim()
  })

  isSubmitting.value = false
  Object.assign(formData, initialFormData)
  Object.keys(touched).forEach((key) => {
    touched[key] = false
  })
  submitted.value = false
  draftRestored.value = false
  clearDraft()

  formMessage.type = 'success'
  formMessage.text = `Заявка по теме «${subject}» подготовлена. Мы свяжемся с вами в течение рабочего дня.`
}

onMounted(async () => {
  restoreDraft()
  await loadProducts()

  // Переход со страницы товара: /order?productId=3
  const queryProductId = route.query.productId
  if (queryProductId && !formData.productId) {
    const exists = catalogProducts.value.some(
      (product) => String(product.id) === String(queryProductId)
    )
    formData.productId = exists ? String(queryProductId) : 'other'
  }
})
</script>

<style scoped>
.order-page {
  display: grid;
  gap: var(--space-lg);
  max-width: 860px;
}

.order-page .page-head {
  margin-bottom: 0;
}

.order-page > .form-message {
  margin: 0;
}

.order-form {
  display: grid;
  gap: var(--space-md);
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.form-field {
  display: grid;
  gap: 6px;
}

.form-field__label {
  font-size: 14px;
  font-weight: 600;
}

.form-field__control {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.form-field__control:focus-visible {
  outline: 3px solid rgb(79 70 229 / 0.35);
  border-color: var(--color-primary);
}

.form-field__control--textarea {
  min-height: 120px;
  resize: vertical;
}

.form-field__control--error {
  border-color: var(--color-danger);
}

.checkbox-row {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  min-height: 32px;
  cursor: pointer;
}

.checkbox-row input {
  width: 18px;
  height: 18px;
  accent-color: var(--color-primary);
}

.order-form__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-md);
}

@media (min-width: 768px) {
  .order-form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .form-field--wide {
    grid-column: 1 / -1;
  }
}
</style>

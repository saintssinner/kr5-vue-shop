// Валидация формы заявки.
// Возвращает объект ошибок: ключ — имя поля, значение — текст сообщения.
// Пустой объект означает, что форма заполнена корректно.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_ALLOWED_PATTERN = /^[0-9+\-()\s]+$/

export function validateOrderForm(form) {
  const errors = {}

  const name = (form.name || '').trim()
  if (name.length < 2) {
    errors.name = 'Введите имя (минимум 2 символа).'
  }

  const email = (form.email || '').trim()
  if (!email) {
    errors.email = 'Укажите e-mail для связи.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Введите корректный e-mail, например student@example.ru.'
  }

  const phone = (form.phone || '').trim()
  const digits = phone.replace(/\D/g, '')
  if (!phone) {
    errors.phone = 'Укажите телефон для связи.'
  } else if (!PHONE_ALLOWED_PATTERN.test(phone) || digits.length < 10 || digits.length > 11) {
    errors.phone = 'Введите корректный телефон: 10–11 цифр, допускаются +, скобки и дефисы.'
  }

  const productId = String(form.productId || '')
  if (!productId) {
    errors.productId = 'Выберите товар или тему заявки.'
  }

  if (!form.agree) {
    errors.agree = 'Необходимо согласие на обработку персональных данных.'
  }

  return errors
}

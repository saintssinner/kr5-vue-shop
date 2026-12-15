import { computed, ref, watch } from 'vue'

// Корзина хранится как массив пар { id, quantity }.
// Данные товаров подгружаются из API-слоя, а корзина сохраняется в localStorage.
const STORAGE_KEY = 'zachetka-cart'

function readCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed
      .map((item) => ({
        id: Number(item?.id),
        quantity: Number(item?.quantity)
      }))
      .filter(
        (item) =>
          Number.isInteger(item.id) && Number.isInteger(item.quantity) && item.quantity > 0
      )
  } catch (error) {
    return []
  }
}

function saveCartToStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    // Если localStorage недоступен, корзина продолжит работать в памяти
  }
}

// Единое реактивное состояние корзины для всего приложения
const cartItems = ref(readCartFromStorage())

watch(
  cartItems,
  (items) => {
    saveCartToStorage(items)
  },
  { deep: true }
)

const totalCount = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
)

function addToCart(product, quantity = 1) {
  if (!product || !product.isAvailable || quantity < 1) return

  const existingItem = cartItems.value.find((item) => item.id === product.id)
  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cartItems.value.push({ id: product.id, quantity })
  }
}

function increaseQuantity(productId) {
  const item = cartItems.value.find((entry) => entry.id === productId)
  if (item) item.quantity += 1
}

function removeFromCart(productId) {
  cartItems.value = cartItems.value.filter((item) => item.id !== productId)
}

function decreaseQuantity(productId) {
  const item = cartItems.value.find((entry) => entry.id === productId)
  if (!item) return

  if (item.quantity > 1) {
    item.quantity -= 1
  } else {
    removeFromCart(productId)
  }
}

function clearCart() {
  cartItems.value = []
}

export function useCart() {
  return {
    cartItems,
    totalCount,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  }
}

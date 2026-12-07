import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { findProduct } from '@/data/products'

const STORAGE_KEY = 'garden-shop-cart'
const FREE_SHIPPING = 1000
const SHIPPING_FEE = 80

export const useCartStore = defineStore('cart', () => {
  // items: [{ id, qty }]，重新整理頁面後仍保留（存在 localStorage）
  const items = ref(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))
  watch(items, (v) => localStorage.setItem(STORAGE_KEY, JSON.stringify(v)), { deep: true })

  const lines = computed(() =>
    items.value
      .map((i) => ({ ...i, product: findProduct(i.id) }))
      .filter((l) => l.product)
      .map((l) => ({ ...l, subtotal: l.product.price * l.qty })),
  )
  const count = computed(() => items.value.reduce((s, i) => s + i.qty, 0))
  const subtotal = computed(() => lines.value.reduce((s, l) => s + l.subtotal, 0))
  const shipping = computed(() => (subtotal.value === 0 || subtotal.value >= FREE_SHIPPING ? 0 : SHIPPING_FEE))
  const total = computed(() => subtotal.value + shipping.value)
  const toFreeShipping = computed(() => Math.max(0, FREE_SHIPPING - subtotal.value))

  function add(id, qty = 1) {
    const found = items.value.find((i) => i.id === id)
    if (found) found.qty += qty
    else items.value.push({ id, qty })
  }
  function setQty(id, qty) {
    if (qty <= 0) return remove(id)
    const found = items.value.find((i) => i.id === id)
    if (found) found.qty = qty
  }
  function remove(id) {
    items.value = items.value.filter((i) => i.id !== id)
  }
  function clear() {
    items.value = []
  }

  return { items, lines, count, subtotal, shipping, total, toFreeShipping, add, setQty, remove, clear }
})

<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'
import { categoryName, formatPrice } from '@/data/products'
import ProductImage from './ProductImage.vue'

const props = defineProps({ product: { type: Object, required: true } })
const cart = useCartStore()
const toast = useToast()

function addToCart() {
  cart.add(props.product.id)
  toast.show(`已將「${props.product.name}」加入購物車`)
}
</script>

<template>
  <article class="card product">
    <RouterLink :to="{ name: 'product', params: { id: product.id } }">
      <ProductImage :product="product" />
    </RouterLink>
    <div class="body">
      <span class="cat">{{ categoryName(product.category) }}</span>
      <RouterLink :to="{ name: 'product', params: { id: product.id } }" class="name">
        {{ product.name }}
      </RouterLink>
      <div class="meta">
        <span class="price">{{ formatPrice(product.price) }}</span>
        <span class="rating">★ {{ product.rating }}</span>
      </div>
      <button class="btn btn-sm" @click="addToCart">加入購物車</button>
    </div>
  </article>
</template>

<style scoped>
.product {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.15s, box-shadow 0.15s;
}
.product:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 28px rgba(31, 61, 43, 0.14);
}
.body {
  padding: 14px 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}
.cat {
  font-size: 0.78rem;
  color: var(--muted);
}
.name {
  font-weight: 700;
  font-size: 1.05rem;
}
.name:hover {
  color: var(--green-700);
}
.meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}
.rating {
  color: #c9a227;
  font-size: 0.9rem;
}
.btn {
  margin-top: 8px;
}
</style>

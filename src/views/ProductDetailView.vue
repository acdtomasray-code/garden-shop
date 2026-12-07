<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { categoryName, findProduct, formatPrice, products } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'
import ProductImage from '@/components/ProductImage.vue'
import ProductCard from '@/components/ProductCard.vue'

const props = defineProps({ id: { type: String, required: true } })
const cart = useCartStore()
const toast = useToast()

const product = computed(() => findProduct(props.id))
const related = computed(() =>
  products.filter((p) => product.value && p.category === product.value.category && p.id !== product.value.id).slice(0, 4),
)
const qty = ref(1)
watch(() => props.id, () => (qty.value = 1))

function addToCart() {
  cart.add(product.value.id, qty.value)
  toast.show(`已將 ${qty.value} 件「${product.value.name}」加入購物車`)
}
</script>

<template>
  <div class="container page">
    <template v-if="product">
      <nav class="crumbs">
        <RouterLink to="/">首頁</RouterLink> /
        <RouterLink :to="{ name: 'products', query: { cat: product.category } }">
          {{ categoryName(product.category) }}
        </RouterLink>
        / <span>{{ product.name }}</span>
      </nav>

      <div class="detail">
        <ProductImage :product="product" size="lg" />
        <div class="info">
          <h1>{{ product.name }}</h1>
          <div class="rating">★ {{ product.rating }} / 5</div>
          <p class="price big">{{ formatPrice(product.price) }}</p>
          <p class="desc">{{ product.description }}</p>

          <dl v-if="product.care.light !== '—'" class="care">
            <div><dt>☀️ 光照</dt><dd>{{ product.care.light }}</dd></div>
            <div><dt>💧 澆水</dt><dd>{{ product.care.water }}</dd></div>
            <div><dt>🌱 難度</dt><dd>{{ product.care.level }}</dd></div>
          </dl>

          <div class="buy">
            <div class="qty">
              <button aria-label="減少數量" :disabled="qty <= 1" @click="qty--">−</button>
              <span>{{ qty }}</span>
              <button aria-label="增加數量" @click="qty++">＋</button>
            </div>
            <button class="btn" @click="addToCart">加入購物車</button>
          </div>
        </div>
      </div>

      <section v-if="related.length" class="related">
        <h2 class="section-title">同類商品</h2>
        <div class="grid">
          <ProductCard v-for="p in related" :key="p.id" :product="p" />
        </div>
      </section>
    </template>

    <div v-else class="card missing">
      <p>找不到這個商品 🥀</p>
      <RouterLink to="/products" class="btn">回到商品列表</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: 24px;
}
.crumbs {
  color: var(--muted);
  font-size: 0.9rem;
  margin-bottom: 20px;
}
.crumbs a:hover {
  color: var(--green-700);
}
.detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}
h1 {
  margin: 0;
  font-size: 2rem;
  color: var(--green-900);
}
.rating {
  color: #c9a227;
}
.big {
  font-size: 1.8rem;
  margin: 12px 0;
}
.desc {
  color: var(--muted);
}
.care {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 20px 0;
}
.care div {
  background: var(--green-100);
  border-radius: 10px;
  padding: 10px 12px;
}
dt {
  font-size: 0.8rem;
  color: var(--muted);
}
dd {
  margin: 0;
  font-weight: 600;
}
.buy {
  display: flex;
  gap: 14px;
  align-items: center;
  margin-top: 24px;
}
.qty {
  display: flex;
  align-items: center;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
}
.qty button {
  border: none;
  background: none;
  width: 38px;
  height: 38px;
  font-size: 1.1rem;
  cursor: pointer;
}
.qty button:disabled {
  color: #c4c4c4;
  cursor: not-allowed;
}
.qty span {
  min-width: 28px;
  text-align: center;
  font-weight: 600;
}
.related {
  margin-top: 56px;
}
.missing {
  text-align: center;
  padding: 60px;
}
@media (max-width: 720px) {
  .detail {
    grid-template-columns: 1fr;
  }
}
</style>

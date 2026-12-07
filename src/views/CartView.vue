<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { formatPrice } from '@/data/products'
import ProductImage from '@/components/ProductImage.vue'

const cart = useCartStore()
</script>

<template>
  <div class="container page">
    <h1 class="section-title">購物車</h1>

    <div v-if="cart.lines.length" class="layout">
      <div class="card list">
        <div v-for="line in cart.lines" :key="line.id" class="row">
          <RouterLink :to="{ name: 'product', params: { id: line.id } }" class="thumb">
            <ProductImage :product="line.product" size="sm" />
          </RouterLink>
          <div class="name">
            <RouterLink :to="{ name: 'product', params: { id: line.id } }">{{ line.product.name }}</RouterLink>
            <small>{{ formatPrice(line.product.price) }}</small>
          </div>
          <div class="qty">
            <button aria-label="減少數量" @click="cart.setQty(line.id, line.qty - 1)">−</button>
            <span>{{ line.qty }}</span>
            <button aria-label="增加數量" @click="cart.setQty(line.id, line.qty + 1)">＋</button>
          </div>
          <div class="subtotal price">{{ formatPrice(line.subtotal) }}</div>
          <button class="remove" aria-label="移除商品" @click="cart.remove(line.id)">✕</button>
        </div>
      </div>

      <aside class="card summary">
        <h2>訂單摘要</h2>
        <div class="line"><span>商品小計</span><span>{{ formatPrice(cart.subtotal) }}</span></div>
        <div class="line">
          <span>運費</span><span>{{ cart.shipping ? formatPrice(cart.shipping) : '免運' }}</span>
        </div>
        <p v-if="cart.toFreeShipping" class="hint">再買 {{ formatPrice(cart.toFreeShipping) }} 即可免運 🚚</p>
        <div class="line total"><span>總計</span><span class="price">{{ formatPrice(cart.total) }}</span></div>
        <RouterLink to="/checkout" class="btn full">前往結帳</RouterLink>
        <RouterLink to="/products" class="continue">← 繼續購物</RouterLink>
      </aside>
    </div>

    <div v-else class="card empty">
      <div class="big">🧺</div>
      <p>購物車還是空的</p>
      <RouterLink to="/products" class="btn">去逛逛</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: 32px;
}
.layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
  align-items: start;
}
.list {
  padding: 8px 20px;
}
.row {
  display: grid;
  grid-template-columns: 64px 1fr auto 100px 32px;
  gap: 16px;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
}
.row:last-child {
  border-bottom: none;
}
.name {
  display: flex;
  flex-direction: column;
  font-weight: 600;
}
.name small {
  color: var(--muted);
  font-weight: 400;
}
.qty {
  display: flex;
  align-items: center;
  border: 1px solid var(--line);
  border-radius: 999px;
}
.qty button {
  border: none;
  background: none;
  width: 32px;
  height: 32px;
  cursor: pointer;
  font-size: 1rem;
}
.qty span {
  min-width: 24px;
  text-align: center;
}
.subtotal {
  text-align: right;
}
.remove {
  border: none;
  background: none;
  color: var(--muted);
  cursor: pointer;
  font-size: 1rem;
}
.remove:hover {
  color: var(--accent);
}
.summary {
  padding: 22px;
  position: sticky;
  top: 84px;
}
.summary h2 {
  margin: 0 0 14px;
  font-size: 1.2rem;
}
.line {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}
.total {
  border-top: 1px solid var(--line);
  padding-top: 12px;
  margin-top: 12px;
  font-weight: 700;
  font-size: 1.15rem;
}
.hint {
  background: #fff4e8;
  color: #a5552c;
  font-size: 0.88rem;
  padding: 8px 10px;
  border-radius: 8px;
}
.full {
  width: 100%;
  margin-top: 14px;
}
.continue {
  display: block;
  text-align: center;
  margin-top: 12px;
  color: var(--muted);
  font-size: 0.9rem;
}
.empty {
  text-align: center;
  padding: 60px;
}
.big {
  font-size: 4rem;
}
@media (max-width: 820px) {
  .layout {
    grid-template-columns: 1fr;
  }
  .row {
    grid-template-columns: 56px 1fr auto;
  }
  .subtotal,
  .remove {
    grid-column: span 1;
  }
}
</style>

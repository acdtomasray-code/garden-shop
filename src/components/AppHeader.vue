<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const router = useRouter()
const keyword = ref('')

function search() {
  router.push({ name: 'products', query: keyword.value ? { q: keyword.value } : {} })
}
</script>

<template>
  <div class="topbar">滿 NT$ 1,000 免運費 ・ 本站為 Vue 範例網站，不會實際出貨</div>
  <header class="header">
    <div class="container inner">
      <RouterLink to="/" class="logo">🌿 綠意小園</RouterLink>

      <nav class="nav">
        <RouterLink to="/">首頁</RouterLink>
        <RouterLink to="/products">全部商品</RouterLink>
      </nav>

      <form class="search" @submit.prevent="search">
        <input v-model.trim="keyword" type="search" placeholder="搜尋植物、工具…" aria-label="搜尋商品" />
      </form>

      <RouterLink to="/cart" class="cart" aria-label="購物車">
        🛒
        <span v-if="cart.count" class="badge">{{ cart.count }}</span>
      </RouterLink>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  background: var(--green-900);
  color: #dfeee3;
  text-align: center;
  font-size: 0.85rem;
  padding: 6px 12px;
}
.header {
  background: #fff;
  border-bottom: 1px solid var(--line);
  position: sticky;
  top: 0;
  z-index: 10;
}
.inner {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 64px;
}
.logo {
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--green-900);
  white-space: nowrap;
}
.nav {
  display: flex;
  gap: 18px;
}
.nav a {
  color: var(--muted);
  font-weight: 500;
  padding: 4px 0;
  border-bottom: 2px solid transparent;
}
.nav a.router-link-exact-active {
  color: var(--green-700);
  border-color: var(--green-700);
}
.search {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}
.search input {
  width: 100%;
  max-width: 280px;
  border-radius: 999px;
  background: var(--cream);
}
.cart {
  position: relative;
  font-size: 1.5rem;
}
.badge {
  position: absolute;
  top: -6px;
  right: -10px;
  background: var(--accent);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
  min-width: 20px;
  height: 20px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  padding: 0 5px;
}
@media (max-width: 640px) {
  .inner {
    gap: 12px;
  }
  .nav {
    display: none;
  }
}
</style>

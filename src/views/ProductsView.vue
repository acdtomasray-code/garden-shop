<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categories, products } from '@/data/products'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()

// 篩選條件放在網址 query，重新整理或分享連結都能保留
const cat = computed(() => route.query.cat ?? '')
const q = computed(() => route.query.q ?? '')
const sort = computed(() => route.query.sort ?? 'default')

function update(patch) {
  const query = { ...route.query, ...patch }
  Object.keys(query).forEach((k) => (query[k] === '' || query[k] === 'default') && delete query[k])
  router.replace({ query })
}

const list = computed(() => {
  const kw = q.value.toLowerCase()
  let r = products.filter(
    (p) =>
      (!cat.value || p.category === cat.value) &&
      (!kw || p.name.toLowerCase().includes(kw) || p.description.toLowerCase().includes(kw)),
  )
  if (sort.value === 'price-asc') r = [...r].sort((a, b) => a.price - b.price)
  if (sort.value === 'price-desc') r = [...r].sort((a, b) => b.price - a.price)
  if (sort.value === 'rating') r = [...r].sort((a, b) => b.rating - a.rating)
  return r
})
</script>

<template>
  <div class="container page">
    <h1 class="section-title">全部商品</h1>

    <div class="toolbar">
      <div class="chips">
        <button :class="['chip', { on: !cat }]" @click="update({ cat: '' })">全部</button>
        <button
          v-for="c in categories"
          :key="c.id"
          :class="['chip', { on: cat === c.id }]"
          @click="update({ cat: c.id })"
        >
          {{ c.icon }} {{ c.name }}
        </button>
      </div>
      <div class="filters">
        <input
          :value="q"
          type="search"
          placeholder="搜尋商品"
          aria-label="搜尋商品"
          @input="update({ q: $event.target.value })"
        />
        <select :value="sort" aria-label="排序" @change="update({ sort: $event.target.value })">
          <option value="default">預設排序</option>
          <option value="price-asc">價格：低到高</option>
          <option value="price-desc">價格：高到低</option>
          <option value="rating">評分最高</option>
        </select>
      </div>
    </div>

    <p class="count">共 {{ list.length }} 件商品</p>

    <div v-if="list.length" class="grid">
      <ProductCard v-for="p in list" :key="p.id" :product="p" />
    </div>
    <div v-else class="empty card">
      <p>🍂 找不到符合條件的商品</p>
      <button class="btn btn-outline btn-sm" @click="router.replace({ query: {} })">清除篩選</button>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: 32px;
}
.toolbar {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chip {
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 999px;
  padding: 6px 14px;
  font: inherit;
  cursor: pointer;
}
.chip.on {
  background: var(--green-700);
  border-color: var(--green-700);
  color: #fff;
}
.filters {
  display: flex;
  gap: 8px;
}
.count {
  color: var(--muted);
  margin: 18px 0;
}
.empty {
  text-align: center;
  padding: 48px;
}
</style>

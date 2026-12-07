<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { categories, products } from '@/data/products'
import ProductCard from '@/components/ProductCard.vue'

const featured = computed(() => products.filter((p) => p.featured))
</script>

<template>
  <section class="hero">
    <div class="container hero-inner">
      <div>
        <p class="eyebrow">2026 冬季選物</p>
        <h1>把一點綠<br />帶回你的生活</h1>
        <p class="lead">精選好照顧的室內植栽、種子與園藝工具，新手也能輕鬆打造療癒角落。</p>
        <div class="actions">
          <RouterLink to="/products" class="btn">開始逛逛</RouterLink>
          <RouterLink :to="{ name: 'products', query: { cat: 'plants' } }" class="btn btn-outline">
            新手植栽推薦
          </RouterLink>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">🪴</div>
    </div>
  </section>

  <section class="container block">
    <h2 class="section-title">商品分類</h2>
    <div class="cats">
      <RouterLink
        v-for="c in categories"
        :key="c.id"
        :to="{ name: 'products', query: { cat: c.id } }"
        class="cat card"
      >
        <span class="icon">{{ c.icon }}</span>
        {{ c.name }}
      </RouterLink>
    </div>
  </section>

  <section class="container block">
    <div class="head">
      <h2 class="section-title">熱門精選</h2>
      <RouterLink to="/products" class="more">看全部 →</RouterLink>
    </div>
    <div class="grid">
      <ProductCard v-for="p in featured" :key="p.id" :product="p" />
    </div>
  </section>

  <section class="container block">
    <div class="perks">
      <div><span>🚚</span><b>滿千免運</b><small>全台宅配到府</small></div>
      <div><span>🌱</span><b>植栽保固</b><small>7 天鑑賞期</small></div>
      <div><span>📖</span><b>照顧指南</b><small>每件植栽附養護卡</small></div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: linear-gradient(120deg, var(--green-100), var(--sand));
  padding: 64px 0;
}
.hero-inner {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  align-items: center;
  gap: 32px;
}
.eyebrow {
  color: var(--green-700);
  font-weight: 700;
  letter-spacing: 0.1em;
  margin: 0;
}
h1 {
  font-size: clamp(2rem, 5vw, 3.2rem);
  line-height: 1.2;
  margin: 10px 0 16px;
  color: var(--green-900);
}
.lead {
  color: var(--muted);
  max-width: 460px;
  font-size: 1.05rem;
}
.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 24px;
}
.hero-art {
  font-size: clamp(8rem, 18vw, 14rem);
  text-align: center;
  filter: drop-shadow(0 20px 24px rgba(31, 61, 43, 0.2));
}
.block {
  margin-top: 48px;
}
.cats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}
.cat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 22px 12px;
  font-weight: 600;
  transition: background 0.15s;
}
.cat:hover {
  background: var(--green-100);
}
.icon {
  font-size: 2.2rem;
}
.head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.more {
  color: var(--green-700);
  font-weight: 600;
}
.perks {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  background: #fff;
  border-radius: var(--radius);
  padding: 28px;
  box-shadow: var(--shadow);
}
.perks div {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.perks span {
  font-size: 2rem;
}
.perks small {
  color: var(--muted);
}
@media (max-width: 720px) {
  .hero-inner {
    grid-template-columns: 1fr;
  }
  .hero-art {
    display: none;
  }
  .perks {
    grid-template-columns: 1fr;
  }
}
</style>

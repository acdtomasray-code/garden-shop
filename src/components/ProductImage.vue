<script setup>
// 用 emoji + 底色當作商品圖，範例不需要外部圖片
defineProps({
  product: { type: Object, required: true },
  size: { type: String, default: 'md' },
})
</script>

<template>
  <div class="img" :class="size" :style="{ background: product.color }" role="img" :aria-label="product.name">
    <span>{{ product.emoji }}</span>
  </div>
</template>

<style scoped>
.img {
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  width: 100%;
}
.img span {
  font-size: 4.5rem;
  filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.12));
}
.sm {
  aspect-ratio: 1;
  border-radius: 10px;
}
.sm span {
  font-size: 2rem;
}
.lg {
  aspect-ratio: 1;
  border-radius: var(--radius);
}
.lg span {
  font-size: 9rem;
}
</style>

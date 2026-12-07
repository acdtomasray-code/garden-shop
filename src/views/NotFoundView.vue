<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="container nf">
    <div class="big">🥀</div>
    <h1>找不到這個頁面</h1>
    <p>你要找的頁面可能已經枯萎了。</p>
    <RouterLink to="/" class="btn">回到首頁</RouterLink>
  </div>
</template>

<style scoped>
.nf {
  text-align: center;
  padding-top: 80px;
}
.big {
  font-size: 5rem;
}
h1 {
  color: var(--green-900);
}
</style>

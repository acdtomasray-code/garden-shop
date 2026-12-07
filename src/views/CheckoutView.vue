<script setup>
import { computed, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { formatPrice } from '@/data/products'

const cart = useCartStore()

// 範例結帳：只收配送資料，不收任何付款資訊，也不會送出到伺服器
const form = reactive({ name: '', phone: '', address: '', delivery: 'home', note: '' })
const touched = ref(false)
const order = ref(null)

const errors = computed(() => ({
  name: !form.name.trim() ? '請填寫收件人姓名' : '',
  phone: !/^09\d{8}$/.test(form.phone) ? '請填寫 09 開頭的 10 碼手機號碼' : '',
  address: form.delivery === 'home' && !form.address.trim() ? '請填寫收件地址' : '',
}))
const valid = computed(() => Object.values(errors.value).every((e) => !e))

function submit() {
  touched.value = true
  if (!valid.value || !cart.lines.length) return
  order.value = {
    no: 'GS' + Date.now().toString().slice(-8),
    total: cart.total,
    count: cart.count,
    name: form.name,
  }
  cart.clear()
}
</script>

<template>
  <div class="container page">
    <div v-if="order" class="card done">
      <div class="big">🎉</div>
      <h1>訂單已建立（範例）</h1>
      <p>訂單編號 <b>{{ order.no }}</b></p>
      <p>{{ order.name }} 您好，共 {{ order.count }} 件商品，金額 {{ formatPrice(order.total) }}。</p>
      <p class="note">這是範例網站，訂單不會實際送出或出貨。</p>
      <RouterLink to="/" class="btn">回到首頁</RouterLink>
    </div>

    <template v-else-if="cart.lines.length">
      <h1 class="section-title">結帳</h1>
      <div class="layout">
        <form class="card form" novalidate @submit.prevent="submit">
          <h2>配送資料</h2>

          <label>
            收件人姓名
            <input v-model="form.name" autocomplete="name" />
            <small v-if="touched && errors.name" class="err">{{ errors.name }}</small>
          </label>

          <label>
            手機號碼
            <input v-model.trim="form.phone" inputmode="numeric" placeholder="0912345678" autocomplete="tel" />
            <small v-if="touched && errors.phone" class="err">{{ errors.phone }}</small>
          </label>

          <fieldset>
            <legend>配送方式</legend>
            <label class="radio"><input v-model="form.delivery" type="radio" value="home" /> 宅配到府</label>
            <label class="radio"><input v-model="form.delivery" type="radio" value="store" /> 門市自取</label>
          </fieldset>

          <label v-if="form.delivery === 'home'">
            收件地址
            <input v-model="form.address" autocomplete="street-address" />
            <small v-if="touched && errors.address" class="err">{{ errors.address }}</small>
          </label>

          <label>
            備註（選填）
            <textarea v-model="form.note" rows="3" />
          </label>

          <p class="note">付款方式：貨到付款（範例網站不收任何付款資訊）</p>
          <button class="btn" type="submit">送出訂單</button>
        </form>

        <aside class="card summary">
          <h2>訂單內容</h2>
          <div v-for="l in cart.lines" :key="l.id" class="line">
            <span>{{ l.product.emoji }} {{ l.product.name }} × {{ l.qty }}</span>
            <span>{{ formatPrice(l.subtotal) }}</span>
          </div>
          <div class="line muted">
            <span>運費</span><span>{{ cart.shipping ? formatPrice(cart.shipping) : '免運' }}</span>
          </div>
          <div class="line total"><span>總計</span><span class="price">{{ formatPrice(cart.total) }}</span></div>
        </aside>
      </div>
    </template>

    <div v-else class="card done">
      <p>購物車是空的，沒有可結帳的商品。</p>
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
  grid-template-columns: 1fr 340px;
  gap: 24px;
  align-items: start;
}
.form {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
h2 {
  margin: 0 0 4px;
  font-size: 1.2rem;
}
label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-weight: 600;
}
fieldset {
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 10px 14px;
  display: flex;
  gap: 20px;
}
legend {
  font-weight: 600;
  padding: 0 6px;
}
.radio {
  flex-direction: row;
  align-items: center;
  font-weight: 400;
}
.err {
  color: #c0392b;
  font-weight: 400;
}
.note {
  color: var(--muted);
  font-size: 0.88rem;
  margin: 0;
}
.summary {
  padding: 22px;
}
.line {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 8px;
  font-size: 0.95rem;
}
.muted {
  color: var(--muted);
}
.total {
  border-top: 1px solid var(--line);
  padding-top: 12px;
  margin-top: 12px;
  font-weight: 700;
  font-size: 1.15rem;
}
.done {
  text-align: center;
  padding: 56px 24px;
}
.done h1 {
  color: var(--green-900);
}
.big {
  font-size: 4rem;
}
.done .btn {
  margin-top: 16px;
}
@media (max-width: 820px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>

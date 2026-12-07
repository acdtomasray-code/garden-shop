<template>
  <footer class="footer">
    <div class="container cols">
      <div>
        <div class="brand">🌿 綠意小園</div>
        <p>把一點綠帶回家。這是一個用 Vue 3 + Vue Router + Pinia 製作的園藝購物網站範例。</p>
      </div>
      <div>
        <h4>購物說明</h4>
        <ul>
          <li>滿 NT$ 1,000 免運</li>
          <li>植栽 7 天鑑賞期</li>
          <li>週一至週五出貨</li>
        </ul>
      </div>
      <div>
        <h4>聯絡我們</h4>
        <ul>
          <li>客服時間 09:00–18:00</li>
          <li>（範例網站，無實際客服）</li>
        </ul>
      </div>
    </div>
    <div class="copy">© 2026 綠意小園 Demo</div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--green-900);
  color: #cfe0d4;
  padding-top: 40px;
  font-size: 0.92rem;
}
.cols {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 32px;
}
.brand {
  font-size: 1.2rem;
  font-weight: 800;
  color: #fff;
  margin-bottom: 8px;
}
h4 {
  color: #fff;
  margin: 0 0 8px;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
li {
  margin-bottom: 4px;
}
.copy {
  text-align: center;
  padding: 18px;
  margin-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.82rem;
}
@media (max-width: 640px) {
  .cols {
    grid-template-columns: 1fr;
  }
}
</style>

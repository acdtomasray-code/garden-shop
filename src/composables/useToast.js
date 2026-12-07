import { ref } from 'vue'

// 全站共用的簡易提示訊息
const message = ref('')
let timer

export function useToast() {
  function show(text, ms = 2200) {
    message.value = text
    clearTimeout(timer)
    timer = setTimeout(() => (message.value = ''), ms)
  }
  return { message, show }
}

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import { saveSession } from '@renderer/services/tvApi'

const emit = defineEmits<{ close: []; login: [] }>()
const qr = ref('')
const message = ref('正在生成微信登录二维码…')
const loading = ref(false)
const pairing = ref<{ scene: string; deviceSecret: string } | null>(null)
let timer: ReturnType<typeof setTimeout> | null = null
let closed = false

async function createQr(): Promise<void> {
  if (loading.value || closed) return
  loading.value = true
  try {
    const result = await window.api.tvLoginCreate()
    const qrResult = await QRCode.toDataURL(result.qrUrl, { width: 280, margin: 2 })
    pairing.value = result
    qr.value = qrResult
    message.value = '请使用微信扫描二维码，在手机页面确认登录。二维码有效期 5 分钟。'
    void poll()
  } catch (error) {
    message.value = error instanceof Error ? error.message : '二维码生成失败'
  } finally {
    loading.value = false
  }
}

async function poll(): Promise<void> {
  const ticket = pairing.value
  if (!ticket || closed) return
  try {
    const result = await window.api.tvLoginPoll({ scene: ticket.scene, deviceSecret: ticket.deviceSecret })
    if (result.status === 'authorized' && result.token && result.user) {
      saveSession(result.token, result.user)
      emit('login')
      emit('close')
      return
    }
    if (result.status === 'expired' || result.status === 'denied' || result.status === 'cancelled') {
      pairing.value = null
      message.value = '二维码已失效，请重新生成。'
      return
    }
  } catch (error) {
    message.value = error instanceof Error ? error.message : '登录状态查询失败'
  }
  if (!closed) timer = setTimeout(() => void poll(), 3000)
}

onMounted(() => void createQr())
onBeforeUnmount(() => {
  closed = true
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div class="dialog-backdrop" @click.self="emit('close')" @keydown.esc="emit('close')">
    <section class="login-dialog" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <button class="login-close" type="button" aria-label="Close" @click="emit('close')">×</button>
      <h2 id="login-title" dir="rtl">BILIK FM · كىرىش</h2>
      <p dir="rtl">ئۈندىداردا سىكانىرلاپ كىرىڭ</p>
      <img v-if="qr" class="login-qr" :src="qr" alt="WeChat login QR code" />
      <div v-else class="login-qr login-placeholder">{{ message }}</div>
      <p class="login-message" dir="rtl">{{ message }}</p>
      <button v-if="!pairing" class="login-refresh" type="button" @click="void createQr()">يېڭى QR ھاسىل قىلىش</button>
    </section>
  </div>
</template>

<style scoped>
.dialog-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  background: #1119;
  zoom: calc(1 / var(--app-zoom, 1));
  width: calc(100vw * var(--app-zoom, 1));
  height: calc(100vh * var(--app-zoom, 1));
  left: 0;
  top: 0;
}
.login-dialog {
  position: relative;
  width: 520px;
  padding: 42px;
  border-radius: 28px;
  background: #fff;
  text-align: center;
  color: #19191d;
  box-shadow: 0 24px 100px #0004;
}
.login-dialog h2 { margin: 0; font-size: 30px; }
.login-dialog p { line-height: 1.8; }
.login-qr { width: 280px; height: 280px; object-fit: contain; }
.login-placeholder { display: grid; place-items: center; margin: auto; }
.login-message { color: #686875; }
.login-close { position: absolute; right: 16px; top: 12px; border: 0; background: transparent; font-size: 32px; cursor: pointer; }
.login-refresh { border: 0; border-radius: 24px; padding: 12px 24px; background: #ff7a00; color: white; cursor: pointer; }
</style>

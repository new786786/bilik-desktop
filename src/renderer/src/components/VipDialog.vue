<script setup lang="ts">
import { onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import { tvRequest } from '@renderer/services/tvApi'

const qr = ref('')
const image = ref('')
const message = ref('ئەزا كودى يۈكلىنىۋاتىدۇ…')
onMounted(async () => {
  try {
    const setting = await tvRequest<{ enabled: boolean; mode: string; imageUrl: string; qrContent: string }>('/vip/qr')
    if (!setting.enabled) {
      message.value = 'VIP QR ئادمن تەڭشىكىدىن ئېچىلمىغان'
    } else if (setting.mode === 'image') {
      image.value = setting.imageUrl
      message.value = 'VIP ئەزا بولۇش ئۈچۈن تېلېفونىڭىز بىلەن سايىلەڭ'
    } else if (setting.qrContent) {
      qr.value = await QRCode.toDataURL(setting.qrContent, { width: 360, margin: 2 })
      message.value = 'VIP ئەزا بولۇش ئۈچۈن WeChat بىلەن سايىلەڭ'
    } else {
      message.value = 'VIP QR تەڭشىكىنىڭ ئۇلىنىشى يوق'
    }
  } catch (error) {
    message.value = error instanceof Error ? error.message : 'VIP QR ئېچىلمىدى'
  }
})
</script>

<template>
  <div class="vip-backdrop" @click.self="$emit('close')">
    <section class="vip-dialog" role="dialog" aria-modal="true" dir="rtl">
      <button type="button" class="vip-close" @click="$emit('close')">×</button>
      <h2>ئالىي ئەزا · VIP</h2>
      <img v-if="image || qr" :src="image || qr" alt="VIP QR" />
      <p>{{ message }}</p>
    </section>
  </div>
</template>

<style scoped>
.vip-backdrop{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;background:#111a;zoom:calc(1 / var(--app-zoom,1))}.vip-dialog{position:relative;width:520px;padding:38px;border-radius:26px;background:#fff;color:#222;text-align:center}.vip-dialog h2{font-size:30px}.vip-dialog img{width:360px;height:360px;object-fit:contain}.vip-dialog p{font-size:20px;line-height:1.8}.vip-close{position:absolute;right:14px;top:8px;border:0;background:none;font-size:32px;cursor:pointer}
</style>

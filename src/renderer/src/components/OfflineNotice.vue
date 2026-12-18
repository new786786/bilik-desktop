<script setup lang="ts">
// 全局无网络提示页：当检测不到网络时全屏覆盖，提供「重试」按钮。RTL 右对齐、维吾尔语，风格与全站一致。
defineProps<{ checking?: boolean }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="offline">
    <div class="offline__card">
      <div class="offline__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <line x1="2" y1="2" x2="22" y2="22" />
          <path d="M8.5 16.5a5 5 0 0 1 7 0" />
          <path d="M2 8.82a15 15 0 0 1 4.17-2.65" />
          <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" />
          <path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" />
          <path d="M5 13a10 10 0 0 1 5.24-2.76" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      </div>

      <h1 class="offline__title" dir="rtl">ئىنتېرنېت ئۇلىنىشى يوق</h1>
      <p class="offline__desc" dir="rtl">تور ئۇلىنىشىڭىزنى تەكشۈرۈپ، قايتا سىناڭ</p>

      <button class="offline__btn" type="button" :disabled="checking" @click="$emit('retry')">
        <svg
          class="offline__btn-icon"
          :class="{ 'offline__btn-icon--spin': checking }"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="23 4 23 10 17 10" />
          <polyline points="1 20 1 14 7 14" />
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
        <span dir="rtl">{{ checking ? 'تەكشۈرۈۋاتىدۇ…' : 'قايتا سىناش' }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.offline {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #ffffff 0%, #f5f7fa 60%);
  font-family: 'UKIJ Tor', system-ui, -apple-system, 'Segoe UI', 'Microsoft YaHei', sans-serif;
}
.offline__card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  padding: 48px 56px;
  max-width: 560px;
  text-align: center;
}
.offline__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: #fff3ec;
  color: #ff5a23;
}
.offline__icon svg {
  width: 64px;
  height: 64px;
}
.offline__title {
  margin: 0;
  font-size: 36px;
  font-weight: 400;
  color: #1a1a1a;
}
.offline__desc {
  margin: 0;
  font-size: 22px;
  line-height: 1.6;
  color: #8a8f99;
}
.offline__btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  padding: 14px 36px;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  font-family: inherit;
  font-size: 23px;
  color: #fff;
  background-color: #ff5a23;
  background-image:
    radial-gradient(90% 120% at 80% 0%, #fd7f00 0%, rgba(253, 127, 0, 0) 60%),
    radial-gradient(110% 120% at 20% 100%, #ff3039 0%, rgba(255, 48, 57, 0) 65%);
  box-shadow: 0 8px 20px rgba(255, 90, 35, 0.28);
  transition: filter 0.15s ease, transform 0.1s ease;
}
.offline__btn:hover {
  filter: brightness(1.05);
}
.offline__btn:active {
  transform: scale(0.97);
}
.offline__btn:disabled {
  opacity: 0.7;
  cursor: default;
}
.offline__btn-icon {
  width: 24px;
  height: 24px;
}
.offline__btn-icon--spin {
  animation: offline-spin 0.8s linear infinite;
}
@keyframes offline-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>

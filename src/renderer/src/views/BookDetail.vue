<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import QRCode from 'qrcode'
import TopBar from '@renderer/components/TopBar.vue'
import { tvRequest } from '@renderer/services/tvApi'

type Chapter = { id: number; title: string; mediaKind: 'audio' | 'video'; locked: boolean; isTry: boolean }
type Course = { id: number; title: string; cover: string; description: string; subtitle: string; canPlay: boolean; chapters: Chapter[] }
const route = useRoute()
const course = ref<Course | null>(null)
const loading = ref(true)
const error = ref('')
const qrImage = ref('')
const qrOpen = ref(false)
const qrMessage = ref('')
const busyChapter = ref(0)
const courseId = computed(() => String(route.params.id || ''))

async function load(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    course.value = await tvRequest<Course>('/courses/' + encodeURIComponent(courseId.value))
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : 'مەزمۇن تېپىلمىدى'
  } finally {
    loading.value = false
  }
}

async function showQr(chapter: Chapter): Promise<void> {
  if (busyChapter.value) return
  busyChapter.value = chapter.id
  qrOpen.value = true
  qrImage.value = ''
  qrMessage.value = 'QR ھاسىل قىلىنىۋاتىدۇ…'
  try {
    const result = await tvRequest<{ qrContent: string }>(
      '/courses/' + encodeURIComponent(courseId.value) + '/chapters/' + chapter.id + '/qr'
    )
    qrImage.value = await QRCode.toDataURL(result.qrContent, { width: 360, margin: 2 })
    qrMessage.value = 'ئاستىدىكى ئىككىلىك كودنى سكارنىرلاپ ئەپچاققا كىرىپ سېتىۋىلىڭ'
  } catch (reason) {
    qrMessage.value = reason instanceof Error ? reason.message : 'QR ھاسىل بولمىدى'
  } finally {
    busyChapter.value = 0
  }
}

watch(courseId, () => void load())
onMounted(() => void load())
</script>

<template>
  <main class="detail" dir="rtl">
    <TopBar active="books" />
    <button class="detail-back" type="button" @click="$router.back()">←　باشبەتكە قايتىش</button>
    <p v-if="loading" class="detail-message">يۈكلىنىۋاتىدۇ…</p>
    <p v-else-if="error" class="detail-message">{{ error }} <button type="button" @click="void load()">قايتا سىناش</button></p>
    <template v-else-if="course">
      <section class="detail-head">
        <img :src="course.cover" :alt="course.title" />
        <div><h1>{{ course.title }}</h1><p>{{ course.subtitle }}</p><p class="detail-description">{{ course.description }}</p></div>
      </section>
      <section class="chapter-section">
        <h2>بابلار تىزىملىكى</h2>
        <button v-for="(chapter, index) in course.chapters" :key="chapter.id" class="chapter-row" type="button" @click="chapter.locked ? showQr(chapter) : $router.push({ path: '/player/' + course.id, query: { chapterId: chapter.id } })">
          <span class="chapter-number">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="chapter-name">{{ chapter.title }}</span>
          <span class="chapter-kind">{{ chapter.mediaKind === 'video' ? 'فىلىم' : 'ئاۋازلىق' }}<small v-if="chapter.isTry"> · ھەقسىز</small></span>
          <span v-if="chapter.locked" aria-label="locked">🔒</span>
          <span v-else>▶</span>
        </button>
      </section>
    </template>
    <div v-if="qrOpen" class="qr-backdrop" @click.self="qrOpen = false">
      <section class="qr-dialog" role="dialog" aria-modal="true" dir="rtl">
        <button class="qr-close" type="button" aria-label="Close" @click="qrOpen = false">×</button>
        <h2>بۇ دەرسنى سېتىۋېلىش</h2>
        <img v-if="qrImage" :src="qrImage" alt="قۇلۇپلانغان دەرسنى ئېچىش QR" />
        <p>{{ qrMessage }}</p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.detail{width:1920px;min-height:100vh;padding:35px 55px 90px;background:#f5f6f8;color:#19191d;font-family:'UKIJ Tor',sans-serif}.detail-back{margin:26px 0;border:0;background:none;cursor:pointer;font:inherit;font-size:21px;color:#777}.detail-head{display:grid;grid-template-columns:370px 1fr;gap:48px;align-items:start;margin:30px 0 55px}.detail-head>img{width:370px;aspect-ratio:800/928;object-fit:cover;border-radius:26px;background:#ddd}.detail-head h1{font-size:46px;margin:0}.detail-description{font-size:24px;line-height:1.9;white-space:pre-line}.detail-message{padding:40px;font-size:24px}.chapter-section{max-width:1500px}.chapter-section h2{font-size:33px}.chapter-row{width:100%;display:flex;align-items:center;gap:24px;padding:22px 25px;margin:10px 0;border:0;border-radius:15px;background:#fff;text-align:right;color:#222;cursor:pointer;font:inherit;font-size:24px;box-shadow:0 3px 16px #0000000a}.chapter-row:hover{background:#fff1e5}.chapter-number{color:#ff7900}.chapter-name{flex:1}.chapter-kind{font-size:19px;color:#888}.qr-backdrop{position:fixed;inset:0;display:grid;place-items:center;background:#111b;z-index:1200;zoom:calc(1 / var(--app-zoom,1))}.qr-dialog{position:relative;width:520px;padding:38px;border-radius:24px;background:white;text-align:center}.qr-dialog img{width:360px;height:360px}.qr-dialog p{font-size:20px;line-height:1.8}.qr-close{position:absolute;right:12px;top:8px;border:0;background:transparent;font-size:32px;cursor:pointer}
</style>

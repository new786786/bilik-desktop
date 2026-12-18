<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import TopBar from '@renderer/components/TopBar.vue'
import { currentToken, tvRequest } from '@renderer/services/tvApi'

type Chapter = { id: number; title: string; mediaKind: 'audio' | 'video'; locked: boolean; isTry: boolean }
type Course = { id: number; title: string; cover: string; description: string; chapters: Chapter[] }
type Playback = { url: string; mediaKind: 'audio' | 'video'; previewSeconds: number }
const route = useRoute()
const course = ref<Course | null>(null)
const playback = ref<Playback | null>(null)
const loading = ref(true)
const error = ref('')
const currentTime = ref(0)
const previewStopped = ref(false)
const courseId = computed(() => String(route.params.id || ''))
const requestedChapter = computed(() => Number(route.query.chapterId || 0))
const activeChapter = computed(() => {
  const chapters = course.value?.chapters ?? []
  return chapters.find(chapter => chapter.id === requestedChapter.value) ??
    chapters.find(chapter => !chapter.locked) ?? null
})

async function load(): Promise<void> {
  loading.value = true
  error.value = ''
  playback.value = null
  previewStopped.value = false
  try {
    course.value = await tvRequest<Course>('/courses/' + encodeURIComponent(courseId.value))
    if (!activeChapter.value) {
      error.value = 'بۇ دەرسنىڭ ئوچۇق بابى يوق'
      return
    }
    if (activeChapter.value.locked) {
      error.value = 'بۇ بابنى ئېچىش ئۈچۈن دەرسنى سېتىۋېلىڭ'
      return
    }
    playback.value = await window.api.tvPlayback(
      '/courses/' + encodeURIComponent(courseId.value) + '/chapters/' + activeChapter.value.id + '/play',
      currentToken()
    )
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : 'قويۇش ئادرېسى ئېچىلمىدى'
  } finally {
    loading.value = false
  }
}

function enforcePreview(event: Event): void {
  const media = event.target as HTMLMediaElement
  currentTime.value = media.currentTime
  const limit = playback.value?.previewSeconds ?? 0
  if (limit > 0 && media.currentTime >= limit) {
    media.pause()
    media.currentTime = limit
    previewStopped.value = true
  }
}

watch([courseId, requestedChapter], () => void load())
onMounted(() => void load())
</script>

<template>
  <main class="player-page" dir="rtl">
    <TopBar active="books" />
    <button class="player-back" type="button" @click="$router.back()">←　قايتىش</button>
    <h1>{{ course?.title }}</h1>
    <h2>{{ activeChapter?.title }}</h2>
    <p v-if="loading" class="player-state">يۈكلىنىۋاتىدۇ…</p>
    <div v-else-if="error" class="player-state">
      <p>{{ error }}</p>
      <button type="button" @click="$router.push('/book/' + courseId)">باب تىزىملىكىگە قايتىش</button>
    </div>
    <template v-else-if="playback">
      <video v-if="playback.mediaKind === 'video'" class="media" controls playsinline preload="metadata" :src="playback.url" @timeupdate="enforcePreview" />
      <audio v-else class="audio" controls preload="metadata" :src="playback.url" @timeupdate="enforcePreview" />
      <p v-if="playback.previewSeconds > 0" class="preview-note">
        {{ previewStopped ? 'ھەقسىز كۆرۈش تاماملاندى' : 'ھەقسىز كۆرۈش · ' + playback.previewSeconds + ' سېكۇنت' }}
        <RouterLink v-if="course" :to="'/book/' + course.id">دەرسنى ئېچىش</RouterLink>
      </p>
    </template>
    <section class="player-chapters">
      <h2>بابلار تىزىملىكى</h2>
      <button v-for="chapter in course?.chapters || []" :key="chapter.id" type="button" :class="{ selected: chapter.id === activeChapter?.id }" @click="chapter.locked ? $router.push('/book/' + courseId) : $router.replace({ path: '/player/' + courseId, query: { chapterId: chapter.id } })">
        <span>{{ chapter.title }}</span><span>{{ chapter.locked ? '🔒' : chapter.mediaKind === 'video' ? 'فىلىم ▶' : 'ئاۋاز ▶' }}</span>
      </button>
    </section>
  </main>
</template>

<style scoped>
.player-page{width:1920px;min-height:100vh;padding:35px 60px 85px;background:#f5f6f8;color:#18181d;font-family:'UKIJ Tor',sans-serif}.player-back{margin:26px 0;border:0;background:none;color:#777;font:inherit;font-size:21px;cursor:pointer}.player-page h1{font-size:42px}.player-page>h2{font-size:28px;color:#63636d}.media{display:block;width:min(1300px,90%);max-height:720px;margin:30px auto;background:#09090b;border-radius:18px}.audio{display:block;width:min(1100px,90%);margin:50px auto}.player-state,.preview-note{font-size:22px;color:#777;text-align:center}.player-state button{padding:13px 25px;border:0;border-radius:24px;background:#ff8000;color:white;cursor:pointer;font:inherit}.preview-note a{margin-inline-start:20px;color:#f80}.player-chapters{width:min(1300px,100%);margin:45px auto}.player-chapters button{width:100%;display:flex;justify-content:space-between;padding:20px 24px;margin:10px 0;border:0;border-radius:12px;background:#fff;color:#27272e;font:inherit;font-size:22px;text-align:right;cursor:pointer}.player-chapters button.selected{background:#fff0e1;color:#d85f00}
</style>

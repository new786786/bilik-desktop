import { defineStore } from 'pinia'
import { ref } from 'vue'

// 全局播放状态：视频与音频共用同一套状态，方便后续切换播放引擎
export const usePlayerStore = defineStore('player', () => {
  const currentBookId = ref<string | null>(null)
  const isPlaying = ref(false)
  const rate = ref(1)
  const progress = ref(0)

  function setBook(id: string): void {
    currentBookId.value = id
  }
  function play(): void {
    isPlaying.value = true
  }
  function pause(): void {
    isPlaying.value = false
  }
  function setRate(r: number): void {
    rate.value = r
  }

  return { currentBookId, isPlaying, rate, progress, setBook, play, pause, setRate }
})

<script setup lang="ts">
import { computed } from 'vue'
import starIcon from '@renderer/assets/figma/imgStar.svg'

const props = withDefaults(
  defineProps<{
    cover: string
    title: string
    sub?: string
    score?: string | null
    coverAspect?: string
    rank?: number | null
    progress?: number | null
    episodes?: string | null
    time?: string | null
    gap?: number
  }>(),
  {
    sub: 'ئاۋازلىق فىلىم',
    score: '9.5',
    coverAspect: '348 / 495',
    rank: null,
    progress: null,
    episodes: null,
    time: null,
    gap: 25
  }
)

const hasEpisodes = computed(() => props.episodes != null)
</script>

<template>
  <article class="mcard" :style="{ gap: gap + 'px' }">
    <div class="mcard__poster" :style="{ aspectRatio: coverAspect }">
      <img :src="cover" alt="" />
      <div v-if="score != null" class="mcard__rate">
        <img class="mcard__star" :src="starIcon" alt="" />
        <span class="mcard__score">{{ score }}</span>
      </div>
    </div>

    <p v-if="rank != null" class="mcard__rank">{{ rank }}</p>

    <div class="mcard__meta">
      <p class="mcard__title" dir="rtl">{{ title }}</p>
      <div v-if="hasEpisodes" class="mcard__eprow">
        <span class="mcard__time">{{ time }}</span>
        <span class="mcard__ep" dir="rtl">{{ episodes }} قىسىم</span>
      </div>
      <p v-else class="mcard__sub" dir="rtl">{{ sub }}</p>
    </div>

    <div v-if="progress != null" class="mcard__progress">
      <div class="mcard__progress-fill" :style="{ width: progress + '%' }" />
    </div>
  </article>
</template>

<style scoped>
.mcard {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.mcard__poster {
  position: relative;
  width: 100%;
  border-radius: 40px;
  overflow: hidden;
}
.mcard__poster img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.mcard__rate {
  position: absolute;
  left: 30px;
  top: 30px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(0, 0, 0, 0.8);
  border-radius: 16px;
}
.mcard__star {
  width: 32px;
  height: 32px;
  display: block;
}
.mcard__score {
  font-family: 'Montserrat', system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-weight: 600;
  font-size: 24px;
  letter-spacing: 0.24px;
  color: #f47e1f;
}
.mcard__rank {
  margin: 0;
  width: 100%;
  text-align: right;
  font-family: 'SF Pro Display', system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-weight: 700;
  font-size: 72px;
  line-height: 1;
  color: #fff;
}
.mcard__meta {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: flex-end;
  width: 100%;
}
.mcard__title {
  margin: 0;
  width: 100%;
  font-size: 30px;
  color: #fff;
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mcard__sub {
  margin: 0;
  width: 100%;
  font-size: 23px;
  color: #bdbdbd;
  text-align: right;
}
.mcard__eprow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.mcard__ep {
  font-size: 23px;
  color: #bdbdbd;
  text-align: right;
  white-space: nowrap;
}
.mcard__time {
  font-size: 20px;
  color: #bdbdbd;
}
.mcard__progress {
  width: 100%;
  height: 8px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.18);
  overflow: hidden;
}
.mcard__progress-fill {
  height: 100%;
  border-radius: 4px;
  background: #f47e1f;
}
</style>

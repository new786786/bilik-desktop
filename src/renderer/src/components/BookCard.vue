<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    cover: string
    title: string
    sub?: string
    gap?: number
    rank?: number | null
    titleSize?: number
    coverAspect?: string
    coverHeight?: string | null
    coverRadius?: number
  }>(),
  {
    sub: 'ئاۋازلىق كىتاب',
    gap: 25,
    rank: null,
    titleSize: 30,
    coverAspect: '800 / 928',
    coverHeight: null,
    coverRadius: 30
  }
)

const coverStyle = computed(() => {
  const s: Record<string, string> = { borderRadius: props.coverRadius + 'px' }
  if (props.coverHeight) s.height = props.coverHeight
  else s.aspectRatio = props.coverAspect
  return s
})
</script>

<template>
  <article class="fm-card" :style="{ gap: gap + 'px' }">
    <div class="fm-card__cover" :style="coverStyle">
      <img :src="cover" alt="" />
    </div>
    <p v-if="rank != null" class="fm-card__rank">{{ rank }}</p>
    <div class="fm-card__meta">
      <p class="fm-card__title" :style="{ fontSize: titleSize + 'px' }" dir="rtl">{{ title }}</p>
      <p class="fm-card__sub" dir="rtl">{{ sub }}</p>
    </div>
  </article>
</template>

<style scoped>
.fm-card {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.fm-card__cover {
  width: 100%;
  overflow: hidden;
}
.fm-card__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.fm-card__rank {
  margin: 0;
  width: 100%;
  text-align: center;
  font-family: 'SF Pro Display', system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-weight: 600;
  font-size: 60px;
  letter-spacing: 2px;
  color: #000;
}
.fm-card__meta {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: flex-end;
  width: 100%;
}
.fm-card__title {
  margin: 0;
  width: 100%;
  color: #000;
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.fm-card__sub {
  margin: 0;
  width: 100%;
  font-size: 23px;
  color: #bdbdbd;
  text-align: right;
}
</style>

<script setup lang="ts">
import frame24 from '@renderer/assets/figma/imgFrame24.svg'
import frame23 from '@renderer/assets/figma/imgFrame23.svg'

interface RecCard {
  cover: string
  color: string
}
defineProps<{ cards: RecCard[] }>()

function grad(color: string): string {
  return `linear-gradient(180deg, ${color}00 0%, ${color} 80%)`
}
</script>

<template>
  <div class="rec-row">
    <article v-for="(c, i) in cards" :key="i" class="rec-card">
      <img class="rec-card__img" :src="c.cover" alt="" />
      <div class="rec-card__footer" :style="{ backgroundImage: grad(c.color) }">
        <p class="rec-card__title" dir="rtl">ئۈنۈمدارلىقنىڭ<br />مەخپىيىتى</p>
        <div class="rec-card__btns">
          <span class="rec-btn rec-btn--icon"><img :src="frame24" alt="" /></span>
          <span class="rec-btn rec-btn--listen">
            <img :src="frame23" alt="" />
            <span class="rec-btn__text" dir="rtl">ئاڭلايمەن</span>
          </span>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.rec-row {
  display: flex;
  gap: 25px;
  width: 100%;
  height: 464px;
}
.rec-card {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  background: #ca4b3a;
  border-radius: 40px;
  overflow: hidden;
}
.rec-card__img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 420.5px;
  object-fit: cover;
  display: block;
}
.rec-card__footer {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-end;
  backdrop-filter: blur(6.95px);
  -webkit-backdrop-filter: blur(6.95px);
}
.rec-card__title {
  margin: 0;
  width: 227px;
  font-size: 25px;
  line-height: normal;
  color: #fff;
  text-align: right;
}
.rec-card__btns {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}
.rec-btn {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 77px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.rec-btn--icon {
  width: 45px;
  height: 45px;
}
.rec-btn--icon img {
  width: 30px;
  height: 30px;
}
.rec-btn--listen {
  gap: 5px;
  padding: 8px 13px;
}
.rec-btn--listen img {
  width: 30px;
  height: 30px;
}
.rec-btn__text {
  font-size: 22px;
  color: #fff;
  white-space: nowrap;
}
</style>

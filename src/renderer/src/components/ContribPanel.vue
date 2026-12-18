<script setup lang="ts">
import arrow from '@renderer/assets/figma/imgLineDuotoneArrowsAltArrowRight.svg'

interface Person {
  name: string
  avatar: string
}
defineProps<{ items: Person[] }>()
</script>

<template>
  <aside class="contrib">
    <div class="contrib__head">
      <h3 class="contrib__title" dir="rtl">تۆھپىكارلار</h3>
      <p class="contrib__desc" dir="rtl">
        سۇپىمىزغا ئەڭ كۆپ ئەسەر تەرجىمە قىلىپ يوللىغانلار ۋە ئەڭ كۆپ كۈچ چىقارغانلارنى كۆرۈڭ.
      </p>
    </div>
    <div class="contrib__list">
      <div v-for="(c, i) in items" :key="i" class="contrib__item">
        <img class="contrib__arrow" :src="arrow" alt="" />
        <div class="contrib__right">
          <p class="contrib__name" dir="rtl">{{ c.name }}</p>
          <img class="contrib__avatar" :src="c.avatar" alt="" />
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.contrib {
  position: relative;
  flex-shrink: 0;
  width: 600px;
  padding: 22px;
  border-radius: 60px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 15px;
  background-color: #ff5a23;
  background-image:
    radial-gradient(90% 70% at 78% 8%, #fd7f00 0%, rgba(253, 127, 0, 0) 60%),
    radial-gradient(110% 85% at 22% 100%, #ff3039 0%, rgba(255, 48, 57, 0) 65%);
}
.contrib__head {
  position: relative;
  z-index: 1;
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: flex-end;
}
.contrib__title {
  margin: 0;
  font-size: 40px;
  font-weight: 400;
  color: #fff;
  text-align: right;
}
.contrib__desc {
  margin: 0;
  width: 100%;
  font-size: 25px;
  line-height: 1.298;
  color: #fff;
  opacity: 0.8;
  text-align: right;
}
.contrib__list {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 25px;
  width: 100%;
}
.contrib__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 5px 5px 27px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 41px;
}
.contrib__arrow {
  width: 40px;
  height: 40px;
  transform: rotate(180deg);
}
.contrib__right {
  display: flex;
  align-items: center;
  gap: 15px;
}
.contrib__name {
  margin: 0;
  font-size: 30px;
  color: #fff;
  text-align: right;
  white-space: nowrap;
}
.contrib__avatar {
  width: 105px;
  height: 105px;
  border-radius: 39px;
  object-fit: cover;
  border: 1.5px solid rgba(255, 255, 255, 0.2);
}
</style>

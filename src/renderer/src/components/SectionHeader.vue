<script setup lang="ts">
import chevron from '@renderer/assets/figma/imgIconOutlinedDirectionsChevronLeft.svg'

withDefaults(defineProps<{ title: string; size?: number; dark?: boolean }>(), {
  size: 50,
  dark: false
})
</script>

<template>
  <div class="sec-head" :class="{ 'sec-head--dark': dark }">
    <div class="sec-all">
      <img class="sec-all__icon" :src="chevron" alt="" />
      <span class="sec-all__text" dir="rtl">ھەممىسى</span>
    </div>
    <h2 class="sec-title" :style="{ fontSize: size + 'px' }" dir="rtl">{{ title }}</h2>
  </div>
</template>

<style scoped>
.sec-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  width: 100%;
}
.sec-all {
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}
.sec-all__icon {
  width: 28px;
  height: 28px;
}
.sec-all__text {
  color: #aaa;
  font-size: 23px;
  white-space: nowrap;
}
.sec-title {
  margin: 0;
  font-weight: 400;
  color: #000;
  white-space: nowrap;
  line-height: normal;
  text-align: right;
}
.sec-head--dark .sec-title {
  color: #fff;
}
.sec-head--dark .sec-all__icon {
  filter: brightness(0) invert(0.66);
}
</style>

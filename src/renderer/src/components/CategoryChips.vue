<script setup lang="ts">
interface Chip {
  bg: string
  label: string
  icon: string
}
defineProps<{ rows: Chip[][] }>()
</script>

<template>
  <section class="cat-rows">
    <div v-for="(row, ri) in rows" :key="ri" class="cat-row">
      <div v-for="c in row" :key="c.label" class="cat-chip" :style="{ background: c.bg }">
        <div class="cat-chip__icon"><img :src="c.icon" alt="" /></div>
        <div class="cat-chip__label-block">
          <p class="cat-chip__label" dir="rtl">{{ c.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cat-rows {
  display: flex;
  flex-direction: column;
  gap: 25px;
  width: 100%;
}
.cat-row {
  display: flex;
  gap: 25px;
  width: 100%;
}
.cat-chip {
  flex: 1 1 0;
  min-width: 0;
  height: 160px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 15px 20px 20px 15px;
  border-radius: 50px;
  overflow: hidden;
}
.cat-chip__icon {
  flex-shrink: 0;
  width: 110px;
  height: 110px;
}
.cat-chip__icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 10px 16px;
  box-sizing: border-box;
}
.cat-chip__label-block {
  flex: 1 1 0;
  min-width: 0;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
}
.cat-chip__label {
  margin: 0;
  font-size: 30px;
  color: #000;
  text-align: right;
  white-space: nowrap;
}
</style>

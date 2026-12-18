<script setup lang="ts">
// 收藏页 (BilikFM_complete · node 1:37084 / UI - 130) —— 移动端 390px 单独页面，Figma 1:1，RTL。
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { makeFig } from '@renderer/utils/figma'

const fig = makeFig(
  import.meta.glob('../assets/figma/saved-items/*', {
    eager: true,
    query: '?url',
    import: 'default'
  }) as Record<string, string>
)

const tabs = [
  { id: 'film', label: 'فىلىم' },
  { id: 'video', label: 'سىنچە' },
  { id: 'book', label: 'كىتاب' }
]
const activeTab = ref('book')

const cards = [
  { id: 1, progress: 'progress_1', checked: true, visible: true },
  { id: 2, progress: 'progress_2', checked: true, visible: true },
  { id: 3, progress: 'progress_3', checked: false, visible: true },
  { id: 4, progress: 'progress_4', checked: false, visible: false },
  { id: 5, progress: 'progress_4', checked: false, visible: false },
  { id: 6, progress: 'progress_5', checked: true, visible: true }
]

const TITLE = 'سودا تەپەككۇرى ۋ...'
const SUB = 'خەتلىك كىتاب'
</script>

<template>
  <div class="ui130-wrap">
    <div class="ui130" dir="rtl">
      <div class="ui130__status">
        <span class="ui130__status-time">9:41</span>
        <div class="ui130__status-icons" aria-hidden="true">
          <span class="ui130__status-cell" />
          <span class="ui130__status-wifi" />
          <span class="ui130__status-battery" />
        </div>
      </div>

      <div class="ui130__top-fade" aria-hidden="true" />

      <header class="ui130__header">
        <RouterLink class="ui130__icon-btn" to="/">
          <img :src="fig('ic_chevron_back')" alt="" />
        </RouterLink>
        <h1 class="ui130__title">ساقلىۋالغانلىرىم</h1>
        <button type="button" class="ui130__icon-btn">
          <img :src="fig('ic_filter')" alt="" />
        </button>
      </header>

      <!-- Top tabs -->
      <div class="ui130-tabs">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          class="ui130-tabs__item"
          :class="{ 'ui130-tabs__item--active': activeTab === t.id }"
          @click="activeTab = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <!-- Grid -->
      <div class="ui130-grid">
        <article
          v-for="c in cards"
          :key="c.id"
          class="ui130-card"
          :class="{ 'ui130-card--hidden': !c.visible }"
        >
          <div class="ui130-card__cover-wrap">
            <img class="ui130-card__cover" :src="fig('cover')" alt="" />
            <img v-if="c.checked" class="ui130-card__check" :src="fig('ic_check')" alt="" />
          </div>
          <div class="ui130-card__meta">
            <p class="ui130-card__title">{{ TITLE }}</p>
            <p class="ui130-card__sub">{{ SUB }}</p>
          </div>
          <img class="ui130-card__progress" :src="fig(c.progress)" alt="" />
        </article>
      </div>

      <!-- Bottom bar -->
      <div class="ui130-bottom">
        <button type="button" class="ui130-bottom__close">
          <img :src="fig('ic_close')" alt="" />
        </button>
        <div class="ui130-bottom__pill">
          <button type="button" class="ui130-bottom__action">ھەممىنى تاللايمەن</button>
          <button type="button" class="ui130-bottom__action ui130-bottom__action--danger">ئۆچۈرىمەن</button>
        </div>
      </div>

      <div class="ui130__home" aria-hidden="true"><span /></div>
    </div>
  </div>
</template>

<style scoped>
.ui130-wrap {
  width: 390px;
  margin: 0 auto;
  min-height: 100vh;
}

.ui130 {
  position: relative;
  width: 390px;
  min-height: 100vh;
  background: #f5f7fa;
  color: #1a1a1a;
  font-family: 'UKIJ Tor', system-ui, sans-serif;
  overflow-x: hidden;
  padding-bottom: 90px;
}

.ui130__status {
  position: relative;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 54px;
  padding: 0 28px 0 32px;
}

.ui130__status-time {
  font-family: system-ui, sans-serif;
  font-size: 17px;
  font-weight: 590;
  line-height: 22px;
}

.ui130__status-icons {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ui130__status-cell,
.ui130__status-wifi,
.ui130__status-battery {
  display: block;
  background: #000;
  opacity: 0.85;
}

.ui130__status-cell {
  width: 19px;
  height: 12px;
  clip-path: polygon(0 100%, 20% 100%, 20% 40%, 40% 40%, 40% 20%, 60% 20%, 60% 0, 100% 0, 100% 100%);
}

.ui130__status-wifi {
  width: 17px;
  height: 12px;
  clip-path: polygon(50% 100%, 0 30%, 15% 30%, 50% 65%, 85% 30%, 100% 30%);
}

.ui130__status-battery {
  width: 25px;
  height: 12px;
  border: 1px solid rgba(0, 0, 0, 0.35);
  border-radius: 4px;
  position: relative;
}

.ui130__status-battery::after {
  content: '';
  position: absolute;
  left: 2px;
  top: 2px;
  bottom: 2px;
  width: 17px;
  background: #000;
  border-radius: 2px;
}

.ui130__top-fade {
  position: absolute;
  top: 0;
  left: 0;
  width: 390px;
  height: 119px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #fff 57.797%);
  pointer-events: none;
  z-index: 2;
}

.ui130__header {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 354px;
  margin: 15px auto 0;
}

.ui130__icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  padding: 7px;
  border: none;
  border-radius: 60px;
  background: rgba(255, 255, 255, 0.2);
  flex-shrink: 0;
  cursor: pointer;
}

.ui130__icon-btn img {
  width: 24px;
  height: 24px;
  display: block;
}

.ui130__title {
  margin: 0;
  font-size: 20px;
  font-weight: 400;
  line-height: normal;
  text-align: right;
  padding-bottom: 6px;
}

/* Tabs */
.ui130-tabs {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 4px;
  width: 354px;
  height: 51px;
  margin: 38px auto 0;
  padding: 5px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
}

.ui130-tabs__item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 9px 16px;
  border: none;
  border-radius: 16px;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  color: #b9b9b9;
  cursor: pointer;
  position: relative;
}

.ui130-tabs__item--active {
  color: #fff;
  font-size: 15px;
  background: #f47e1f;
  box-shadow: inset 0 0 13px 0 #f47e1f;
}

/* Grid */
.ui130-grid {
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px 10px;
  width: 354px;
  margin: 15px auto 0;
}

.ui130-card {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.ui130-card--hidden {
  visibility: hidden;
}

.ui130-card__cover-wrap {
  position: relative;
  width: 100%;
  height: 131px;
  border-radius: 15px;
  overflow: hidden;
}

.ui130-card__cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 15px;
  display: block;
}

.ui130-card__check {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 16px;
  height: 16px;
}

.ui130-card__meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
  width: 100%;
}

.ui130-card__title {
  margin: 0;
  width: 100%;
  font-size: 14px;
  text-align: right;
  padding-bottom: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui130-card__sub {
  margin: 0;
  width: 100%;
  font-size: 12px;
  color: #bdbdbd;
  text-align: right;
  padding-bottom: 2px;
}

.ui130-card__progress {
  width: 100%;
  height: 2px;
  display: block;
}

/* Bottom bar */
.ui130-bottom {
  position: fixed;
  bottom: 26px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 354px;
}

.ui130-bottom__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 51px;
  height: 51px;
  padding: 7px;
  border: none;
  border-radius: 77px;
  background: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  flex-shrink: 0;
}

.ui130-bottom__close img {
  width: 24px;
  height: 24px;
}

.ui130-bottom__pill {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 4px;
  height: 51px;
  padding: 5px;
  border-radius: 58px;
  background: rgba(255, 255, 255, 0.6);
}

.ui130-bottom__action {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 9px 16px;
  border: none;
  border-radius: 16px;
  background: transparent;
  font-family: inherit;
  font-size: 13px;
  color: #1d1d1d;
  cursor: pointer;
}

.ui130-bottom__action--danger {
  color: #ff2d55;
}

.ui130__home {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 390px;
  height: 21px;
  z-index: 9;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 8px;
}

.ui130__home span {
  display: block;
  width: 139px;
  height: 5px;
  border-radius: 100px;
  background: #000;
}
</style>

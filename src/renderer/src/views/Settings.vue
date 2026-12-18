<script setup lang="ts">
// 个人资料/设置页 (BilikFM_complete · node 1:30232 / UI - 15) —— 移动端 390px 单独页面，Figma 1:1，RTL。
// 注：用户指定 node 141:1513 在 Figma 中无效，本页按最接近的 UI-15 实现。
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { makeFig } from '@renderer/utils/figma'

const fig = makeFig(
  import.meta.glob('../assets/figma/profile/*', {
    eager: true,
    query: '?url',
    import: 'default'
  }) as Record<string, string>
)

type ThemeMode = 'dark' | 'light' | 'system'
const themeMode = ref<ThemeMode>('system')
const notifyOn = ref(true)

const helpRows = [
  { label: 'بىلىك بىلەن ئالاقە' },
  { label: 'ئەپكە باھا بېرىڭ' },
  { label: 'دوستلارغا تەۋسىيە قىلىش' },
  { label: 'مەخپىيەتلىك كېلىشىمى' },
  { label: 'ئەپ نەشىرى', hint: 'Verison 1.2.2.2' },
  { label: 'بىز ھەققىدە', hint: 'BILIK FM' }
]
</script>

<template>
  <div class="ui15-wrap">
    <div class="ui15" dir="rtl">
      <div class="ui15__status">
        <span class="ui15__status-time">9:41</span>
        <div class="ui15__status-icons" aria-hidden="true">
          <span class="ui15__status-cell" />
          <span class="ui15__status-wifi" />
          <span class="ui15__status-battery" />
        </div>
      </div>

      <div class="ui15__top-fade" aria-hidden="true" />

      <header class="ui15__header">
        <div class="ui15__header-actions">
          <RouterLink class="ui15__icon-btn" to="/">
            <img :src="fig('ic_chevron_back')" alt="" />
          </RouterLink>
          <button type="button" class="ui15__icon-btn">
            <img :src="fig('ic_search')" alt="" />
          </button>
        </div>
        <h1 class="ui15__title">تەڭشەكلەر</h1>
      </header>

      <section class="ui15-profile">
        <div class="ui15-profile__info">
          <div class="ui15-profile__name-row">
            <p class="ui15-profile__name">Artizim studio</p>
            <img class="ui15-profile__name-chev" :src="fig('ic_chevron')" alt="" />
          </div>
          <div class="ui15-profile__meta">
            <div class="ui15-profile__phone">
              <img :src="fig('ic_smartphone')" alt="" />
              <span>18156666666</span>
            </div>
            <img class="ui15-profile__meta-div" :src="fig('stat_divider')" alt="" />
            <div class="ui15-profile__uid">
              <span>UID:1552</span>
              <img :src="fig('ic_copy')" alt="" />
            </div>
          </div>
        </div>
        <img class="ui15-profile__avatar" :src="fig('avatar')" alt="" />
      </section>

      <div class="ui15__body">
        <!-- كۆرۈنۈش -->
        <section class="ui15-section">
          <div class="ui15-section__head">
            <span class="ui15-section__title">كۆرۈنۈش</span>
          </div>
          <div class="ui15-theme">
            <button
              type="button"
              class="ui15-theme__item"
              :class="{ 'ui15-theme__item--active': themeMode === 'dark' }"
              @click="themeMode = 'dark'"
            >
              <img :src="fig('ic_moon')" alt="" />
              <span>قاراڭغۇ</span>
            </button>
            <button
              type="button"
              class="ui15-theme__item"
              :class="{ 'ui15-theme__item--active': themeMode === 'light' }"
              @click="themeMode = 'light'"
            >
              <img :src="fig('ic_sun')" alt="" />
              <span>كۈندۈز</span>
            </button>
            <button
              type="button"
              class="ui15-theme__item"
              :class="{ 'ui15-theme__item--active': themeMode === 'system' }"
              @click="themeMode = 'system'"
            >
              <img :src="fig('ic_zap')" alt="" />
              <span>سېستىما</span>
            </button>
          </div>
        </section>

        <!-- بىخەتەرلىك -->
        <section class="ui15-section">
          <div class="ui15-section__head">
            <span class="ui15-section__title">بىخەتەرلىك</span>
          </div>
          <div class="ui15-card">
            <div class="ui15-row">
              <img class="ui15-row__chev" :src="fig('ic_chevron')" alt="" />
              <span class="ui15-row__hint">138****8888</span>
              <span class="ui15-row__label">تېلېفون نومۇر</span>
            </div>
            <img class="ui15-divider" :src="fig('divider')" alt="" />
            <div class="ui15-bind-row">
              <div class="ui15-bind-row__actions">
                <button type="button" class="ui15-btn ui15-btn--wechat">
                  <span>باغلايمەن</span>
                  <img :src="fig('logo_wechat')" alt="" />
                </button>
                <button type="button" class="ui15-btn ui15-btn--unbind">
                  <span>يىشىمەن</span>
                  <img :src="fig('ic_unbind')" alt="" />
                </button>
              </div>
              <span class="ui15-bind-row__label">ئۈندىدار</span>
            </div>
            <img class="ui15-divider" :src="fig('divider')" alt="" />
            <div class="ui15-bind-row">
              <div class="ui15-bind-row__actions">
                <button type="button" class="ui15-btn ui15-btn--apple">
                  <span>باغلايمەن</span>
                  <img :src="fig('logo_apple')" alt="" />
                </button>
                <button type="button" class="ui15-btn ui15-btn--unbind">
                  <span>يىشىمەن</span>
                  <img :src="fig('ic_unbind')" alt="" />
                </button>
              </div>
              <span class="ui15-bind-row__label">ئالما ھىسابات</span>
            </div>
            <img class="ui15-divider" :src="fig('divider')" alt="" />
            <div class="ui15-row">
              <img class="ui15-row__chev" :src="fig('ic_chevron')" alt="" />
              <span class="ui15-row__hint">ئۆزگەرتىش</span>
              <span class="ui15-row__label">مەخپى نومۇر</span>
            </div>
            <img class="ui15-divider" :src="fig('divider')" alt="" />
            <div class="ui15-row ui15-row--solo">
              <img class="ui15-row__chev" :src="fig('ic_chevron')" alt="" />
              <span class="ui15-row__label">ھېساباتنى بىكار قىلىش</span>
            </div>
          </div>
        </section>

        <!-- ئادەتتىكى تەڭشەك -->
        <section class="ui15-section">
          <div class="ui15-section__head">
            <span class="ui15-section__title">ئادەتتىكى تەڭشەك</span>
          </div>
          <div class="ui15-card">
            <div class="ui15-row">
              <img class="ui15-row__chev" :src="fig('ic_chevron')" alt="" />
              <span class="ui15-row__hint">قۇشۇش</span>
              <span class="ui15-row__label">ئېكران كۆزنەكچىسى</span>
            </div>
            <img class="ui15-divider" :src="fig('divider')" alt="" />
            <div class="ui15-row">
              <img class="ui15-row__chev" :src="fig('ic_chevron')" alt="" />
              <span class="ui15-row__hint">ئۆزگەرتىش</span>
              <span class="ui15-row__label">تىلى</span>
            </div>
            <img class="ui15-divider" :src="fig('divider')" alt="" />
            <div class="ui15-row ui15-row--toggle">
              <button
                type="button"
                class="ui15-toggle"
                :class="{ 'ui15-toggle--on': notifyOn }"
                aria-label="toggle"
                @click="notifyOn = !notifyOn"
              >
                <span class="ui15-toggle__knob" />
              </button>
              <span class="ui15-row__label">ئۇقتۇرۇش قۇبۇللاش</span>
            </div>
          </div>
        </section>

        <!-- ياردەم ۋە ئۇچۇر -->
        <section class="ui15-section">
          <div class="ui15-section__head">
            <span class="ui15-section__title">ياردەم ۋە ئۇچۇر</span>
          </div>
          <div class="ui15-card">
            <template v-for="(row, i) in helpRows" :key="row.label">
              <div class="ui15-row" :class="{ 'ui15-row--solo': !row.hint }">
                <img class="ui15-row__chev" :src="fig('ic_chevron')" alt="" />
                <span v-if="row.hint" class="ui15-row__hint">{{ row.hint }}</span>
                <span class="ui15-row__label ui15-row__label--lg">{{ row.label }}</span>
              </div>
              <img v-if="i < helpRows.length - 1" class="ui15-divider" :src="fig('divider')" alt="" />
            </template>
          </div>
        </section>
      </div>

      <p class="ui15__credit">Design BY @Artizim 2026</p>

      <button type="button" class="ui15-logout">
        <img :src="fig('ic_logout')" alt="" />
        <span>ھېساباتتىن چېكىنىمەن</span>
      </button>

      <div class="ui15__home" aria-hidden="true"><span /></div>
    </div>
  </div>
</template>

<style scoped>
.ui15-wrap {
  width: 390px;
  margin: 0 auto;
  min-height: 100vh;
}

.ui15 {
  position: relative;
  width: 390px;
  min-height: 100vh;
  background: #f5f7fa;
  color: #1a1a1a;
  font-family: 'UKIJ Tor', system-ui, sans-serif;
  overflow-x: hidden;
  padding-bottom: 120px;
}

.ui15__status {
  position: relative;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 54px;
  padding: 0 28px 0 32px;
}

.ui15__status-time {
  font-family: system-ui, sans-serif;
  font-size: 17px;
  font-weight: 590;
  line-height: 22px;
}

.ui15__status-icons {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ui15__status-cell,
.ui15__status-wifi,
.ui15__status-battery {
  display: block;
  background: #000;
  opacity: 0.85;
}

.ui15__status-cell {
  width: 19px;
  height: 12px;
  clip-path: polygon(0 100%, 20% 100%, 20% 40%, 40% 40%, 40% 20%, 60% 20%, 60% 0, 100% 0, 100% 100%);
}

.ui15__status-wifi {
  width: 17px;
  height: 12px;
  clip-path: polygon(50% 100%, 0 30%, 15% 30%, 50% 65%, 85% 30%, 100% 30%);
}

.ui15__status-battery {
  width: 25px;
  height: 12px;
  border: 1px solid rgba(0, 0, 0, 0.35);
  border-radius: 4px;
  position: relative;
}

.ui15__status-battery::after {
  content: '';
  position: absolute;
  left: 2px;
  top: 2px;
  bottom: 2px;
  width: 17px;
  background: #000;
  border-radius: 2px;
}

.ui15__top-fade {
  position: absolute;
  top: 0;
  left: 0;
  width: 390px;
  height: 119px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #fff 57.797%);
  pointer-events: none;
  z-index: 2;
}

.ui15__header {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 354px;
  margin: 15px auto 0;
}

.ui15__header-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ui15__icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

.ui15__icon-btn img {
  width: 24px;
  height: 24px;
  display: block;
}

.ui15__title {
  margin: 0;
  font-size: 20px;
  font-weight: 400;
  line-height: 1;
  padding-bottom: 6px;
}

.ui15-profile {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 354px;
  margin: 29px auto 0;
  padding-left: 5px;
}

.ui15-profile__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ui15-profile__name-row {
  display: flex;
  align-items: center;
}

.ui15-profile__name {
  margin: 0;
  font-family: 'DIN Alternate', system-ui, sans-serif;
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
}

.ui15-profile__name-chev {
  width: 24px;
  height: 24px;
  transform: scaleX(-1);
}

.ui15-profile__meta {
  display: flex;
  align-items: center;
  gap: 12px;
  opacity: 0.8;
}

.ui15-profile__phone,
.ui15-profile__uid {
  display: flex;
  align-items: center;
  gap: 3px;
  font-family: 'HarmonyOS Sans', system-ui, sans-serif;
  font-size: 14px;
  color: #888;
}

.ui15-profile__phone img,
.ui15-profile__uid img {
  width: 14px;
  height: 14px;
}

.ui15-profile__uid {
  gap: 5px;
}

.ui15-profile__meta-div {
  width: 1px;
  height: 8px;
}

.ui15-profile__avatar {
  width: 65px;
  height: 65px;
  border-radius: 26px;
  border: 1px solid #fff;
  object-fit: cover;
  flex-shrink: 0;
}

.ui15__body {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 21px;
  width: 354px;
  margin: 32px auto 0;
}

.ui15-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ui15-section__head {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 5px;
}

.ui15-section__title {
  font-size: 14px;
  color: #1a1a1a;
}

.ui15-theme {
  display: flex;
  gap: 4px;
  padding: 5px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
}

.ui15-theme__item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 50px;
  padding: 9px 16px;
  border: none;
  border-radius: 16px;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  color: #b9b9b9;
}

.ui15-theme__item img {
  width: 20px;
  height: 20px;
}

.ui15-theme__item--active {
  background: #f47e1f;
  color: #fff;
  font-size: 15px;
  box-shadow: inset 0 0 13px 0 #f47e1f;
}

.ui15-theme__item--active img {
  filter: brightness(0) invert(1);
}

.ui15-card {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 20px;
  border-radius: 20px;
  background: #fff;
}

.ui15-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
}

.ui15-row--solo {
  justify-content: flex-end;
}

.ui15-row--solo .ui15-row__chev {
  margin-left: auto;
  order: -1;
}

.ui15-row--toggle {
  justify-content: flex-end;
  gap: 0;
}

.ui15-row--toggle .ui15-toggle {
  margin-left: auto;
  order: -1;
}

.ui15-row__chev {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.ui15-row__hint {
  flex: 1;
  text-align: left;
  font-family: 'HarmonyOS Sans', Arial, system-ui, sans-serif;
  font-size: 14px;
  color: #c5c5c5;
  padding-left: 8px;
}

.ui15-row__label {
  width: 192px;
  text-align: right;
  font-size: 15px;
  color: #000;
  flex-shrink: 0;
  padding-bottom: 5px;
}

.ui15-row__label--lg {
  font-size: 16px;
}

.ui15-divider {
  width: 100%;
  height: 1px;
  display: block;
}

.ui15-bind-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ui15-bind-row__actions {
  display: flex;
  gap: 10px;
}

.ui15-bind-row__label {
  flex: 1;
  text-align: right;
  font-size: 15px;
  padding-bottom: 5px;
}

.ui15-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 9px 13px;
  border: none;
  border-radius: 16px;
  font-family: inherit;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
}

.ui15-btn img {
  width: 16px;
  height: 16px;
}

.ui15-btn--wechat {
  background: #22d028;
}

.ui15-btn--apple {
  background: #000;
}

.ui15-btn--unbind {
  background: #ff1d29;
}

.ui15-toggle {
  position: relative;
  width: 51px;
  height: 31px;
  padding: 0;
  border: none;
  border-radius: 100px;
  background: #e5e5e5;
  cursor: pointer;
  flex-shrink: 0;
}

.ui15-toggle--on {
  background: #f47e1f;
}

.ui15-toggle__knob {
  position: absolute;
  top: 50%;
  left: 2px;
  transform: translateY(-50%);
  width: 27px;
  height: 27px;
  border-radius: 100px;
  background: #fff;
  box-shadow:
    0 0 0 0 rgba(0, 0, 0, 0.04),
    0 3px 8px rgba(0, 0, 0, 0.15),
    0 3px 1px rgba(0, 0, 0, 0.06);
  transition: left 0.2s;
}

.ui15-toggle--on .ui15-toggle__knob {
  left: 22px;
}

.ui15__credit {
  position: absolute;
  bottom: 149px;
  left: 0;
  right: 0;
  margin: 0;
  text-align: center;
  font-family: 'DIN Alternate', system-ui, sans-serif;
  font-size: 10px;
  font-weight: 700;
  color: #b9b9b9;
}

.ui15-logout {
  position: fixed;
  bottom: 31px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 8;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 354px;
  padding: 20px;
  border: none;
  border-radius: 43px;
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 17px 39.9px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  font-family: inherit;
  font-size: 16px;
  color: #ff4d4f;
}

.ui15-logout img {
  width: 24px;
  height: 24px;
}

.ui15__home {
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

.ui15__home span {
  display: block;
  width: 139px;
  height: 5px;
  border-radius: 100px;
  background: #000;
}
</style>

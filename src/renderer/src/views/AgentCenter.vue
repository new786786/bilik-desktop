<script setup lang="ts">
// 代理中心页 (BilikFM_complete · node 1:36447 / UI - 133) —— 移动端 390px 单独页面，Figma 1:1，RTL。
import { RouterLink } from 'vue-router'
import { makeFig } from '@renderer/utils/figma'

const fig = makeFig(
  import.meta.glob('../assets/figma/agent-center/*', {
    eager: true,
    query: '?url',
    import: 'default'
  }) as Record<string, string>
)

const figR = makeFig(
  import.meta.glob('../assets/figma/*', {
    eager: true,
    query: '?url',
    import: 'default'
  }) as Record<string, string>
)

const appIdRows = [
  { label: 'ئەپچاق كودى', value: 'APPID : 123161ds65a1d5a' },
  { label: 'باشبەت ئۇلىنىش ئادېرسى', value: 'APPID : 123161ds65a1d5a' },
  { label: 'ئالىي ئەزالىق ئۇلانمىسى', value: 'APPID : 123161ds65a1d5a' },
  { label: 'ئەپ چۈشۈرۈش ئۇلانمىسى', value: 'APPID : 123161ds65a1d5a' },
  { label: 'تېلېۋىزۇر ئەپ ئۇلانمىسى', value: 'APPID : 123161ds65a1d5a' }
]

const quickActions = [
  { icon: 'ic_file', label: 'نەقلەشتۈرگىنىم' },
  { icon: 'ic_aperture', label: 'تەشۋىقات' },
  { icon: 'ic_users', label: 'خېرىدارلىرىم' }
]

const contactRows = ['بىلىك بىلەن ئالاقە', 'ۋاكالەتچىلەر دەرىسلىكى']
</script>

<template>
  <div class="ui133-wrap">
    <div class="ui133" dir="rtl">
      <!-- Status Bar -->
      <div class="ui133__status">
        <span class="ui133__status-time">9:41</span>
        <div class="ui133__status-icons" aria-hidden="true">
          <span class="ui133__status-cell" />
          <span class="ui133__status-wifi" />
          <span class="ui133__status-battery" />
        </div>
      </div>

      <div class="ui133__top-fade" aria-hidden="true" />

      <!-- Header -->
      <header class="ui133__header">
        <RouterLink class="ui133__back" to="/">
          <img :src="fig('ic_chevron_back')" alt="" />
        </RouterLink>
        <h1 class="ui133__title">ۋاكالەتچىلىك مەركىزى</h1>
      </header>

      <!-- Scroll body -->
      <div class="ui133__body">
        <!-- Profile card -->
        <section class="ui133-card ui133-card--profile">
          <div class="ui133-profile">
            <div class="ui133-profile__info">
              <p class="ui133-profile__name">Artizim studio</p>
              <div class="ui133-profile__badge">
                <img class="ui133-profile__spark" :src="fig('imgSparkles')" alt="" />
                <span class="ui133-profile__role">قابىل ۋاكالەتچى</span>
              </div>
            </div>
            <img class="ui133-profile__avatar" :src="fig('avatar')" alt="" />
          </div>

          <div class="ui133-balance">
            <p class="ui133-balance__amount">
              <span class="ui133-balance__yen">¥</span><span class="ui133-balance__int">25</span><span class="ui133-balance__dec">.00</span>
            </p>
            <div class="ui133-balance__stats">
              <div class="ui133-balance__stat">
                <span class="ui133-balance__stat-val">¥0.00</span>
                <span class="ui133-balance__stat-label">نەقلەشتۈرگىنىم</span>
              </div>
              <img class="ui133-balance__divider" :src="fig('stat_divider')" alt="" />
              <div class="ui133-balance__stat">
                <span class="ui133-balance__stat-val">¥25.00</span>
                <span class="ui133-balance__stat-label">بارلىق كىرىم</span>
              </div>
            </div>
          </div>

          <!-- Virtual card -->
          <div class="ui133-vcard">
            <div class="ui133-vcard__blur ui133-vcard__blur--red" aria-hidden="true" />
            <div class="ui133-vcard__blur ui133-vcard__blur--orange" aria-hidden="true" />
            <img class="ui133-vcard__wave" :src="fig('card_wave')" alt="" />
            <img class="ui133-vcard__head" :src="fig('card_head')" alt="" />
            <img class="ui133-vcard__logo" :src="fig('card_logo')" alt="" />
            <img class="ui133-vcard__chip" :src="fig('ic_chip')" alt="" />
            <div class="ui133-vcard__meta">
              <div class="ui133-vcard__phone">
                <img :src="fig('ic_smartphone')" alt="" />
                <span>18156666666</span>
              </div>
              <img class="ui133-vcard__meta-div" :src="fig('card_divider')" alt="" />
              <div class="ui133-vcard__uid">
                <span>UID:1552</span>
                <img :src="fig('ic_copy')" alt="" />
              </div>
            </div>
          </div>
        </section>

        <!-- Quick actions -->
        <div class="ui133-actions">
          <button v-for="a in quickActions" :key="a.label" type="button" class="ui133-actions__item">
            <img :src="fig(a.icon)" alt="" />
            <span>{{ a.label }}</span>
          </button>
        </div>

        <!-- APPID list -->
        <section class="ui133-card ui133-card--list">
          <template v-for="(row, i) in appIdRows" :key="row.label">
            <div class="ui133-appid">
              <div class="ui133-appid__head">
                <span class="ui133-appid__hint">(چەكسىڭىز كۆچۈرىلىدۇ)</span>
                <span class="ui133-appid__label">{{ row.label }}</span>
              </div>
              <p class="ui133-appid__value">{{ row.value }}</p>
            </div>
            <img v-if="i < appIdRows.length - 1" class="ui133-divider" :src="fig('divider')" alt="" />
          </template>
        </section>

        <!-- Contact -->
        <section class="ui133-card ui133-card--list">
          <template v-for="(row, i) in contactRows" :key="row">
            <div class="ui133-link-row">
              <img class="ui133-link-row__chev" :src="figR('imgIconOutlinedDirectionsChevronLeft')" alt="" />
              <span class="ui133-link-row__text">{{ row }}</span>
            </div>
            <img v-if="i < contactRows.length - 1" class="ui133-divider" :src="fig('divider')" alt="" />
          </template>
        </section>

        <!-- Promo -->
        <section class="ui133-promo">
          <div class="ui133-promo__art">
            <img class="ui133-promo__book1" :src="fig('promo_book1')" alt="" />
            <img class="ui133-promo__qr-small" :src="fig('promo_qr')" alt="" />
            <img class="ui133-promo__head" :src="fig('promo_head')" alt="" />
            <img class="ui133-promo__book2" :src="fig('promo_book2')" alt="" />
            <img class="ui133-promo__tape" :src="fig('promo_tape')" alt="" />
            <img class="ui133-promo__logo" :src="fig('promo_logo')" alt="" />
            <p class="ui133-promo__ver">Verison 1.2.2.2 (2026)</p>
            <img class="ui133-promo__mascot" :src="fig('promo_mascot')" alt="" />
            <p class="ui133-promo__desc">
              بىز سىزنى ئەڭ سۈپەتلىك ئۈنلۈك كىتابلار ۋە ئېلېكترونلۇق ئەسەرلەر بىلەن تەمىنلەيمىز. كۆزىڭىز تالغاندا قۇلىقىڭىزنى، قۇلىقىڭىز تالغاندا كۆزىڭىزنى ئىشلىتىپ بىلىم دېڭىزىدا ئۈزۈڭ.
            </p>
            <div class="ui133-promo__tagline">
              <p>Bilik —</p>
              <p>Your mobile</p>
              <p>library.</p>
            </div>
            <img class="ui133-promo__qr" :src="fig('promo_qr_photo')" alt="" />
          </div>
        </section>

        <!-- End marker -->
        <div class="ui133-end">
          <img :src="fig('end_marker')" alt="" />
          <span>تۈگىدى</span>
        </div>
      </div>

      <div class="ui133__bottom-fade" aria-hidden="true" />

      <!-- Fixed CTA -->
      <button type="button" class="ui133-cta">
        <span>پۇل نەقلەشتۈرىمەن</span>
        <img class="ui133-cta__arrow" :src="fig('ic_arrow_left')" alt="" />
      </button>

      <!-- Home indicator -->
      <div class="ui133__home" aria-hidden="true"><span /></div>
    </div>
  </div>
</template>

<style scoped>
.ui133-wrap {
  width: 390px;
  margin: 0 auto;
  min-height: 100vh;
}

.ui133 {
  position: relative;
  width: 390px;
  min-height: 100vh;
  background: #f5f7fa;
  color: #1a1a1a;
  font-family: 'UKIJ Tor', system-ui, sans-serif;
  overflow-x: hidden;
  padding-bottom: 110px;
}

/* ---- Status bar ---- */
.ui133__status {
  position: relative;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 54px;
  padding: 0 28px 0 32px;
}

.ui133__status-time {
  font-family: system-ui, sans-serif;
  font-size: 17px;
  font-weight: 590;
  line-height: 22px;
}

.ui133__status-icons {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ui133__status-cell,
.ui133__status-wifi,
.ui133__status-battery {
  display: block;
  background: #000;
  opacity: 0.85;
}

.ui133__status-cell {
  width: 19px;
  height: 12px;
  clip-path: polygon(0 100%, 20% 100%, 20% 40%, 40% 40%, 40% 20%, 60% 20%, 60% 0, 100% 0, 100% 100%);
}

.ui133__status-wifi {
  width: 17px;
  height: 12px;
  border-radius: 0 0 50% 50%;
  clip-path: polygon(50% 100%, 0 30%, 15% 30%, 50% 65%, 85% 30%, 100% 30%);
}

.ui133__status-battery {
  width: 25px;
  height: 12px;
  border: 1px solid rgba(0, 0, 0, 0.35);
  border-radius: 4px;
  position: relative;
}

.ui133__status-battery::after {
  content: '';
  position: absolute;
  left: 2px;
  top: 2px;
  bottom: 2px;
  width: 17px;
  background: #000;
  border-radius: 2px;
}

/* ---- Gradients ---- */
.ui133__top-fade {
  position: absolute;
  top: 0;
  left: 0;
  width: 390px;
  height: 119px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, #fff 57.797%);
  pointer-events: none;
  z-index: 2;
}

.ui133__bottom-fade {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 390px;
  height: 84px;
  background: linear-gradient(to bottom, rgba(245, 247, 250, 0) 0%, #f5f7fa 57.797%);
  pointer-events: none;
  z-index: 8;
}

/* ---- Header ---- */
.ui133__header {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 354px;
  margin: 15px auto 0;
}

.ui133__back {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  padding: 7px;
  border-radius: 60px;
  background: rgba(255, 255, 255, 0.2);
  flex-shrink: 0;
}

.ui133__back img {
  width: 24px;
  height: 24px;
  display: block;
}

.ui133__title {
  margin: 0;
  font-size: 20px;
  font-weight: 400;
  line-height: normal;
  text-align: right;
  padding-bottom: 6px;
}

/* ---- Body ---- */
.ui133__body {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 354px;
  margin: 38px auto 0;
}

.ui133-card {
  background: #fff;
  width: 100%;
}

.ui133-card--profile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-radius: 48px;
}

.ui133-card--list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 20px;
  border-radius: 26px;
}

/* Profile row */
.ui133-profile {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-left: 10px;
}

.ui133-profile__info {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  min-width: 0;
}

.ui133-profile__name {
  margin: 0;
  font-family: 'DIN Alternate', 'Arial Narrow', sans-serif;
  font-size: 18px;
  font-weight: 700;
  line-height: normal;
  text-align: right;
  white-space: nowrap;
}

.ui133-profile__badge {
  display: flex;
  align-items: center;
  gap: 3px;
  border-radius: 47px;
}

.ui133-profile__spark {
  width: 21px;
  height: 19px;
  object-fit: cover;
  flex-shrink: 0;
}

.ui133-profile__role {
  font-size: 11px;
  color: #888;
  line-height: normal;
  padding-bottom: 2px;
}

.ui133-profile__avatar {
  width: 55px;
  height: 55px;
  border-radius: 32.5px;
  border: 1px solid #fff;
  object-fit: cover;
  flex-shrink: 0;
}

/* Balance */
.ui133-balance {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.ui133-balance__amount {
  margin: 0;
  color: #f47e1f;
  text-align: right;
  white-space: nowrap;
  line-height: 1;
}

.ui133-balance__yen {
  font-family: system-ui, sans-serif;
  font-size: 30px;
  font-weight: 500;
}

.ui133-balance__int {
  font-family: system-ui, sans-serif;
  font-size: 50px;
  font-weight: 500;
}

.ui133-balance__dec {
  font-family: system-ui, sans-serif;
  font-size: 30px;
  font-weight: 500;
}

.ui133-balance__stats {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.ui133-balance__stat {
  display: flex;
  align-items: center;
  gap: 3px;
}

.ui133-balance__stat-val {
  font-family: system-ui, sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #888;
}

.ui133-balance__stat-label {
  font-size: 13px;
  color: #000;
  opacity: 0.5;
  padding-bottom: 4px;
}

.ui133-balance__divider {
  width: 1px;
  height: 10px;
  display: block;
}

/* Virtual card */
.ui133-vcard {
  position: relative;
  width: 100%;
  height: 180px;
  border-radius: 31px;
  overflow: hidden;
}

.ui133-vcard__blur {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
}

.ui133-vcard__blur--red {
  width: 294px;
  height: 281px;
  left: -115px;
  top: -119px;
  background: #ff3039;
}

.ui133-vcard__blur--orange {
  width: 357px;
  height: 353px;
  left: 94px;
  top: -7px;
  background: #fd7f00;
}

.ui133-vcard__wave {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% + 39px);
  transform: translateY(-50%);
  width: 100%;
  height: auto;
  display: block;
  pointer-events: none;
}

.ui133-vcard__head {
  position: absolute;
  left: 14px;
  top: 16px;
  width: 71px;
  height: 71px;
  object-fit: contain;
}

.ui133-vcard__logo {
  position: absolute;
  left: calc(50% + 7.5px);
  top: 37px;
  transform: translateX(-50%);
  width: 147px;
  height: 29px;
  object-fit: contain;
}

.ui133-vcard__chip {
  position: absolute;
  right: 14px;
  top: 71px;
  width: 48px;
  height: 37px;
  object-fit: contain;
}

.ui133-vcard__meta {
  position: absolute;
  left: 23px;
  bottom: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  opacity: 0.8;
}

.ui133-vcard__phone,
.ui133-vcard__uid {
  display: flex;
  align-items: center;
  gap: 3px;
  font-family: system-ui, sans-serif;
  font-size: 14px;
  color: #fff;
}

.ui133-vcard__phone img,
.ui133-vcard__uid img {
  width: 14px;
  height: 14px;
}

.ui133-vcard__uid {
  gap: 5px;
}

.ui133-vcard__meta-div {
  width: 1px;
  height: 8px;
}

/* Quick actions */
.ui133-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.ui133-actions__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 0 13px 0 17px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  color: #000;
}

.ui133-actions__item img {
  width: 30px;
  height: 30px;
}

.ui133-actions__item span {
  font-size: 12px;
  text-align: right;
  padding-bottom: 3px;
  white-space: nowrap;
}

/* APPID rows */
.ui133-appid {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  width: 100%;
}

.ui133-appid__head {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}

.ui133-appid__hint {
  font-size: 10px;
  color: #000;
  opacity: 0.5;
  padding-bottom: 2px;
}

.ui133-appid__label {
  font-size: 13px;
  padding-bottom: 4px;
}

.ui133-appid__value {
  margin: 0;
  width: 100%;
  font-family: system-ui, sans-serif;
  font-size: 16px;
  font-weight: 500;
  text-align: right;
}

.ui133-divider {
  width: 100%;
  height: 1px;
  display: block;
}

/* Contact rows */
.ui133-link-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border-radius: 21px;
}

.ui133-link-row__chev {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.ui133-link-row__text {
  font-size: 16px;
  text-align: right;
  padding-bottom: 5px;
  width: 192px;
}

/* Promo block */
.ui133-promo {
  position: relative;
  width: 100%;
  height: 600px;
  background: #fff;
  border-radius: 41px;
  overflow: hidden;
}

.ui133-promo__art {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(calc(-50% - 9.97px), calc(-50% - 4.69px));
  width: 314px;
  height: 540px;
}

.ui133-promo__book1 {
  position: absolute;
  left: 0;
  top: 30px;
  width: 32px;
  height: auto;
}

.ui133-promo__qr-small {
  position: absolute;
  left: 6px;
  top: 112px;
  width: 25px;
  height: auto;
}

.ui133-promo__head {
  position: absolute;
  left: 5px;
  top: 30px;
  width: 75px;
  height: auto;
}

.ui133-promo__book2 {
  position: absolute;
  left: 65px;
  top: 89px;
  width: 32px;
  height: auto;
}

.ui133-promo__tape {
  position: absolute;
  left: 73px;
  top: 106px;
  width: 14px;
  height: auto;
}

.ui133-promo__logo {
  position: absolute;
  left: 87px;
  top: 46px;
  width: 186px;
  height: auto;
}

.ui133-promo__ver {
  position: absolute;
  left: 87px;
  top: 93px;
  margin: 0;
  font-family: system-ui, sans-serif;
  font-size: 13.027px;
  color: #b7b7b7;
  white-space: nowrap;
}

.ui133-promo__mascot {
  position: absolute;
  left: 117px;
  top: 241px;
  width: 155px;
  height: auto;
}

.ui133-promo__desc {
  position: absolute;
  right: 0;
  top: 137px;
  width: 200px;
  margin: 0;
  font-size: 10.421px;
  line-height: 1.45;
  text-align: right;
}

.ui133-promo__tagline {
  position: absolute;
  left: 0;
  top: 271px;
  font-family: 'DIN Alternate', 'Arial Narrow', sans-serif;
  font-size: 22.58px;
  font-weight: 700;
  line-height: normal;
}

.ui133-promo__tagline p {
  margin: 0;
}

.ui133-promo__qr {
  position: absolute;
  left: 0;
  top: 413px;
  width: 37%;
  height: auto;
  object-fit: cover;
}

/* End marker */
.ui133-end {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  width: 32px;
  margin: 0 auto 40px;
}

.ui133-end img {
  width: 26px;
  height: 30px;
}

.ui133-end span {
  font-size: 12px;
  color: #bdbdbd;
  text-align: right;
  padding-bottom: 2px;
}

/* Fixed CTA */
.ui133-cta {
  position: fixed;
  bottom: 26px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  width: 354px;
  height: 64px;
  padding: 20px;
  border: none;
  border-radius: 43px;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(2px);
  cursor: pointer;
  font-family: inherit;
  color: #fff;
  font-size: 16px;
}

.ui133-cta span {
  padding-bottom: 5px;
}

.ui133-cta__arrow {
  width: 24px;
  height: 24px;
  transform: rotate(180deg);
}

/* Home indicator */
.ui133__home {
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

.ui133__home span {
  display: block;
  width: 139px;
  height: 5px;
  border-radius: 100px;
  background: #000;
}
</style>

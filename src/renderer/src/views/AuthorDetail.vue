<script setup lang="ts">
// 作者详情页 (BilikFM_complete · node 154:1520 / UI - 14) —— 按 Figma 1:1 还原，RTL 右对齐。
// 由作者页(Author.vue)某个作者卡片点击进入；白色头部(顶栏 + 作者画像/简介) + 灰底 5 列作品网格 + 结束标记。
import { makeFig } from '@renderer/utils/figma'
import { RouterLink } from 'vue-router'
import portrait from '@renderer/assets/figma/author/author3.png'

// 复用根 figma 资源（按文件名解析，忽略扩展名）：作品封面 + 头像 + 箭头 + 结束图标
const fig = makeFig(
  import.meta.glob('../assets/figma/*', { eager: true, query: '?url', import: 'default' }) as Record<
    string,
    string
  >
)

const NAME = 'نىكولو ماكىياۋېللى'
const PAGE_TITLE = 'ئاپتور ھەققىدە'
const bio = [
  'نىككولو ماكىياۋېللى فىلورېنسىيە جۇمھۇرىيىتىدە تۇغۇلغان ۋە ئۇ يەردە يۇقىرى دەرىجىلىك دىپلومات بولۇپ ئىشلىگەن. ئۇ ئۆز دەۋرىدىكى سىياسىي داۋالغۇشلارنى ئۆز كۆزى بىلەن كۆرگەن ۋە بۇ تەجرىبىلىرىگە ئاساسەن دۇنياغا داڭلىق «شەھزادە» ناملىق ئەسىرىنى يازغان.',
  'بۇ ئەسەردە ئۇ ئەخلاق بىلەن سىياسەتنى ئايرىۋېتىشنى تەشەببۇس قىلىپ، ھۆكۈمرانلارنىڭ ھاكىمىيەتنى ساقلاپ قېلىش ئۈچۈن قانداق ۋاسىتىلەرنى قوللىنىشى كېرەكلىكىنى ئوچۇق-يورۇق بايان قىلغان. گەرچە ئۇنىڭ قاراشلىرى تارىختا نۇرغۇن تالاش-تارتىش قىلىنغان بولسىمۇ، لېكىن ئۇنىڭ ئىدىيەسى بۈگۈنكى كۈندىمۇ سىياسەت، باشقۇرۇش ۋە ئىستراتېگىيە ساھەسىدە مۇھىم ئورۇن تۇتىدۇ.'
]

const SUBTITLE = 'ئاۋازلىق كىتاب'
const books = [
  { cover: 'img64011', title: 'مالىيە ئەركىنلىك يولى' },
  { cover: 'img64012', title: 'يېڭىچە سېتىش' },
  { cover: 'img64013', title: 'بايلار لوگىكىسى' },
  { cover: 'img64014', title: 'سودا تەپەككۇرى ۋە كارخا..' },
  { cover: 'img64015', title: 'تىللا كۈچۈكۈم' }
]
</script>

<template>
  <div class="detail-page">
    <!-- 白色头部：顶栏 + 作者画像 + 简介 -->
    <header class="header">
      <div class="topbar">
        <div class="topbar__left">
          <div class="vip">
            <img class="vip__avatar" :src="fig('img4257D7Eb76F351596B730446Dfb7B0651')" alt="" />
            <p class="vip__text" dir="rtl">ئالىي ئەزا 26كۈن قالدى</p>
          </div>

          <RouterLink class="home-pill" to="/">
            <img class="home-pill__icon" :src="fig('imgIconOutlinedDirectionsChevronLeft')" alt="" />
            <span class="home-pill__text" dir="rtl">باشبەت</span>
          </RouterLink>
        </div>

        <p class="page-title" dir="rtl">{{ PAGE_TITLE }}</p>
      </div>

      <div class="portrait">
        <img :src="portrait" alt="" />
      </div>

      <div class="author-info">
        <p class="author-name" dir="rtl">{{ NAME }}</p>
        <div class="author-bio" dir="rtl">
          <p v-for="(p, i) in bio" :key="i" class="author-bio__p">{{ p }}</p>
        </div>
      </div>
    </header>

    <!-- 作品网格（5 列一行，点击进入播放页） -->
    <div class="grid">
      <RouterLink
        v-for="(b, i) in books"
        :key="b.title"
        class="book-card"
        :to="'/player/' + (i + 1)"
      >
        <img class="book-card__cover" :src="fig(b.cover)" alt="" />
        <div class="book-card__meta">
          <p class="book-card__title" dir="rtl">{{ b.title }}</p>
          <p class="book-card__sub" dir="rtl">{{ SUBTITLE }}</p>
        </div>
      </RouterLink>
    </div>

    <!-- 结束标记 -->
    <div class="end">
      <span class="end__text" dir="rtl">مەزمونلار تۈگەپ قالدى</span>
      <img class="end__icon" :src="fig('imgGroup10')" alt="" />
    </div>
  </div>
</template>

<style scoped>
.detail-page {
  position: relative;
  width: 1920px;
  min-height: 100vh;
  margin: 0 auto;
  padding-bottom: 90px;
  background: #f4f5f7;
  font-family: 'UKIJ Tor', system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: #000;
}

/* ---------- 白色头部 ---------- */
.header {
  position: relative;
  width: 1920px;
  height: 550px;
  background: #fff;
}

/* 顶栏 */
.topbar {
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: 1840px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.topbar__left {
  display: flex;
  align-items: center;
  gap: 15px;
}
.vip {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 70px;
  padding: 5px 27px 5px 5px;
  background: #fffaf5;
  border-radius: 109px;
}
.vip__avatar {
  width: 60px;
  height: 60px;
  border-radius: 48px;
  object-fit: cover;
  border: 0.5px solid rgba(255, 255, 255, 0.3);
}
.vip__text {
  margin: 0;
  color: #fd7f00;
  font-size: 25px;
  white-space: nowrap;
}
.home-pill {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 70px;
  padding: 10px 27px 10px 15px;
  background: #f5f5f5;
  border-radius: 109px;
  text-decoration: none;
}
.home-pill__icon {
  width: 50px;
  height: 50px;
  display: block;
}
.home-pill__text {
  color: #828282;
  font-size: 25px;
  white-space: nowrap;
}
.page-title {
  margin: 0;
  color: #000;
  font-size: 40px;
  text-align: right;
  white-space: nowrap;
}

/* 作者画像 */
.portrait {
  position: absolute;
  left: 1630px;
  top: 176px;
  width: 250px;
  height: 315px;
  border-radius: 30px;
  overflow: hidden;
}
.portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* 作者姓名 + 简介 */
.author-info {
  position: absolute;
  left: 70px;
  top: 186px;
  width: 1530px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: flex-end;
}
.author-name {
  margin: 0;
  font-size: 55px;
  color: #000;
  text-align: right;
  white-space: nowrap;
}
.author-bio {
  width: 100%;
  max-height: 183px;
  overflow: hidden;
  font-size: 25px;
  color: #202020;
  text-align: justify;
}
.author-bio__p {
  margin: 0;
  text-indent: 30px;
  line-height: 1.75;
}

/* ---------- 作品网格 ---------- */
.grid {
  width: 1840px;
  margin: 40px auto 0;
  display: flex;
  gap: 25px;
}
.book-card {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 25px;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}
.book-card__cover {
  width: 100%;
  height: 404px;
  object-fit: cover;
  border-radius: 30px;
  display: block;
}
.book-card__meta {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: flex-end;
  width: 100%;
}
.book-card__title {
  margin: 0;
  width: 100%;
  font-size: 30px;
  color: #000;
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.book-card__sub {
  margin: 0;
  width: 100%;
  font-size: 23px;
  color: #bdbdbd;
  text-align: right;
}

/* ---------- 结束标记 ---------- */
.end {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 90px;
}
.end__text {
  font-size: 30px;
  color: #bdbdbd;
}
.end__icon {
  width: 51px;
  height: 51px;
}
</style>

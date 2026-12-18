<script setup lang="ts">
// 作者页 (BilikFM_complete · node 154:1348 / UI - 13) —— 按 Figma 1:1 还原，RTL 右对齐。
// 单独成页：白底，顶栏(会员 + باشبەت 返回首页 + 搜索框) + 5×2 卡片网格(封面/占位 + 两行标题) + 结束标记。
import { makeFig } from '@renderer/utils/figma'
import { RouterLink } from 'vue-router'
import phIcon from '@renderer/assets/figma/category/ph_icon.svg'
import phLogo from '@renderer/assets/figma/category/ph_logo.svg'

// 根 figma 目录：复用已有头像/箭头/搜索/结束图标（按文件名解析，忽略扩展名）
const figRoot = makeFig(
  import.meta.glob('../assets/figma/*', { eager: true, query: '?url', import: 'default' }) as Record<
    string,
    string
  >
)
// 作者页专用封面（与首页 img64011~64014 同名但内容不同，单独放 author/ 子目录避免冲突）
const figAuthor = makeFig(
  import.meta.glob('../assets/figma/author/*', {
    eager: true,
    query: '?url',
    import: 'default'
  }) as Record<string, string>
)

const SUBTITLE = 'تۈرلىرى'

// 两行卡片：第一行 1 张占位 + 4 张真实作者封面；第二行 5 张占位
// 真实作者卡带 id，点击进入作者详情页 /author/:id（详情页目前只有一套设计稿，统一展示该内容）
type Card = { ph: boolean; cover?: string; title: string; id?: number }
const rows: Card[][] = [
  [
    { ph: true, title: 'دوستلىشىش' },
    { ph: false, cover: 'author1', title: 'ئاپتور پالانى', id: 1 },
    { ph: false, cover: 'author2', title: 'ئاپتور پالانى', id: 2 },
    { ph: false, cover: 'author3', title: 'ئاپتور پالانى', id: 3 },
    { ph: false, cover: 'author4', title: 'ئاپتور پالانى', id: 4 }
  ],
  Array.from({ length: 5 }, () => ({ ph: true, title: 'ئاپتور پالانى' }))
]
</script>

<template>
  <div class="author-page">
    <!-- 顶栏：会员 + باشبەت(返回首页) + 搜索框 -->
    <header class="topbar">
      <div class="topbar__left">
        <div class="vip">
          <img class="vip__avatar" :src="figRoot('img4257D7Eb76F351596B730446Dfb7B0651')" alt="" />
          <p class="vip__text" dir="rtl">ئالىي ئەزا 26كۈن قالدى</p>
        </div>

        <RouterLink class="home-pill" to="/">
          <img class="home-pill__icon" :src="figRoot('imgIconOutlinedDirectionsChevronLeft')" alt="" />
          <span class="home-pill__text" dir="rtl">باشبەت</span>
        </RouterLink>
      </div>

      <RouterLink class="search" to="/search">
        <span class="search__text" dir="rtl">ئاپتورلارنى ئىزدەڭ...</span>
        <img class="search__icon" :src="figRoot('imgGroup1000003464')" alt="" />
      </RouterLink>
    </header>

    <!-- 卡片网格 -->
    <div class="grid">
      <div v-for="(row, ri) in rows" :key="ri" class="row">
        <template v-for="(c, ci) in row" :key="ri + '-' + ci">
          <!-- 真实作者卡：点击进入详情页 -->
          <RouterLink v-if="!c.ph" class="card card--link" :to="'/author/' + c.id">
            <img class="card__cover" :src="figAuthor(c.cover as string)" alt="" />
            <div class="card__meta">
              <p class="card__title" dir="rtl">{{ c.title }}</p>
              <p class="card__sub" dir="rtl">{{ SUBTITLE }}</p>
            </div>
          </RouterLink>

          <!-- 占位卡：无真实作者，不可点击 -->
          <article v-else class="card">
            <div class="card__ph">
              <img class="card__ph-icon" :src="phIcon" alt="" />
              <img class="card__ph-logo" :src="phLogo" alt="" />
            </div>
            <div class="card__meta">
              <p class="card__title" dir="rtl">{{ c.title }}</p>
              <p class="card__sub" dir="rtl">{{ SUBTITLE }}</p>
            </div>
          </article>
        </template>
      </div>
    </div>

    <!-- 结束标记 -->
    <div class="end">
      <span class="end__text" dir="rtl">مەزمونلار تۈگەپ قالدى</span>
      <img class="end__icon" :src="figRoot('imgGroup10')" alt="" />
    </div>
  </div>
</template>

<style scoped>
.author-page {
  position: relative;
  width: 1920px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 40px 40px 90px;
  background: #fff;
  font-family: 'UKIJ Tor', system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: #000;
}

/* ---------- 顶栏 ---------- */
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 70px;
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
.search {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  width: 661px;
  height: 70px;
  padding: 0 15px 0 25px;
  background: #f5f5f5;
  border-radius: 72px;
  text-decoration: none;
}
.search__text {
  color: #a0a5ae;
  font-size: 25px;
  white-space: nowrap;
}
.search__icon {
  width: 50px;
  height: 50px;
  display: block;
}

/* ---------- 卡片网格 ---------- */
.grid {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
  margin-top: 40px;
}
.row {
  display: flex;
  gap: 25px;
  width: 100%;
}
.card {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 25px;
}
.card--link {
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}
.card__cover {
  width: 100%;
  height: 440px;
  object-fit: cover;
  border-radius: 30px;
  display: block;
}
.card__ph {
  width: 100%;
  height: 440px;
  background: #f5f5f5;
  border-radius: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}
.card__ph-icon {
  width: 141px;
  height: 141px;
  display: block;
}
.card__ph-logo {
  width: 184px;
  height: 36.617px;
  display: block;
}
.card__meta {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: flex-end;
  width: 100%;
}
.card__title {
  margin: 0;
  width: 100%;
  font-size: 30px;
  color: #000;
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.card__sub {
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

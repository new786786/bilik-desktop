<script setup lang="ts">
// 发现内容主体（BilikFM_complete · 首页 node 154:9 与 搜索页 node 154:523 共用）。
// 两个页面的内容区完全一致，抽成共享组件，避免重复维护；按 Figma 1:1 还原，RTL 右对齐。
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const figmaAssets = import.meta.glob('../assets/figma/*', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>

function fig(name: string): string {
  const entry = Object.entries(figmaAssets).find(([key]) => key.endsWith(`/${name}`))
  return entry ? entry[1] : ''
}

const SUBTITLE = 'ئاۋازلىق كىتاب'

const newBooks = [
  { cover: 'img64011.jpg', title: 'مالىيە ئەركىنلىك يولى' },
  { cover: 'img64012.jpg', title: 'يېڭىچە سېتىش' },
  { cover: 'img64013.jpg', title: 'بايلار لوگىكىسى' },
  { cover: 'img64014.jpg', title: 'سودا تەپەككۇرى ۋە كارخا..' },
  { cover: 'img64015.jpg', title: 'تىللا كۈچۈكۈم' }
]

type CategoryItem = {
  id: number
  name: string
  image: string
  bg: string
  icon: string
}

type CategoryApiItem = {
  id: number
  name: string
  image?: string
}

const CATEGORY_COLORS = ['#fae98f', '#ffaccf', '#fae98f', '#ffc19f', '#ffeca6', '#eaf563', '#ffc19f', '#98fcff']

const fallbackCategories: CategoryItem[] = [
  { id: 1, bg: '#fae98f', name: 'چۆچەك', image: '', icon: 'imgGroup.svg' },
  { id: 2, bg: '#ffaccf', name: 'ئىقتىساد', image: '', icon: 'imgGroup100.svg' },
  { id: 3, bg: '#fae98f', name: 'پەرزەنت', image: '', icon: 'imgGroup1.svg' },
  { id: 4, bg: '#ffc19f', name: 'نۇتۇق', image: '', icon: 'imgGroup2.svg' },
  { id: 5, bg: '#ffeca6', name: 'پەلسەپە', image: '', icon: 'imgVector.svg' },
  { id: -1, bg: '#ffffff', name: 'ھەقسىز مەزمۇنلار', image: '', icon: 'imgGroup1000003467.svg' },
  { id: 6, bg: '#eaf563', name: 'ئەدەبىىيات', image: '', icon: 'imgGroup5.svg' },
  { id: 7, bg: '#ffc19f', name: 'رومان', image: '', icon: 'imgFrame1321318089.svg' },
  { id: 8, bg: '#98fcff', name: 'ئىدراك', image: '', icon: 'imgGroup6.svg' },
  { id: 9, bg: '#ffeca6', name: 'ھېكايە', image: '', icon: 'imgGroup7.svg' },
  { id: 10, bg: '#eaf563', name: 'ساغلاملىق', image: '', icon: 'imgGroup8.svg' },
  { id: -2, bg: '#ffffff', name: 'بارلىق تۈرلەر', image: '', icon: 'imgGroup9.svg' }
]

const categories = ref<CategoryItem[]>(fallbackCategories)

function normalizeCategory(item: CategoryApiItem, index: number): CategoryItem {
  const virtualIcon = item.id === -1
    ? 'imgGroup1000003467.svg'
    : item.id === -2
      ? 'imgGroup9.svg'
      : ''
  return {
    id: Number(item.id),
    name: String(item.name || ''),
    image: String(item.image || ''),
    bg: item.id < 0 ? '#ffffff' : CATEGORY_COLORS[index % CATEGORY_COLORS.length],
    icon: virtualIcon
  }
}

function categoryImage(category: CategoryItem): string {
  return category.image || fig(category.icon)
}

onMounted(async () => {
  const apiBase = String(import.meta.env.VITE_API_BASE_URL || 'https://mini.bilik.cc').replace(/\/$/, '')
  try {
    const response = await fetch(`${apiBase}/api/v1/app/categories`)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const payload = await response.json()
    const rows = Array.isArray(payload?.categories)
      ? payload.categories
      : Array.isArray(payload?.data?.categories)
        ? payload.data.categories
        : []
    const normalized = rows
      .map((item: CategoryApiItem, index: number) => normalizeCategory(item, index))
      .filter((item: CategoryItem) => item.name !== '')
    if (normalized.length > 0) categories.value = normalized
  } catch (error) {
    console.warn('分类数据加载失败，使用内置分类：', error)
  }
})

const recommended = [
  { cover: 'img64013.jpg', color: '#b05962' },
  { cover: 'img64091.jpg', color: '#a85e45' },
  { cover: 'img64092.jpg', color: '#016f8a' },
  { cover: 'img64012.jpg', color: '#784683' },
  { cover: 'img64093.jpg', color: '#ca4838' }
]
function recGradient(color: string): string {
  return `linear-gradient(180deg, ${color}00 0%, ${color} 80%)`
}

const contributors = [
  { name: 'شۇڭقار', avatar: 'img4257D7Eb76F351596B730446Dfb7B652.png' },
  { name: 'بىلىك تەرجىمانى', avatar: 'img4257D7Eb76F351596B730446Dfb7B653.png' },
  { name: 'قىيان تەرجىمانى', avatar: 'img4257D7Eb76F351596B730446Dfb7B654.png' },
  { name: 'بىلىك ئەپچىسى', avatar: 'img4257D7Eb76F351596B730446Dfb7B655.png' }
]

const famous = [
  { sub: 'ئېلون ماسىك - تېسلا', name1: 'Elon', name2: 'Musk _ Tesla', photo: 'imgImage15.png' },
  { sub: 'ناۋال دەستۇرى', name1: 'Naval', name2: 'Ravikant', photo: 'imgImage16.png' },
  { sub: 'سىتىۋ جوبېس - ئالما', name1: 'Steve', name2: 'Jobs _ Apple', photo: 'imgImage17.png' },
  { sub: 'ئېلون ماسىك - تېسلا', name1: 'Elon', name2: 'Musk _ Tesla', photo: 'imgImage15.png' },
  { sub: 'سىتىۋ جوبېس - ئالما', name1: 'Steve', name2: 'Jobs _ Apple', photo: 'imgImage17.png' },
  { sub: 'ئېلون ماسىك - تېسلا', name1: 'Elon', name2: 'Musk _ Tesla', photo: 'imgImage15.png' }
]
const famousRows = [famous.slice(0, 2), famous.slice(2, 4), famous.slice(4, 6)]

const weekly = [
  { cover: 'img64016.png', rank: 5, title: 'دوستلىشىش' },
  { cover: 'img64017.png', rank: 4, title: 'تاماكا ھەققىدە' },
  { cover: 'img64018.png', rank: 3, title: 'خانىملار' },
  { cover: 'img64019.png', rank: 2, title: 'مەزكۇر كىتاب' },
  { cover: 'img64020.png', rank: 1, title: 'ئىنسانلار' }
]
</script>

<template>
  <main class="main">
    <!-- يېڭى ۋە ئالقىشلىق (新上线 / 热门) -->
    <section class="section">
      <div class="sec-head">
        <div class="sec-all">
          <img class="sec-all__icon" :src="fig('imgIconOutlinedDirectionsChevronLeft.svg')" alt="" />
          <span class="sec-all__text" dir="rtl">ھەممىسى</span>
        </div>
        <h2 class="sec-title">يېڭى ۋە ئالقىشلىق</h2>
      </div>
      <div class="book-row">
        <article v-for="b in newBooks" :key="b.title" class="book-card">
          <img class="book-card__cover" :src="fig(b.cover)" alt="" />
          <div class="book-card__meta">
            <p class="book-card__title" dir="rtl">{{ b.title }}</p>
            <p class="book-card__sub" dir="rtl">{{ SUBTITLE }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- 分类胶囊 -->
    <section class="cat-rows" aria-label="categories">
      <RouterLink
        v-for="c in categories"
        :key="c.id"
        class="cat-chip"
        :style="{ background: c.bg }"
        :to="{ path: '/category', query: { id: String(c.id) } }"
      >
        <div class="cat-chip__icon"><img :src="categoryImage(c)" alt="" /></div>
        <div class="cat-chip__label-block">
          <p class="cat-chip__label" dir="rtl">{{ c.name }}</p>
        </div>
      </RouterLink>
    </section>

    <!-- تەۋسىيەلىك تاللانمىلار (推荐精选) -->
    <section class="section">
      <div class="sec-head">
        <div class="sec-all">
          <img class="sec-all__icon" :src="fig('imgIconOutlinedDirectionsChevronLeft.svg')" alt="" />
          <span class="sec-all__text" dir="rtl">ھەممىسى</span>
        </div>
        <h2 class="sec-title sec-title--40">تەۋسىيەلىك تاللانمىلار</h2>
      </div>
      <div class="rec-row">
        <article v-for="(r, i) in recommended" :key="i" class="rec-card">
          <img class="rec-card__img" :src="fig(r.cover)" alt="" />
          <div class="rec-card__footer" :style="{ backgroundImage: recGradient(r.color) }">
            <p class="rec-card__title" dir="rtl">ئۈنۈمدارلىقنىڭ<br />مەخپىيىتى</p>
            <div class="rec-card__btns">
              <span class="rec-btn rec-btn--icon">
                <img :src="fig('imgFrame24.svg')" alt="" />
              </span>
              <span class="rec-btn rec-btn--listen">
                <img :src="fig('imgFrame23.svg')" alt="" />
                <span class="rec-btn__text" dir="rtl">ئاڭلايمەن</span>
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- مەشھۇرلار + تۆھپىكارلار (名人 + 贡献者) -->
    <section class="people">
      <aside class="contrib">
        <div class="contrib__head">
          <h3 class="contrib__title">تۆھپىكارلار</h3>
          <p class="contrib__desc" dir="rtl">
            سۇپىمىزغا ئەڭ كۆپ ئەسەر تەرجىمە قىلىپ يوللىغانلار ۋە ئەڭ كۆپ كۈچ چىقارغانلارنى كۆرۈڭ.
          </p>
        </div>
        <div class="contrib__list">
          <div v-for="c in contributors" :key="c.name" class="contrib__item">
            <img class="contrib__arrow" :src="fig('imgLineDuotoneArrowsAltArrowRight.svg')" alt="" />
            <div class="contrib__right">
              <p class="contrib__name" dir="rtl">{{ c.name }}</p>
              <img class="contrib__avatar" :src="fig(c.avatar)" alt="" />
            </div>
          </div>
        </div>
      </aside>

      <div class="famous">
        <div class="sec-head">
          <RouterLink class="sec-all" to="/author">
            <img class="sec-all__icon" :src="fig('imgIconOutlinedDirectionsChevronLeft.svg')" alt="" />
            <span class="sec-all__text" dir="rtl">ھەممىسى</span>
          </RouterLink>
          <h2 class="sec-title sec-title--40">مەشھۇرلار</h2>
        </div>
        <div class="famous__grid">
          <div v-for="(row, ri) in famousRows" :key="ri" class="famous__row">
            <article v-for="(p, pi) in row" :key="pi" class="person">
              <div class="person__text">
                <p class="person__sub" dir="rtl">{{ p.sub }}</p>
                <p class="person__name">{{ p.name1 }}<br />{{ p.name2 }}</p>
              </div>
              <div class="person__photo">
                <img :src="fig(p.photo)" alt="" />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- ھەپتىلىك ئاۋاتلار (周榜) -->
    <section class="section">
      <div class="sec-head">
        <div class="sec-all">
          <img class="sec-all__icon" :src="fig('imgIconOutlinedDirectionsChevronLeft.svg')" alt="" />
          <span class="sec-all__text" dir="rtl">ھەممىسى</span>
        </div>
        <h2 class="sec-title">ھەپتىلىك ئاۋاتلار</h2>
      </div>
      <div class="week-row">
        <article v-for="w in weekly" :key="w.rank" class="week-card">
          <img class="week-card__cover" :src="fig(w.cover)" alt="" />
          <p class="week-card__rank">{{ w.rank }}</p>
          <div class="book-card__meta">
            <p class="book-card__title" dir="rtl">{{ w.title }}</p>
            <p class="book-card__sub" dir="rtl">{{ SUBTITLE }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- رومانلار (小说) -->
    <section class="section">
      <div class="sec-head">
        <div class="sec-all">
          <img class="sec-all__icon" :src="fig('imgIconOutlinedDirectionsChevronLeft.svg')" alt="" />
          <span class="sec-all__text" dir="rtl">ھەممىسى</span>
        </div>
        <h2 class="sec-title">رومانلار</h2>
      </div>
      <div class="book-row">
        <article v-for="b in newBooks" :key="b.title" class="book-card">
          <img class="book-card__cover" :src="fig(b.cover)" alt="" />
          <div class="book-card__meta">
            <p class="book-card__title" dir="rtl">{{ b.title }}</p>
            <p class="book-card__sub" dir="rtl">{{ SUBTITLE }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- 结束标记 -->
    <div class="end">
      <span class="end__text" dir="rtl">مەزمونلار تۈگەپ قالدى</span>
      <img class="end__icon" :src="fig('imgGroup10.svg')" alt="" />
    </div>
  </main>
</template>

<style scoped>
/* ---------- 主体 ---------- */
.main {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
  margin-top: 40px;
  padding-bottom: 90px;
}
.section {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
}

/* 区块标题 */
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
  text-decoration: none;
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
  font-size: 50px;
  font-weight: 400;
  color: #000;
  white-space: nowrap;
  line-height: normal;
}
.sec-title--40 {
  font-size: 40px;
}

/* 书籍卡片（新上线 / 小说） */
.book-row {
  display: flex;
  gap: 25px;
  width: 100%;
}
.book-card {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 25px;
}
.book-card__cover {
  width: 100%;
  aspect-ratio: 800 / 928;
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

/* 分类胶囊 */
.cat-rows {
  display: grid;
  grid-template-rows: repeat(2, 160px);
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 125px) / 6);
  gap: 25px;
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-inline: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  touch-action: pan-x;
}
.cat-rows::-webkit-scrollbar {
  display: none;
}
.cat-chip {
  min-width: 0;
  scroll-snap-align: start;
  height: 160px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 15px 20px 20px 15px;
  border-radius: 50px;
  overflow: hidden;
  text-decoration: none;
  cursor: pointer;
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
  white-space: normal;
  line-height: 1.15;
}

/* 推荐精选 */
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

/* 名人 + 贡献者 */
.people {
  display: flex;
  gap: 25px;
  width: 100%;
  align-items: stretch;
}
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

.famous {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.famous__grid {
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  gap: 25px;
}
.famous__row {
  flex: 1 1 0;
  display: flex;
  gap: 25px;
}
.person {
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  background: #fff;
  border-radius: 40px;
}
.person__text {
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
}
.person__sub {
  margin: 0;
  width: 100%;
  font-size: 25px;
  color: rgba(0, 0, 0, 0.4);
  text-align: right;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.person__name {
  margin: 0;
  font-family: 'DIN Alternate', 'DIN Condensed', 'Arial Narrow', system-ui, sans-serif;
  font-weight: 700;
  font-size: 35px;
  line-height: 37px;
  color: #000;
}
.person__photo {
  flex-shrink: 0;
  height: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 32px;
  overflow: hidden;
  background: #fff;
}
.person__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

/* 周榜 */
.week-row {
  display: flex;
  gap: 25px;
  width: 100%;
}
.week-card {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-end;
}
.week-card__cover {
  width: 100%;
  aspect-ratio: 800 / 928;
  object-fit: cover;
  border-radius: 30px;
  display: block;
}
.week-card__rank {
  margin: 0;
  width: 100%;
  font-family: 'SF Pro Display', system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-weight: 600;
  font-size: 60px;
  color: #000;
  text-align: center;
  letter-spacing: 2px;
}

/* 结束标记 */
.end {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 20px;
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

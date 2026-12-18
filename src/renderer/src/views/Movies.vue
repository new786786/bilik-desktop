<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import TopBar from '@renderer/components/TopBar.vue'
import { tvRequest } from '@renderer/services/tvApi'

type TvCard = {
  id: number
  kind: string
  title: string
  cover: string
  backdrop?: string
  subtitle?: string
  mediaKind?: string
}
type HomeSection = { key: string; title: string; type: string; items: TvCard[] }
type Category = { id: number; name: string; image: string }
type CinemaHome = { featured: TvCard | null; categories: Category[]; sections: HomeSection[] }

const home = ref<CinemaHome>({ featured: null, categories: [], sections: [] })
const loading = ref(true)
const error = ref('')

async function loadHome(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    home.value = await tvRequest<CinemaHome>('/home?channel=movies')
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : 'كىنو مەزمۇنى يۈكلەنمىدى'
  } finally {
    loading.value = false
  }
}

onMounted(() => void loadHome())
</script>

<template>
  <main class="cinema" dir="rtl">
    <section class="cinema-hero">
      <img v-if="home.featured?.backdrop || home.featured?.cover" class="cinema-backdrop" :src="home.featured.backdrop || home.featured.cover" alt="" />
      <div class="cinema-shade"></div>
      <TopBar class="cinema-nav" active="movies" theme="dark" />
      <div v-if="home.featured" class="cinema-info">
        <div class="cinema-posters">
          <RouterLink v-for="(item, index) in home.sections.flatMap(section => section.items).slice(0, 5)" :key="item.id + ':' + index" :to="'/book/' + item.id">
            <img :src="item.cover" :alt="item.title" />
          </RouterLink>
        </div>
        <div class="cinema-feature">
          <h1>{{ home.featured.title }}</h1>
          <p>{{ home.featured.subtitle }}</p>
          <RouterLink :to="'/book/' + home.featured.id">▶　كۆرىمەن</RouterLink>
        </div>
      </div>
      <div v-else-if="!loading && error" class="cinema-error">
        <p>{{ error }}</p><button type="button" @click="void loadHome()">قايتا سىناش</button>
      </div>
    </section>

    <section class="cinema-content">
      <nav v-if="home.categories.length" class="cinema-categories">
        <RouterLink v-for="category in home.categories" :key="category.id" :to="{ path: '/category', query: { channel: 'movies', categoryId: category.id } }">{{ category.name }}</RouterLink>
      </nav>
      <p v-if="loading && !home.sections.length" class="cinema-status">يۈكلىنىۋاتىدۇ…</p>
      <section v-for="section in home.sections.filter(item => item.items?.length)" :key="section.key" class="cinema-section">
        <header class="cinema-heading">
          <RouterLink :to="{ path: '/category', query: { channel: 'movies', section: section.key } }">ھەممىسى　←</RouterLink>
          <h2>{{ section.title }}</h2>
        </header>
        <div class="cinema-row">
          <RouterLink v-for="item in section.items.slice(0, 5)" :key="item.kind + ':' + item.id" class="cinema-card" :to="item.kind === 'course' ? '/book/' + item.id : '/author/' + item.id">
            <img :src="item.cover" :alt="item.title" loading="lazy" />
            <strong>{{ item.title }}</strong>
            <span>{{ item.subtitle }}</span>
          </RouterLink>
        </div>
      </section>
      <p v-if="!loading && !home.sections.some(section => section.items?.length) && !error" class="cinema-status">ھازىرچە مەزمۇن يوق</p>
    </section>
  </main>
</template>

<style scoped>
.cinema { width: 1920px; min-height: 100vh; color: #fff; background: #101014; font-family: 'UKIJ Tor', sans-serif; }
.cinema-hero { position: relative; height: 770px; overflow: hidden; background: linear-gradient(135deg,#343440,#111117); }
.cinema-backdrop { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 32%; }
.cinema-shade { position: absolute; inset: 0; background: linear-gradient(180deg,#1118 0%,transparent 34%,#101014 100%),linear-gradient(90deg,#101014cc,transparent 75%); }
.cinema-nav { position: relative; z-index: 2; padding: 26px 44px; }
.cinema-info { position: absolute; inset: auto 55px 58px; display: flex; align-items: end; gap: 50px; }
.cinema-posters { display: flex; gap: 22px; align-items: end; }
.cinema-posters img { display: block; width: 156px; height: 208px; border-radius: 13px; object-fit: cover; box-shadow: 0 10px 30px #0008; }
.cinema-feature { max-width: 720px; margin-inline-start: auto; text-align: right; }
.cinema-feature h1 { font-size: 58px; margin: 0 0 16px; }
.cinema-feature p { font-size: 24px; color: #eee; }
.cinema-feature>a { display: inline-block; border-radius: 28px; background: #ff7a00; color: #fff; padding: 15px 30px; font-size: 23px; text-decoration: none; }
.cinema-content { padding: 28px 50px 70px; }
.cinema-categories { display: flex; flex-wrap: wrap; gap: 16px; margin-bottom: 38px; }
.cinema-categories a { padding: 12px 25px; border-radius: 30px; color: #fff; text-decoration: none; background: #24242c; font-size: 22px; }
.cinema-section { margin-top: 42px; }
.cinema-heading { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.cinema-heading h2 { margin: 0; font-size: 34px; }
.cinema-heading>a { color: #ff8d27; text-decoration: none; font-size: 20px; }
.cinema-row { display: grid; grid-template-columns: repeat(5,minmax(0,1fr)); gap: 26px; }
.cinema-card { min-width: 0; color: #fff; text-decoration: none; display: flex; flex-direction: column; gap: 9px; }
.cinema-card img { width: 100%; aspect-ratio: 800/928; object-fit: cover; border-radius: 18px; background: #292933; }
.cinema-card strong { font-size: 23px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cinema-card span,.cinema-status { color: #b8b7c1; font-size: 19px; }
.cinema-error { position: absolute; inset: 40% 0 auto; text-align: center; z-index: 3; }
.cinema-error button { padding: 12px 25px; background: #ff7a00; color: white; border: 0; border-radius: 24px; cursor: pointer; }
@media (max-width: 800px) {
  .cinema { width: 100%; }
  .cinema-info { inset-inline: 5%; flex-direction: column-reverse; align-items: stretch; }
  .cinema-posters { overflow-x: auto; }
  .cinema-row { grid-template-columns: repeat(2,minmax(0,1fr)); }
}
</style>

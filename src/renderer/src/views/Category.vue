<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import TopBar from '@renderer/components/TopBar.vue'
import { tvRequest } from '@renderer/services/tvApi'

type Item = { id: number; kind: string; title: string; cover: string; subtitle: string }
type Category = { id: number; name: string; image: string }
const route = useRoute()
const channel = computed(() => {
  const value = String(route.query.channel || 'books')
  return value === 'courses' || value === 'movies' ? value : 'books'
})
const categories = ref<Category[]>([])
const items = ref<Item[]>([])
const page = ref(0)
const total = ref(0)
const hasMore = ref(true)
const loading = ref(false)
const error = ref('')
let generation = 0

const heading = computed(() => String(route.query.section || ''))
const categoryId = computed(() => Number(route.query.categoryId ?? route.query.id ?? 0))
const keyword = computed(() => String(route.query.keyword || ''))

async function loadCategories(): Promise<void> {
  try {
    const response = await tvRequest<{ items: Category[] }>('/categories?channel=' + channel.value)
    categories.value = response.items ?? []
  } catch {
    categories.value = []
  }
}

async function loadItems(reset = false): Promise<void> {
  if ((loading.value && !reset) || (!hasMore.value && !reset)) return
  if (reset) {
    generation++
    page.value = 0
    total.value = 0
    hasMore.value = true
    items.value = []
  }
  const ticket = generation
  const nextPage = page.value + 1
  loading.value = true
  error.value = ''
  const params = new URLSearchParams({
    channel: channel.value,
    page: String(nextPage),
    limit: '20'
  })
  if (categoryId.value) params.set('categoryId', String(categoryId.value))
  if (heading.value) params.set('section', heading.value.startsWith('author_') || heading.value.startsWith('lecturer_') || heading.value.startsWith('actor_') ? '' : heading.value)
  if (keyword.value) params.set('keyword', keyword.value)
  try {
    const result = await tvRequest<{ items: Item[]; total: number; hasMore: boolean }>('/courses?' + params)
    if (ticket !== generation) return
    items.value = items.value.concat(result.items ?? [])
    page.value = nextPage
    total.value = Number(result.total || 0)
    hasMore.value = result.hasMore === true
  } catch (reason) {
    if (ticket === generation) error.value = reason instanceof Error ? reason.message : 'مەزمۇن يۈكلەنمىدى'
  } finally {
    if (ticket === generation) loading.value = false
  }
}

function onScroll(): void {
  const viewport = document.querySelector<HTMLElement>('.app-viewport')
  if (viewport && viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 700) {
    void loadItems()
  }
}

watch([channel, categoryId, heading, keyword], () => {
  void loadCategories()
  void loadItems(true)
})
onMounted(() => {
  void loadCategories()
  void loadItems(true)
  document.querySelector('.app-viewport')?.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => document.querySelector('.app-viewport')?.removeEventListener('scroll', onScroll))
</script>

<template>
  <main class="browse" dir="rtl">
    <TopBar :active="channel === 'movies' ? 'movies' : channel === 'courses' ? 'lessons' : 'books'" :theme="channel === 'movies' ? 'dark' : 'light'" />
    <header class="browse-head">
      <RouterLink to="/">←　باشبەتكە قايتىش</RouterLink>
      <h1>{{ heading || categories.find(item => item.id === categoryId)?.name || (keyword ? 'ئىزدەش نەتىجىسى' : 'بارلىق مەزمۇنلار') }}</h1>
      <span>{{ total }}　مەزمۇن</span>
    </header>
    <nav class="browse-categories">
      <RouterLink :to="{ path: '/category', query: { channel } }">بارلىق تۈرلەر</RouterLink>
      <RouterLink v-for="item in categories" :key="item.id" :to="{ path: '/category', query: { channel, categoryId: item.id } }">{{ item.name }}</RouterLink>
      <RouterLink :to="{ path: '/category', query: { channel, categoryId: -1 } }">ھەقسىز</RouterLink>
    </nav>
    <section class="browse-grid">
      <RouterLink v-for="item in items" :key="item.id" class="browse-card" :to="item.kind === 'course' ? '/book/' + item.id : item.kind === 'author' ? '/author/' + item.id : '/category?channel=' + channel + '&section=' + item.kind + '_' + item.id">
        <img :src="item.cover" :alt="item.title" loading="lazy" />
        <strong>{{ item.title }}</strong><span>{{ item.subtitle }}</span>
      </RouterLink>
    </section>
    <p v-if="error" class="browse-state">{{ error }} <button type="button" @click="void loadItems()">قايتا سىناش</button></p>
    <p v-else-if="loading" class="browse-state">يۈكلىنىۋاتىدۇ…</p>
    <p v-else-if="items.length === 0" class="browse-state">مەزمۇن تېپىلمىدى</p>
    <p v-else-if="!hasMore" class="browse-state">ھەممىسى كۆرسىتىلدى</p>
  </main>
</template>

<style scoped>
.browse{width:1920px;min-height:100vh;padding:32px 48px 80px;background:#f6f7f9;color:#19191d;font-family:'UKIJ Tor',sans-serif}.browse-head{display:flex;align-items:center;gap:26px;margin:35px 0}.browse-head h1{flex:1;font-size:40px}.browse-head a,.browse-head span{color:#777;text-decoration:none;font-size:20px}.browse-categories{display:flex;gap:13px;flex-wrap:wrap;margin-bottom:35px}.browse-categories a{padding:12px 24px;border-radius:30px;background:white;text-decoration:none;color:#444;font-size:20px}.browse-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:30px 24px}.browse-card{display:flex;min-width:0;flex-direction:column;gap:8px;color:#17171b;text-decoration:none}.browse-card img{width:100%;aspect-ratio:800/928;object-fit:cover;border-radius:20px;background:#e8e8eb}.browse-card strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:24px}.browse-card span,.browse-state{font-size:20px;color:#7a7a83}.browse-state{padding:30px;text-align:center}.browse-state button{border:0;background:#ff8000;color:white;border-radius:18px;padding:9px 18px;cursor:pointer}
</style>

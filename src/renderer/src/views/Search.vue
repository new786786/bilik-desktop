<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import TopBar from '@renderer/components/TopBar.vue'
import { tvRequest } from '@renderer/services/tvApi'

type Item = { id: number; title: string; cover: string; subtitle: string; channel: string }
const route = useRoute()
const router = useRouter()
const input = ref('')
const items = ref<Item[]>([])
const loading = ref(false)
const error = ref('')
const keyword = computed(() => String(route.query.keyword || ''))

async function search(value = ''): Promise<void> {
  const query = value.trim()
  await router.replace({ path: '/search', query: query ? { keyword: query } : {} })
  if (!query) {
    items.value = []
    return
  }
  loading.value = true
  error.value = ''
  try {
    const channels = ['books', 'courses', 'movies']
    const results = await Promise.all(channels.map(async channel => {
      const params = new URLSearchParams({ channel, keyword: query, limit: '20', page: '1' })
      const response = await tvRequest<{ items: Item[] }>('/courses?' + params)
      return response.items ?? []
    }))
    if (keyword.value === query) items.value = results.flat()
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : 'ئىزدەش مەغلۇپ بولدى'
  } finally {
    loading.value = false
  }
}

function submit(): void {
  void search(input.value)
}

watch(keyword, value => { input.value = value })
onMounted(() => {
  input.value = keyword.value
  if (keyword.value) void search(keyword.value)
})
</script>

<template>
  <main class="search-page" dir="rtl">
    <TopBar active="books" />
    <header class="search-header">
      <h1>BILIK FM</h1>
      <form class="search-form" @submit.prevent="submit">
        <input v-model="input" type="search" placeholder="كىتاب، فىلىم ياكى دەرس ئىزدەڭ" />
        <button type="submit">ئىزدەش</button>
      </form>
    </header>
    <h2 v-if="keyword" class="search-title">«{{ keyword }}»　ئىزدەش نەتىجىسى</h2>
    <p v-if="loading" class="search-state">ئىزدەۋاتىدۇ…</p>
    <p v-else-if="error" class="search-state">{{ error }}</p>
    <section v-else-if="items.length" class="search-grid">
      <RouterLink v-for="item in items" :key="item.channel + ':' + item.id" :to="'/book/' + item.id" class="search-card">
        <img :src="item.cover" :alt="item.title" loading="lazy" /><strong>{{ item.title }}</strong><span>{{ item.subtitle }}</span>
      </RouterLink>
    </section>
    <p v-else-if="keyword" class="search-state">ئىزدەش نەتىجىسى تېپىلمىدى</p>
  </main>
</template>

<style scoped>
.search-page{width:1920px;min-height:100vh;padding:35px 48px 80px;background:#f8f8fa;color:#151519;font-family:'UKIJ Tor',sans-serif}.search-header{min-height:330px;display:grid;place-content:center;gap:30px;text-align:center}.search-header h1{font-family:Arial,sans-serif;font-weight:800;font-size:82px;margin:0;color:#ff7d14}.search-form{display:flex;align-items:center;width:900px;height:74px;background:#fff;border:1px solid #e4e4e7;border-radius:42px;padding:8px 10px 8px 22px;box-shadow:0 8px 35px #0000000a}.search-form input{flex:1;border:0;outline:none;background:transparent;padding:0 18px;font:inherit;font-size:23px}.search-form button{height:56px;padding:0 30px;border:0;border-radius:32px;background:#ff7a00;color:#fff;font:inherit;font-size:21px;cursor:pointer}.search-title{font-size:30px}.search-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:30px 24px}.search-card{display:flex;min-width:0;flex-direction:column;gap:8px;color:#17171b;text-decoration:none}.search-card img{width:100%;aspect-ratio:800/928;object-fit:cover;border-radius:20px;background:#eee}.search-card strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:24px}.search-card span,.search-state{font-size:20px;color:#7a7a83}.search-state{text-align:center;padding:35px}
</style>

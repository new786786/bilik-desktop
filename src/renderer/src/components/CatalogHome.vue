<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { tvRequest } from '@renderer/services/tvApi'

const props = withDefaults(defineProps<{ channel?: 'books' | 'courses' }>(), { channel: 'books' })
type Item = { id: number; kind: string; title: string; cover: string; subtitle?: string }
type Section = { key: string; title: string; type: string; items: Item[] }
type Category = { id: number; name: string; image: string }
const data = ref<{ categories: Category[]; sections: Section[] }>({ categories: [], sections: [] })
const error = ref('')
const channel = computed(() => props.channel)

onMounted(async () => {
  try {
    data.value = await tvRequest('/home?channel=' + channel.value)
  } catch (reason) {
    error.value = reason instanceof Error ? reason.message : 'مەزمۇن يۈكلەنمىدى'
  }
})
</script>

<template>
  <main class="catalog-home" dir="rtl">
    <nav class="catalog-categories">
      <RouterLink v-for="category in data.categories" :key="category.id" :to="{ path: '/category', query: { channel, categoryId: category.id } }">
        <img v-if="category.image" :src="category.image" alt="" loading="lazy" />
        <span>{{ category.name }}</span>
      </RouterLink>
      <RouterLink :to="{ path: '/category', query: { channel, categoryId: -1 } }">ھەقسىز مەزمۇنلار</RouterLink>
    </nav>
    <p v-if="error" class="catalog-message">{{ error }} <button type="button" @click="$router.go(0)">قايتا سىناش</button></p>
    <p v-if="!data.sections.length && !error" class="catalog-message">يۈكلىنىۋاتىدۇ…</p>
    <section v-for="section in data.sections.filter(entry => entry.items?.length)" :key="section.key" class="catalog-section">
      <header class="catalog-heading">
        <RouterLink :to="{ path: '/category', query: { channel, section: section.key } }">ھەممىسى　←</RouterLink>
        <h2>{{ section.title }}</h2>
      </header>
      <div class="catalog-grid">
        <RouterLink v-for="item in section.items.slice(0, 5)" :key="item.kind + ':' + item.id" :to="item.kind === 'course' ? '/book/' + item.id : item.kind === 'author' ? '/author/' + item.id : '/category?channel=' + channel + '&section=' + item.kind + '_' + item.id" class="catalog-card">
          <img :src="item.cover" :alt="item.title" loading="lazy" />
          <strong>{{ item.title }}</strong>
          <span>{{ item.subtitle }}</span>
        </RouterLink>
      </div>
    </section>
    <p v-if="!data.sections.length && !error" class="catalog-message">يۈكلىنىۋاتىدۇ…</p>
    <p v-if="data.sections.length && !data.sections.some(entry => entry.items?.length)" class="catalog-message">ھازىرچە مەزمۇن يوق</p>
  </main>
</template>

<style scoped>
.catalog-home{width:100%;padding:28px 0 80px;color:#15151a;font-family:'UKIJ Tor',sans-serif}.catalog-categories{display:flex;flex-wrap:wrap;gap:16px;margin-bottom:42px}.catalog-categories a{min-height:64px;display:flex;align-items:center;gap:12px;padding:12px 22px;border-radius:36px;background:#fff0d9;color:#28242a;text-decoration:none;font-size:23px}.catalog-categories img{width:36px;height:36px;object-fit:cover;border-radius:50%}.catalog-section{margin:42px 0}.catalog-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}.catalog-heading h2{margin:0;font-size:38px}.catalog-heading>a{color:#ea7600;text-decoration:none;font-size:21px}.catalog-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:27px}.catalog-card{min-width:0;display:flex;flex-direction:column;gap:8px;color:#15151a;text-decoration:none}.catalog-card img{width:100%;aspect-ratio:800/928;object-fit:cover;border-radius:23px;background:#edeef0}.catalog-card strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:25px}.catalog-card span,.catalog-message{color:#7d7d86;font-size:20px}
</style>

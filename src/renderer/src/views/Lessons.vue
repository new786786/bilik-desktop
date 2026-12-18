<script setup lang="ts">
import TopBar from '@renderer/components/TopBar.vue'
import CatalogHome from '@renderer/components/CatalogHome.vue'
</script>

<template>
  <main class="lessons-page" dir="rtl">
    <TopBar active="lessons" />
    <CatalogHome channel="courses" />
  </main>
</template>

<style scoped>
.lessons-page{width:1920px;min-height:100vh;padding:35px 40px 0;background:linear-gradient(180deg,#fff,#f5f7fa 45%);font-family:'UKIJ Tor',system-ui,sans-serif;color:#17171b}
</style>

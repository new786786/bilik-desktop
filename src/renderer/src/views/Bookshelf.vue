<script setup lang="ts">
// 启动首页 (BilikFM_complete · node 154:9) —— 按 Figma 设计稿 1:1 还原，RTL 右对齐。
// 顶栏与内容区均为共享组件，内容主体与搜索页 (node 154:523) 复用同一个 DiscoverContent。
import TopBar from '@renderer/components/TopBar.vue'
import CatalogHome from '@renderer/components/CatalogHome.vue'
</script>

<template>
  <div class="ui01">
    <TopBar active="books" />
    <CatalogHome channel="books" />
  </div>
</template>

<style scoped>
.ui01 {
  position: relative;
  width: 1920px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 40px 40px 0;
  background: linear-gradient(180deg, #ffffff 0%, #f5f7fa 40%);
  font-family: 'UKIJ Tor', system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: #000;
}
</style>

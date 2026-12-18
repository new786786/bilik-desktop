<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { RouterView } from 'vue-router'
import OfflineNotice from '@renderer/components/OfflineNotice.vue'
import { refreshIdentity } from '@renderer/services/tvApi'
import type { DesktopUpdate } from '@renderer/env'

const DESIGN_WIDTH = 1920
const viewport = ref<HTMLElement | null>(null)

function updateScale(): void {
  const el = viewport.value
  if (!el) return
  document.documentElement.style.setProperty('--app-zoom', String(el.clientWidth / DESIGN_WIDTH))
}

let ro: ResizeObserver | null = null

// ---- 网络状态守卫：无网络时全屏提示，点「重试」恢复后正常进入页面 ----
const isOnline = ref(navigator.onLine)
const checking = ref(false)
const update = ref<DesktopUpdate | null>(null)
const updateError = ref('')
const downloading = ref(false)
const downloadProgress = ref(0)
const updateToast = ref('')

async function checkForUpdates(): Promise<void> {
  try {
    const result = await window.api.checkForUpdates()
    if (result?.hasUpdate) update.value = result
  } catch {
    // Version checks are best-effort when the network is unavailable.
  }
}

async function installUpdate(): Promise<void> {
  if (!update.value || downloading.value) return
  downloading.value = true
  updateError.value = ''
  try {
    const result = await window.api.downloadUpdate(
      update.value.downloadUrl,
      update.value.sha256
    )
    if (!result.installed) {
      downloading.value = false
      updateToast.value = '已验证并打开安装包 ' + (result.path ?? '') + '。请在 macOS 安装器中将 Bilik 拖入 Applications。'
    }
  } catch (error) {
    updateError.value = error instanceof Error ? error.message : '更新下载失败'
    downloading.value = false
  }
}

const stopUpdateProgress = window.api.onUpdateProgress?.(value => {
  downloadProgress.value = Math.min(1, Math.max(0, value))
})
let versionTimer: ReturnType<typeof setInterval> | null = null

// 主动连通性探测：navigator.onLine 为基准（拔网线/断 WiFi 立即为 false）；
// 在线时再 race 几个国内外都可能可达的端点确认真实联网，探测被墙/不确定时回退信任系统信号，避免误报离线。
async function checkOnline(): Promise<boolean> {
  if (!navigator.onLine) return false
  const urls = [
    'https://www.baidu.com/favicon.ico',
    'https://www.gstatic.com/generate_204',
    'https://cp.cloudflare.com/generate_204'
  ]
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 5000)
  try {
    await Promise.any(
      urls.map((u) =>
        fetch(`${u}?_=${Date.now()}`, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal })
      )
    )
    return true
  } catch {
    return navigator.onLine
  } finally {
    clearTimeout(timer)
  }
}

function setOnline(): void {
  isOnline.value = true
}
function setOffline(): void {
  isOnline.value = false
}

async function retry(): Promise<void> {
  if (checking.value) return
  checking.value = true
  const ok = await checkOnline()
  isOnline.value = ok
  checking.value = false
}

onMounted(() => {
  updateScale()
  window.addEventListener('resize', updateScale)
  ro = new ResizeObserver(() => updateScale())
  if (viewport.value) ro.observe(viewport.value)

  window.addEventListener('online', setOnline)
  window.addEventListener('offline', setOffline)
  void refreshIdentity()
  void checkForUpdates()
  versionTimer = setInterval(() => void checkForUpdates(), 4 * 60 * 60 * 1000)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScale)
  ro?.disconnect()
  window.removeEventListener('online', setOnline)
  window.removeEventListener('offline', setOffline)
  if (versionTimer) clearInterval(versionTimer)
  stopUpdateProgress?.()
})
</script>

<template>
  <div ref="viewport" class="app-viewport">
    <div class="app-canvas">
      <RouterView />
    </div>
  </div>
  <OfflineNotice v-if="!isOnline" :checking="checking" @retry="retry" />
  <div v-if="update" class="update-backdrop">
    <section class="update-card" role="dialog" aria-modal="true" dir="rtl">
      <h2>BILIK FM · يېڭى نەشر {{ update.versionName }}</h2>
      <p>چۈشۈرۈش كۆلىمى · {{ update.fileSize || '—' }}</p>
      <pre class="update-content">{{ update.updateContent }}</pre>
      <p v-if="updateError" class="update-error">{{ updateError }}</p>
      <template v-if="downloading">
        <progress max="1" :value="downloadProgress" />
        <p>چۈشۈرۈلۈۋاتىدۇ · {{ Math.round(downloadProgress * 100) }}%</p>
      </template>
      <div class="update-actions">
        <button type="button" class="update-primary" :disabled="downloading" @click="void installUpdate()">
          يېڭىلاشنى چۈشۈرۈش
        </button>
        <button v-if="!update.forceUpdate" type="button" :disabled="downloading" @click="update = null">
          كېيىن
        </button>
      </div>
    </section>
  </div>
  <div v-if="updateToast" class="update-toast" @click="updateToast = ''">{{ updateToast }}</div>
</template>

<style>
.update-backdrop,.update-toast { position: fixed; z-index: 2000; zoom: calc(1 / var(--app-zoom, 1)); }
.update-backdrop { inset: 0; display: grid; place-items: center; background: #111a; }
.update-card { width: 600px; padding: 36px; border-radius: 28px; background: white; color: #17171b; box-shadow: 0 24px 100px #0005; }
.update-content { max-height: 280px; overflow: auto; white-space: pre-wrap; font: inherit; }
.update-actions { display: flex; justify-content: center; gap: 14px; margin-top: 24px; }
.update-actions button { padding: 12px 22px; border: 0; border-radius: 24px; cursor: pointer; }
.update-actions .update-primary { background: #ff7a00; color: white; }
.update-error { color: #b42318; }
.update-card progress { width: 100%; }
.update-toast { left: 25%; bottom: 28px; padding: 20px; border-radius: 14px; background: white; box-shadow: 0 8px 32px #0003; cursor: pointer; }
</style>

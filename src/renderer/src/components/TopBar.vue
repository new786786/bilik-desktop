<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import LoginDialog from '@renderer/components/LoginDialog.vue'
import VipDialog from '@renderer/components/VipDialog.vue'
import { currentUser, refreshIdentity, clearSession, tvRequest } from '@renderer/services/tvApi'
import logo from '@renderer/assets/figma/imgLayer1.svg'
import vipAvatar from '@renderer/assets/figma/img4257D7Eb76F351596B730446Dfb7B0651.jpg'
import timeIcon from '@renderer/assets/figma/imgGroup1000003469.svg'
import icon1 from '@renderer/assets/figma/imgGroup1000003464.svg'
import icon2 from '@renderer/assets/figma/imgFrame1321318088.svg'
import icon3 from '@renderer/assets/figma/imgGroup1000003465.svg'

const user = computed(() => currentUser())
const loginOpen = ref(false)
const accountOpen = ref(false)
const route = useRoute()
const router = useRouter()
watch(() => route.query.login, (value) => {
  if (value === '1' && !user.value) loginOpen.value = true
}, { immediate: true })
async function afterLogin(): Promise<void> {
  await refreshIdentity()
  const destination = route.query.redirect
  if (typeof destination === 'string' && destination.startsWith('/') && !destination.startsWith('//')) {
    await router.replace(destination)
  } else if (route.query.login === '1') {
    await router.replace({ path: route.path })
  }
}
async function logout(): Promise<void> {
  await tvRequest('/auth/logout')
  clearSession()
  accountOpen.value = false
}
const vipOpen = ref(false)
const clockText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

withDefaults(
  defineProps<{ active: 'movies' | 'lessons' | 'books'; theme?: 'light' | 'dark' }>(),
  { theme: 'light' }
)
</script>

<template>
  <header class="topbar" :class="{ 'topbar--dark': theme === 'dark' }">
    <div class="topbar__left">
      <img class="topbar__logo" :src="logo" alt="BilikFM" />

      <button class="vip" type="button" @click="user ? accountOpen = true : loginOpen = true">
        <img class="vip__avatar" :src="user?.avatar || vipAvatar" alt="" />
        <p class="vip__text" dir="rtl">
          {{ user ? (user.vip ? 'ID ' + user.id + ' · VIP ' + user.vipDaysRemaining + 'كۈن' : 'ID ' + user.id) : 'WeChat · كىرىش' }}
        </p>
      </button>
      <button class="vip-sale" type="button" @click="vipOpen = true">♛ ئالىي ئەزا +</button>

      <div class="pill time">
        <img class="time__icon" :src="timeIcon" alt="" />
        <span class="time__text">{{ clockText }}</span>
      </div>

      <RouterLink class="pill icon-btn" to="/search" aria-label="ئىزدەش">
        <img :src="icon1" alt="" />
      </RouterLink>
      <RouterLink class="pill icon-btn" to="/saved-items" aria-label="ساقلانغانلار"><img :src="icon2" alt="" /></RouterLink>
      <RouterLink class="pill icon-btn" to="/saved-items?history=1" aria-label="كۆرۈش تارىخى"><img :src="icon3" alt="" /></RouterLink>
    </div>

    <nav class="topbar__nav">
      <RouterLink
        class="nav__item"
        :class="{ 'nav__item--active': active === 'movies' }"
        to="/movies"
        dir="rtl"
      >
        كىنو
      </RouterLink>
      <RouterLink
        class="nav__item"
        :class="{ 'nav__item--active': active === 'books' }"
        to="/books"
        dir="rtl"
      >
        كىتاب
      </RouterLink>
      <RouterLink
        class="nav__item"
        :class="{ 'nav__item--active': active === 'lessons' }"
        to="/lessons"
        dir="rtl"
      >
        دەرىس
      </RouterLink>
    </nav>
    <dialog v-if="accountOpen" open class="account-box"><p>ID {{ user?.id }}</p><button @click="logout">چىكىنىش</button> <button @click="accountOpen=false">تاقاش</button></dialog>
    <LoginDialog v-if="loginOpen" @close="loginOpen = false" @login="void afterLogin()" />
    <VipDialog v-if="vipOpen" @close="vipOpen = false" />
  </header>
</template>

<style scoped>
.account-box{position:fixed;inset:25% auto auto 35%;z-index:100;background:white;border:0;border-radius:20px;padding:32px}.topbar {
  direction:ltr;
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
.topbar__logo {
  width: 150px;
  height: 29.851px;
  display: block;
}
.vip {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 70px;
  padding: 5px 27px 5px 5px;
  background: #fffaf5;
  border-radius: 109px;
  border: 0;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.vip-sale{height:46px;padding:0 20px;border:0;border-radius:24px;background:#fff3dd;color:#c86a00;font:inherit;white-space:nowrap;cursor:pointer}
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
.pill {
  background: #f5f5f5;
  border: none;
  border-radius: 109px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.time {
  gap: 10px;
  height: 70px;
  padding: 10px 20px;
}
.time__icon {
  width: 50px;
  height: 50px;
}
.time__text {
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-size: 25px;
  color: #000;
}
.icon-btn {
  padding: 10px;
  cursor: pointer;
}
.icon-btn img {
  width: 50px;
  height: 50px;
  display: block;
}
.topbar__nav {
  display: flex;
  align-items: center;
  gap: 60px;
}
.nav__item {
  font-size: 30px;
  color: #000;
  opacity: 0.55;
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
}
.nav__item--active {
  font-size: 40px;
  opacity: 1;
}
.topbar--dark .nav__item {
  color: #fff;
}
</style>

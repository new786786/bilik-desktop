import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { currentToken, currentUser, refreshIdentity } from '@renderer/services/tvApi'

// Electron file:// 协议下必须使用 hash 模式
const routes: RouteRecordRaw[] = [
  {
    path: '/', redirect: '/movies'
  },
  {
    path: '/books',
    name: 'bookshelf',
    component: () => import('@renderer/views/Bookshelf.vue')
  },
  {
    path: '/movies',
    name: 'movies',
    component: () => import('@renderer/views/Movies.vue')
  },
  {
    path: '/lessons',
    name: 'lessons',
    component: () => import('@renderer/views/Lessons.vue')
  },
  {
    path: '/search',
    name: 'search',
    component: () => import('@renderer/views/Search.vue')
  },
  {
    path: '/category',
    name: 'category',
    component: () => import('@renderer/views/Category.vue')
  },
  {
    path: '/author',
    name: 'author',
    component: () => import('@renderer/views/Author.vue')
  },
  {
    path: '/author/:id',
    name: 'author-detail',
    component: () => import('@renderer/views/AuthorDetail.vue'),
    props: true
  },
  {
    path: '/book/:id',
    name: 'book-detail',
    component: () => import('@renderer/views/BookDetail.vue'),
    props: true
  },
  {
    path: '/player/:id',
    name: 'player',
    component: () => import('@renderer/views/Player.vue'),
    props: true
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('@renderer/views/Settings.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@renderer/views/Settings.vue')
  },
  {
    path: '/agent-center',
    name: 'agent-center',
    component: () => import('@renderer/views/AgentCenter.vue')
  },
  {
    path: '/saved-items',
    name: 'saved-items',
    component: () => import('@renderer/views/SavedItems.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach(async (to) => {
  if (to.name !== 'book-detail' && to.name !== 'player') return true

  const redirectToLogin = () => ({
    path: '/movies',
    query: { login: '1', redirect: to.fullPath }
  })
  if (!currentToken()) return redirectToLogin()

  await refreshIdentity()
  if (!currentUser()) return redirectToLogin()
  return true
})

export default router

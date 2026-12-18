import { reactive } from 'vue'
import type { DesktopUser } from '@renderer/env.d'

type Identity = { token: string; user: DesktopUser }
type TvOptions = { token?: string; body?: Record<string, unknown> }

const SESSION_KEY = 'bilik-tv-desktop-session'
const identity = reactive<{ user: DesktopUser | null }>({ user: null })

function readSession(): Identity | null {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') as Identity | null
    if (!session?.token || !session.user?.id) return null
    return session
  } catch {
    return null
  }
}

const session = readSession()
identity.user = session?.user ?? null

export function currentUser(): DesktopUser | null {
  return identity.user
}

export function currentToken(): string {
  return readSession()?.token ?? ''
}

export function saveSession(token: string, user: DesktopUser): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ token, user }))
  identity.user = user
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY)
  identity.user = null
}

export async function refreshIdentity(): Promise<void> {
  const token = currentToken()
  if (!token) {
    identity.user = null
    return
  }
  try {
    const result = await tvRequest<{ user: DesktopUser }>('/auth/me', { token })
    identity.user = result.user
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token, user: result.user }))
  } catch (error) {
    if (error instanceof Error && error.message.includes('(401)')) clearSession()
  }
}

export async function tvRequest<T = Record<string, unknown>>(
  path: string,
  options: TvOptions = {}
): Promise<T> {
  if (options.body) throw new Error('TV session operations require the protected login interface')
  return window.api.tvRequest<T>(path, options.token ?? currentToken())
}

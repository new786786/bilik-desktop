/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

type DesktopUser = {
  id: number
  nickname: string
  avatar?: string
  vip: boolean
  vipDaysRemaining: number
}

type DesktopUpdate = {
  hasUpdate: boolean
  forceUpdate: boolean
  versionName: string
  versionCode: number
  downloadUrl: string
  sha256: string
  fileSize: string
  updateContent: string
}

declare global {
  interface Window {
    api: {
      tvRequest<T = Record<string, unknown>>(
        path: string,
        token?: string
      ): Promise<T>
      tvPlayback(
        path: string,
        token: string
      ): Promise<{ url: string; headers: Record<string, string>; mediaKind: 'audio' | 'video'; previewSeconds: number }>
      tvLoginCreate(): Promise<{ scene: string; deviceSecret: string; qrUrl: string; expiresIn: number }>
      tvLoginPoll(proof: { scene: string; deviceSecret: string }): Promise<{
        status: string
        token?: string
        user?: DesktopUser
      }>
      checkForUpdates(): Promise<DesktopUpdate>
      onUpdateProgress(callback: (progress: number) => void): () => void
      downloadUpdate(
        url: string,
        sha256: string
      ): Promise<{ installed: boolean; path?: string }>
    }
  }
}

export type { DesktopUser, DesktopUpdate }

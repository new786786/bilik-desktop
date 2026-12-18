import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
  tvRequest: (path: string, token?: string) => ipcRenderer.invoke('tv:request', path, token),
  tvPlayback: (path: string, token: string) => ipcRenderer.invoke('tv:playback', path, token),
  tvLoginCreate: () => ipcRenderer.invoke('tv:login-create'),
  tvLoginPoll: (proof: { scene: string; deviceSecret: string }) =>
    ipcRenderer.invoke('tv:login-poll', proof),
  checkForUpdates: () => ipcRenderer.invoke('desktop:update-check'),
  downloadUpdate: (url: string, sha256: string) =>
    ipcRenderer.invoke('desktop:update-download', url, sha256),
  onUpdateProgress: (callback: (progress: number) => void) => {
    const handler = (_event: Electron.IpcRendererEvent, progress: number): void =>
      callback(progress)
    ipcRenderer.on('desktop:update-progress', handler)
    return () => ipcRenderer.removeListener('desktop:update-progress', handler)
  }
})

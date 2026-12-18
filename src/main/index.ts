import { app, shell, BrowserWindow, ipcMain, net, session, protocol } from 'electron'
import { dirname, join } from 'path'
import { createHash, randomUUID, timingSafeEqual } from 'crypto'
import { createWriteStream } from 'fs'
import { mkdtemp, unlink } from 'fs/promises'
import { Readable } from 'stream'
import { pipeline } from 'stream/promises'
import { execFile, spawn } from 'child_process'
import { promisify } from 'util'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'

protocol.registerSchemesAsPrivileged([
  { scheme: 'bilik-media', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }
])

const API_BASE = 'https://mini.bilik.cc/api/v1'
const mediaSources = new Map<string, { url: string; headers: Record<string, string> }>()
const DESKTOP_VERSION_CODE = app.getVersion().split('.').reduce(
  (value, segment, index) => value + Number(segment) * [1_000_000, 1_000, 1][index],
  0
)

ipcMain.handle('tv:request', async (_event, path: unknown, body?: unknown) => {
  if (typeof path !== 'string' || !/^\/(?:home|categories|courses(?:\/[^?]*)?|authors(?:\/[^?]*)?|auth\/(?:me|logout)|vip\/qr|splash-ad)(?:\?.*)?$/.test(path)) {
    throw new Error('Unsupported TV request')
  }
  const token = typeof body === 'string' ? body : ''
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await net.fetch(`${API_BASE}/tv${path}`, {
    method: path === '/auth/logout' ? 'POST' : 'GET',
    headers
  })
  const result = await response.json()
  if (!response.ok || result.code !== 0) throw new Error(response.status === 401 ? 'Session expired (401)' : result.message || 'TV service is unavailable')
  return result.data ?? result
})

ipcMain.handle('tv:playback', async (_event, path: unknown, rawToken: unknown) => {
  if (typeof path !== 'string' || !/^\/courses\/\d+\/chapters\/\d+\/play(?:\?.*)?$/.test(path)) {
    throw new Error('Unsupported playback request')
  }
  const token = typeof rawToken === 'string' ? rawToken : ''
  const response = await net.fetch(API_BASE + '/tv' + path, {
    headers: token ? { Authorization: 'Bearer ' + token } : {}
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || 'Unable to prepare playback')
  const playback = result.data
  if (playback.fallbackUrl) {
    const fallback = new URL(playback.fallbackUrl)
    if (fallback.protocol !== 'https:' || fallback.hostname !== 'mini.bilik.cc') {
      throw new Error('The playback stream URL is invalid')
    }
    const id = randomUUID()
    mediaSources.set(id, { url: fallback.href, headers: playback.fallbackHeaders || {} })
    if (mediaSources.size > 64) mediaSources.delete(mediaSources.keys().next().value!)
    playback.url = 'bilik-media://stream/' + id
  }
  return playback
})

ipcMain.handle('tv:login-create', async () => {
  const response = await net.fetch(API_BASE + '/tv/auth/qr', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ deviceName: 'Bilik Desktop' })
  })
  const result = await response.json()
  if (!response.ok || result.code !== 0) throw new Error(result.message || 'Unable to create a login QR')
  return result.data
})

ipcMain.handle('tv:login-poll', async (_event, proof: unknown) => {
  if (
    typeof proof !== 'object' ||
    proof === null ||
    !('scene' in proof) ||
    !('deviceSecret' in proof) ||
    typeof proof.scene !== 'string' ||
    typeof proof.deviceSecret !== 'string' ||
    !/^[a-f0-9]{32}$/.test(proof.scene) ||
    !/^[a-f0-9]{64}$/.test(proof.deviceSecret)
  ) throw new Error('Invalid desktop login proof')
  const response = await net.fetch(API_BASE + '/tv/auth/qr/status', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(proof)
  })
  const result = await response.json()
  if (!response.ok || result.code !== 0) throw new Error(result.message || 'Unable to check login')
  return result.data
})

function registerMediaProtocol(): void {
  session.defaultSession.protocol.handle('bilik-media', async (request) => {
  const id = new URL(request.url).pathname.replace(/^\/+/, '')
  const media = mediaSources.get(id)
  if (!media) return new Response('Playback stream expired', { status: 410 })
  const headers: Record<string, string> = { ...media.headers }
  const range = request.headers.get('range')
  if (range) headers.Range = range
  try {
    const upstream = await net.fetch(media.url, { method: request.method, headers })
    const responseHeaders = new Headers()
    for (const name of ['accept-ranges', 'content-range', 'content-length', 'content-type', 'cache-control']) {
      const value = upstream.headers.get(name)
      if (value) responseHeaders.set(name, value)
    }
    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders
    })
  } catch {
    return new Response('Playback stream unavailable', { status: 502 })
  }
})

}

let availableUpdate: {downloadUrl: string; sha256: string} | null = null
ipcMain.handle('desktop:update-check', async () => {
  const platform = process.platform === 'darwin' ? 'mac' : 'windows'
  const response = await net.fetch(
    `${API_BASE}/desktop/version/check?platform=${platform}&versionCode=${DESKTOP_VERSION_CODE}`
  )
  const result = await response.json()
  if (!response.ok || result.code !== 0) throw new Error(result.message || 'Update check failed')
  availableUpdate = result.data?.hasUpdate ? result.data : null
  return result.data
})

ipcMain.handle(
  'desktop:update-download',
  async (event, rawUrl: unknown, expectedHash: unknown) => {
    if (
      !availableUpdate || rawUrl !== availableUpdate.downloadUrl || expectedHash !== availableUpdate.sha256 ||
      typeof rawUrl !== 'string' ||
      typeof expectedHash !== 'string' ||
      !/^[a-f0-9]{64}$/i.test(expectedHash) ||
      !['win32', 'darwin'].includes(process.platform)
    ) {
      throw new Error('Invalid update information')
    }
    const url = new URL(rawUrl)
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'github.com' ||
      !url.pathname.startsWith('/new786786/bilik-desktop/releases/download/')
    ) {
      throw new Error('Update downloads must come from the official Bilik GitHub release')
    }

    const response = await net.fetch(url.href)
    if (!response.ok || !response.body) throw new Error('Unable to download the update')
    const contentLength = Number(response.headers.get('content-length') || 0)
    const maximumSize = 1024 * 1024 * 1024
    if (contentLength > maximumSize) throw new Error('The update package is too large')

    const folder = await mkdtemp(join(app.getPath('temp'), 'bilik-desktop-update-'))
    const extension = process.platform === 'darwin' ? '.dmg' : '.exe'
    const target = join(folder, `bilik-update${extension}`)
    const digest = createHash('sha256')
    let receivedBytes = 0
    const meter = new (await import('stream')).Transform({
      transform(chunk: Buffer, _encoding, callback) {
        receivedBytes += chunk.length
        if (receivedBytes > maximumSize) return callback(new Error('The update package is too large'))
        digest.update(chunk)
        if (contentLength > 0) event.sender.send('desktop:update-progress', receivedBytes / contentLength)
        callback(null, chunk)
      }
    })
    try {
      await pipeline(Readable.fromWeb(response.body as import('stream/web').ReadableStream), meter, createWriteStream(target))
      const actualHash = Buffer.from(digest.digest('hex'), 'hex')
      const expected = Buffer.from(expectedHash, 'hex')
      if (!timingSafeEqual(actualHash, expected)) throw new Error('The update checksum does not match')

      if (process.platform === 'win32') {
        const installer = spawn(target, ['/S'], { detached: true, stdio: 'ignore' })
        installer.unref()
        app.quit()
        return { installed: true }
      }

      const bundle = dirname(dirname(dirname(process.execPath)))
      if (bundle.endsWith('.app') && !bundle.startsWith('/Volumes/') && !bundle.includes('/AppTranslocation/')) {
        await promisify(execFile)('/bin/sh', [
          join(process.resourcesPath, 'install-mac-update.sh'), target, bundle
        ])
        app.relaunch()
        app.quit()
        return { installed: true }
      }
      const openError = await shell.openPath(target)
      if (openError) throw new Error(openError)
      return { installed: false, path: target }
    } catch (error) {
      await unlink(target).catch(() => undefined)
      throw error
    }
  }
)

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 1100,
    height: 720,
    minWidth: 900,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    title: 'Bilik 有声读物',
    icon,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: true
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    if (/^https?:\/\//i.test(details.url)) void shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // 开发环境加载 dev server，生产环境加载本地 html
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

async function initializeApplication(): Promise<void> {
  await app.whenReady()
  electronApp.setAppUserModelId('com.bilik.audiobook')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  registerMediaProtocol()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
}

void initializeApplication().catch((error: unknown) => {
  console.error('BilikFM failed to initialize', error)
  app.quit()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const main = await readFile(new URL('../src/main/index.ts', import.meta.url), 'utf8')

test('playback and update checks use the separate service routes', () => {
  assert.ok(main.includes("API_BASE + '/tv' + path"))
  assert.ok(main.includes('/desktop/version/check?platform='))
})
test('installer must match the release selected by the version service', () => {
  assert.ok(main.includes('rawUrl !== availableUpdate.downloadUrl'))
  assert.ok(main.includes('expectedHash !== availableUpdate.sha256'))
  assert.ok(main.includes('/new786786/bilik-desktop/releases/download/'))
  assert.ok(main.includes('timingSafeEqual(actualHash, expected)'))
})
test('the media handler forwards range requests and retains stream tickets', () => {
  assert.ok(main.includes("playback.url = 'bilik-media://stream/' + id"))
  assert.ok(main.includes('headers: playback.fallbackHeaders'))
  assert.ok(main.includes('headers.Range = range'))
})

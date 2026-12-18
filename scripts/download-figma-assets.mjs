// One-off helper: download all Figma MCP asset URLs referenced in the design
// context dump into src/renderer/src/assets/figma/ with stable names so the
// home page can reference them locally (the remote URLs expire after ~7 days).
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(__dirname, '..')
const outDir = join(projectRoot, 'src', 'renderer', 'src', 'assets', 'figma')

// The raw design-context dump produced by the Figma MCP get_design_context call.
const contextFile =
  process.argv[2] ||
  'C:/Users/Administrator/.cursor/projects/i-cursor-project/agent-tools/dd388fe9-dee4-431b-b784-302fc2df5a09.txt'

const extByType = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg'
}

async function main() {
  const text = await readFile(contextFile, 'utf8')
  const re = /const\s+(\w+)\s*=\s*"(https:\/\/www\.figma\.com\/api\/mcp\/asset\/[^"]+)"/g
  const entries = []
  const seen = new Set()
  let m
  while ((m = re.exec(text)) !== null) {
    const [, name, url] = m
    if (seen.has(name)) continue
    seen.add(name)
    entries.push({ name, url })
  }
  console.log(`Found ${entries.length} asset URLs`)
  await mkdir(outDir, { recursive: true })

  let ok = 0
  for (const { name, url } of entries) {
    try {
      const res = await fetch(url)
      if (!res.ok) {
        console.warn(`FAIL ${res.status} ${name}`)
        continue
      }
      const ct = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
      const ext = extByType[ct] || 'png'
      const buf = Buffer.from(await res.arrayBuffer())
      await writeFile(join(outDir, `${name}.${ext}`), buf)
      ok++
      console.log(`OK   ${name}.${ext}  (${buf.length} bytes, ${ct})`)
    } catch (err) {
      console.warn(`ERR  ${name}: ${err.message}`)
    }
  }
  console.log(`Downloaded ${ok}/${entries.length} assets into ${outDir}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

// Renders blog covers, infographics, and tool screenshots with headless Microsoft Edge (Chrome DevTools Protocol).
// Usage: node scripts/blog-images/render.mjs [covers|infographics|shots] [slug-filter]
// Output: public/blog-images/<slug>/... as JPEG. Specs live in specs.mjs next to this file.
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { covers, infographics, shots } from './specs.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..')
const out = (slug, name) => {
  const dir = join(root, 'public', 'blog-images', slug)
  mkdirSync(dir, { recursive: true })
  return join(dir, name)
}
const EDGE = process.env.EDGE_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function launch() {
  const port = 9300 + Math.floor(Math.random() * 500)
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'edge-'))}`, 'about:blank'], { stdio: 'ignore' })
  for (let i = 0; i < 50; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
      const page = targets.find((t) => t.type === 'page')
      if (page) return { proc, ws: page.webSocketDebuggerUrl }
    } catch {}
    await sleep(200)
  }
  throw new Error('Edge did not start')
}

function client(wsUrl) {
  const ws = new WebSocket(wsUrl)
  let id = 0
  const pending = new Map()
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data)
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id)
      pending.delete(m.id)
      m.error ? reject(new Error(m.error.message)) : resolve(m.result)
    }
  }
  const ready = new Promise((r) => (ws.onopen = r))
  const send = async (method, params = {}) => {
    await ready
    return new Promise((resolve, reject) => {
      const n = ++id
      pending.set(n, { resolve, reject })
      ws.send(JSON.stringify({ id: n, method, params }))
    })
  }
  return { send, close: () => ws.close() }
}

async function capture(cdp, url, { width, height, fullHeight = false, wait = 1500, script = '' }) {
  await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  await cdp.send('Page.navigate', { url })
  await sleep(wait)
  // Slow font downloads used to leave covers with no text, so wait for them (up to 20 seconds).
  await cdp.send('Runtime.evaluate', { expression: 'Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 20000))]).then(() => true)', awaitPromise: true })
  if (script) await cdp.send('Runtime.evaluate', { expression: script, awaitPromise: true })
  await sleep(300)
  let h = height
  if (fullHeight) {
    const r = await cdp.send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true })
    h = Math.ceil(r.result.value)
    await cdp.send('Emulation.setDeviceMetricsOverride', { width, height: h, deviceScaleFactor: 1, mobile: false })
    await sleep(300)
  }
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width, height: h, scale: 1 } })
  return Buffer.from(shot.data, 'base64')
}

// Removes cookie and consent overlays from third-party pages before the screenshot. It hides them; it never accepts them.
const HIDE_OVERLAYS = `(() => {
  const re = /cookie|consent|onetrust|cookiebot|gdpr|privacy-banner|cmp|usercentrics|didomi|truste|osano|intercom|drift|chat-widget|hs-banner/i
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el)
    const tag = (el.id + ' ' + el.className + ' ' + (el.getAttribute('aria-label') || '')).toString()
    if ((s.position === 'fixed' || s.position === 'sticky') && (re.test(tag) || el.getBoundingClientRect().height > innerHeight * 0.6)) el.style.setProperty('display', 'none', 'important')
    else if (re.test(tag) && s.position !== 'static') el.style.setProperty('display', 'none', 'important')
    else if ((s.position === 'fixed' || s.position === 'sticky') && /cookie/i.test(el.innerText || '') && el.getBoundingClientRect().height < innerHeight * 0.6) el.style.setProperty('display', 'none', 'important')
  }
  scrollTo(0, 0)
})()`

const template = (name) => pathToFileURL(join(here, name)).href

async function main() {
  const [what = 'all', filter = ''] = process.argv.slice(2)
  const { proc, ws } = await launch()
  const cdp = client(ws)
  await cdp.send('Page.enable')
  try {
    if (what === 'all' || what === 'covers') {
      for (const c of covers.filter((c) => c.slug.includes(filter))) {
        const data = encodeURIComponent(JSON.stringify(c))
        const png = await capture(cdp, `${template('cover.html')}?p=${encodeURIComponent(c.slug)}#${data}`, { width: 1200, height: 630, wait: 1800 })
        await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(out(c.slug, 'cover.jpg'))
        console.log('cover', c.slug)
      }
    }
    if (what === 'all' || what === 'infographics') {
      for (const g of infographics.filter((g) => g.slug.includes(filter))) {
        const data = encodeURIComponent(JSON.stringify(g))
        const png = await capture(cdp, `${template('infographic.html')}?p=${encodeURIComponent(g.name)}#${data}`, { width: 1200, height: 600, fullHeight: true, wait: 1800 })
        await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(out(g.slug, `${g.name}.jpg`))
        console.log('infographic', g.slug, g.name)
      }
    }
    if (what === 'all' || what === 'shots') {
      for (const s of shots.filter((s) => s.slug.includes(filter) || s.name.includes(filter))) {
        try {
          const png = await capture(cdp, s.url, { width: 1280, height: 800, wait: s.wait ?? 6000, script: HIDE_OVERLAYS })
          await sharp(png).resize(1200).jpeg({ quality: 80, mozjpeg: true }).toFile(out(s.slug, `${s.name}.jpg`))
          console.log('shot', s.slug, s.name)
        } catch (err) {
          console.log('FAILED shot', s.name, err.message)
        }
      }
    }
  } finally {
    cdp.close()
    proc.kill()
  }
}

main()

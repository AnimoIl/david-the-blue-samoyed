import { createServer } from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
import { chromium, expect } from '@playwright/test'
import assert from 'node:assert/strict'

// Serve exactly the built repository subpath, so a wrong public asset base fails.
const root = resolve('dist')
const html = await readFile(resolve(root, 'index.html'), 'utf8')
const assetPath = html.match(/src="([^\"]+\/assets\/[^\"]+\.js)"/)?.[1]
assert.ok(assetPath, 'The production HTML must reference a bundled script.')
const base = assetPath.slice(0, assetPath.indexOf('/assets/') + 1)
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' }
const server = createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
  if (!pathname.startsWith(base)) { response.writeHead(404).end(); return }
  const file = resolve(root, pathname.slice(base.length) || 'index.html')
  if (!file.startsWith(root + sep)) { response.writeHead(403).end(); return }
  try {
    const body = await readFile(file)
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(body)
  }
  catch { response.writeHead(404).end() }
})
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
const url = `http://127.0.0.1:${server.address().port}${base}`
let browser
try {
  browser = await chromium.launch({ channel: 'msedge', headless: true })
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', colorScheme: 'light' })
  const page = await context.newPage()
  const errors = []
  const assets = new Set()
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => { if (response.url().includes('/assets/')) { assets.add(response.url()); if (response.status() !== 200) errors.push(`${response.status()} ${response.url()}`) } })
  const result = await page.goto(url)
  assert.equal(result.status(), 200)
  await page.locator('h1').waitFor()
  await page.evaluate(() => document.fonts.ready)
  assert.equal(await page.locator('main > section').count(), 7)
  assert.equal(await page.locator('html').getAttribute('lang'), 'vi')
  await mkdir('artifacts', { recursive: true })
  for (const section of await page.locator('main > section').all()) await section.scrollIntoViewIfNeeded()
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(page.getByRole('link', { name: 'Đầu trang', exact: true })).toHaveAttribute('aria-current', 'location')
  await page.screenshot({ path: 'artifacts/desktop.png' })
  await page.screenshot({ path: 'artifacts/desktop-full.png', fullPage: true })
  await page.getByRole('button', { name: 'Chuyển sang ban đêm' }).click()
  await expect(page.locator('.brand')).toHaveCSS('color', 'rgb(240, 239, 255)')
  await page.screenshot({ path: 'artifacts/night.png' })
  await page.getByRole('button', { name: 'Chuyển sang ban ngày' }).click()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({ path: 'artifacts/mobile.png' })
  await page.screenshot({ path: 'artifacts/mobile-full.png', fullPage: true })
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.hero-intro')).toContainText('So happy you found your way')
  await page.screenshot({ path: 'artifacts/mobile-en.png' })
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.screenshot({ path: 'artifacts/desktop-en.png' })
  await page.getByRole('button', { name: 'Tiếng Việt', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
  // Every CSS-referenced font is fetched directly as well, including dormant subsets.
  const cssPath = html.match(/href="([^\"]+\/assets\/[^\"]+\.css)"/)?.[1]
  const css = await (await fetch(new URL(cssPath, url))).text()
  const fontPaths = [...css.matchAll(/url\(([^)]+\.(?:woff2|woff))\)/g)].map(match => match[1].replaceAll('"', '').replaceAll("'", ''))
  for (const path of fontPaths) assert.equal((await fetch(new URL(path, new URL(cssPath, url)))).status, 200, path)
  assert.equal((await page.request.get(new URL('favicon.svg', url).href)).status(), 200)
  assert.deepEqual(errors, [])
  console.log(`Production smoke passed at base ${base}: 7 sections, ${assets.size} loaded bundles/fonts, ${fontPaths.length} font URLs, favicon, mobile layout, zero runtime errors.`)
  console.log('Screenshots: artifacts/desktop.png, desktop-full.png, night.png, mobile.png, mobile-full.png')
} finally {
  await browser?.close()
  await new Promise(resolve => server.close(resolve))
}

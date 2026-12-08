import { test, expect } from '@playwright/test'

// Test-only images. Production character artwork is never altered or synthesized.
const fixture = color => `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600"><rect width="400" height="600" fill="${color}"/></svg>`
const awake = fixture('#afe2f8')
const asleep = fixture('#c9bee9')
const layer = '.character-artwork-layer[aria-hidden="false"]'

async function mockArtwork(page) {
  await page.route('**/images/david/hero.png', route => route.fulfill({ contentType: 'image/svg+xml', body: awake }))
  await page.route('**/images/david/hero-sleepy.png', route => route.fulfill({ contentType: 'image/svg+xml', body: asleep }))
}

test('night mode swaps decoded images with a crossfade, hides outgoing alt text and restores the original', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await mockArtwork(page)
  await page.goto('/')
  const frame = page.locator('.character-pet')
  await expect(frame.locator('img')).toBeVisible()
  const originalHeight = await frame.evaluate(element => element.clientHeight)
  const button = page.locator('.theme-toggle')
  await button.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
  await expect(page.locator('.character-artwork-layer')).toHaveCount(2)
  await expect(page.locator('.character-artwork-layer[aria-hidden="true"]')).toHaveCount(1)
  await expect.poll(() => page.locator('.character-artwork-layer').evaluateAll(elements => elements.some(element => {
    const opacity = Number(getComputedStyle(element).opacity)
    return opacity > 0 && opacity < 1
  }))).toBe(true)
  await expect(page.locator('.character-artwork-layer')).toHaveCount(1)
  await expect(frame.locator(`${layer} img`)).toHaveAttribute('src', /hero-sleepy\.png$/)
  await expect(frame.locator('img')).toHaveCSS('object-fit', 'contain')
  await expect(page.locator('.polaroid-caption')).toContainText('ngủ thêm một xíu')
  expect(await frame.evaluate(element => element.clientHeight)).toBe(originalHeight)
  await expect(button).toBeFocused()

  await button.click()
  await expect(frame.locator(`${layer} img`)).toHaveAttribute('src', /\/hero\.png$/)
  await expect(page.locator('.character-artwork-layer')).toHaveCount(1)
  await expect(button).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'day')
  await expect(page.locator('.cozy-app')).not.toHaveClass(/is-sleepy/)
  expect(await frame.evaluate(element => element.clientHeight)).toBe(originalHeight)
})

test('mobile reduced-motion switching keeps a fixed frame and works in both languages', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await mockArtwork(page)
  await page.goto('/')
  const frame = page.locator('.character-pet')
  await expect(frame.locator('img')).toBeVisible()
  const originalHeight = await frame.evaluate(element => element.clientHeight)
  await page.getByRole('button', { name: 'Chuyển sang ban đêm' }).click()
  await expect(frame.locator(`${layer} img`)).toHaveAttribute('src', /hero-sleepy\.png$/)
  await expect(page.locator('.character-artwork-layer')).toHaveCount(1)
  await expect(page.locator('.character-artwork-layer')).toHaveCSS('opacity', '1')
  expect(await frame.evaluate(element => element.clientHeight)).toBe(originalHeight)
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(frame.locator('img')).toHaveAttribute('alt', 'Alternate owner-provided David artwork for sleepy mode')
  await expect(page.locator('.polaroid-caption')).toContainText('just five more minutes')
  await page.getByRole('button', { name: 'Switch to day mode' }).click()
  await expect(frame.locator(`${layer} img`)).toHaveAttribute('src', /\/hero\.png$/)
  await expect(page.locator('.character-artwork-layer')).toHaveCount(1)
  expect(await frame.evaluate(element => element.clientHeight)).toBe(originalHeight)
})

test('a slow sleepy download keeps the awake image visible and cannot override a later wake-up', async ({ page }) => {
  let releaseDownload
  let startedDownload
  const downloadStarted = new Promise(resolve => { startedDownload = resolve })
  const gate = new Promise(resolve => { releaseDownload = resolve })
  await page.route('**/images/david/hero.png', route => route.fulfill({ contentType: 'image/svg+xml', body: awake }))
  await page.route('**/images/david/hero-sleepy.png', async route => {
    startedDownload()
    await gate
    await route.fulfill({ contentType: 'image/svg+xml', body: asleep })
  })
  try {
    await page.goto('/')
    const button = page.locator('.theme-toggle')
    await button.click()
    await downloadStarted
    await expect(page.locator(`${layer} img`)).toHaveAttribute('src', /\/hero\.png$/)
    await button.click()
    const response = page.waitForResponse('**/images/david/hero-sleepy.png')
    releaseDownload()
    await (await response).finished()
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    await expect(button).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator(`${layer} img`)).toHaveAttribute('src', /\/hero\.png$/)
    await expect(page.locator('.character-artwork-layer')).toHaveCount(1)
  } finally { releaseDownload() }
})

test('missing sleepy artwork keeps the supplied hero and a translated coming-soon caption', async ({ page }) => {
  await page.route('**/images/david/hero.png', route => route.fulfill({ contentType: 'image/svg+xml', body: awake }))
  await page.route('**/images/david/hero-sleepy.png', route => route.fulfill({ status: 404, body: '' }))
  await page.goto('/')
  await page.getByRole('button', { name: 'Chuyển sang ban đêm' }).click()
  await expect(page.locator('.polaroid-caption')).toContainText('Ảnh David ngủ sắp có nha')
  await expect(page.locator(`${layer} img`)).toHaveAttribute('src', /\/hero\.png$/)
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page.locator('.polaroid-caption')).toContainText('David’s sleepy artwork is coming soon')
  await page.getByRole('button', { name: 'Switch to day mode' }).click()
  await expect(page.locator('.polaroid-caption')).toContainText('a little fluff, a lot of love')
})

test('a supplied sleepy image can appear even when the primary hero is missing', async ({ page }) => {
  await page.route('**/images/david/hero.png', route => route.fulfill({ status: 404, body: '' }))
  await page.route('**/images/david/hero-sleepy.png', route => route.fulfill({ contentType: 'image/svg+xml', body: asleep }))
  await page.goto('/')
  await expect(page.locator('.artwork-placeholder')).toBeVisible()
  const height = await page.locator('.character-pet').evaluate(element => element.clientHeight)
  await page.getByRole('button', { name: 'Chuyển sang ban đêm' }).click()
  await expect(page.locator(`${layer} img`)).toHaveAttribute('src', /hero-sleepy\.png$/)
  expect(await page.locator('.character-pet').evaluate(element => element.clientHeight)).toBe(height)
  await page.getByRole('button', { name: 'Chuyển sang ban ngày' }).click()
  await expect(page.locator('.artwork-placeholder')).toBeVisible()
  await expect(page.locator('.polaroid-caption')).toContainText('Tranh chính thức sắp có nha')
})

test('saved and system themes choose the matching artwork without separate sleep state', async ({ page }) => {
  await mockArtwork(page)
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.locator(`${layer} img`)).toHaveAttribute('src', /hero-sleepy\.png$/)
  await expect(page.locator('.speech-bubble')).toContainText('Zzz')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator(`${layer} img`)).toHaveAttribute('src', /\/hero\.png$/)
  await expect(page.locator('.sleeping-zzz')).toHaveCount(0)
  await page.getByRole('button', { name: 'Chuyển sang ban đêm' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
  await expect(page.locator(`${layer} img`)).toHaveAttribute('src', /hero-sleepy\.png$/)
  await expect(page.locator('.sleeping-zzz')).toHaveCount(1)
})

test('the hero has affection and reset only; hugs remain available in contact', async ({ page }) => {
  await page.goto('/')
  const hero = page.locator('#home')
  await expect(hero.getByRole('button', { name: 'Nựng má David' })).toBeVisible()
  await expect(hero.getByRole('button', { name: 'Đặt lại', exact: true })).toBeVisible()
  await expect(hero.getByRole('button', { name: 'Gửi một cái ôm' })).toHaveCount(0)
  await expect(hero.getByRole('button', { name: 'David buồn ngủ' })).toHaveCount(0)
  await page.locator('#contact').getByRole('button', { name: 'Gửi một cái ôm' }).click()
  await expect(page.locator('.hug-toast')).toContainText('Ôm bạn một cái!')
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(hero.getByRole('button', { name: 'Send a virtual hug' })).toHaveCount(0)
  await expect(hero.getByRole('button', { name: 'Sleepy David' })).toHaveCount(0)
})

import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { mockGallery } from './helpers/gallery'

const art = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900"><rect width="600" height="900" fill="#afe2f8"/><text x="60" y="200" fill="#20235b" font-size="40">Test fixture</text></svg>'

test('all seven sections render, missing artwork is intentional, no runtime errors', async ({ page }) => {
  await page.route('**/images/david/hero.png', route => route.fulfill({ status: 404, body: '' }))
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hi! Woof!Hewoo!')
  await expect(page.locator('main > section')).toHaveCount(7)
  await expect(page.getByText('Tranh của David sắp có mặt ở đây nha!')).toBeVisible()
  await expect(page.getByRole('button', { name: /play|pause/i })).toHaveCount(0)
  await expect(page.locator('.social-card')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('day cheek squishes and night belly rubs share the persisted affection counter', async ({ page }) => {
  await page.goto('/')
  const counter = page.locator('.affection-counter strong')
  await page.getByRole('button', { name: 'Nựng má David' }).click()
  await expect(counter).toHaveText('1')
  await expect(page.locator('.speech-bubble')).toContainText('nựng má nhẹ thôi')
  await page.reload()
  await expect(counter).toHaveText('1')
  await page.getByRole('button', { name: 'Vuốt ve David' }).click()
  await expect(page.locator('.speech-bubble')).not.toBeEmpty()
  await page.getByRole('button', { name: 'Chuyển sang ban đêm' }).click()
  await expect(page.locator('.theme-toggle')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.cozy-app')).toHaveClass(/is-sleepy/)
  await expect(page.locator('.speech-bubble')).toContainText('Zzz')
  await page.getByRole('button', { name: 'Xoa bụng David' }).click()
  await expect(counter).toHaveText('2')
  await expect(page.locator('.speech-bubble')).toContainText('Xoa thêm miếng')
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Give David a belly rub' })).toBeVisible()
  await page.getByRole('button', { name: 'Tiếng Việt', exact: true }).click()
  expect(await page.locator('.vinyl-disc').evaluate(element => getComputedStyle(element).animationPlayState)).toBe('paused')
  await page.getByRole('button', { name: 'Đặt lại', exact: true }).click()
  await expect(counter).toHaveText('0')
  await page.locator('#contact').getByRole('button', { name: 'Gửi một cái ôm' }).click()
  await expect(page.locator('.hug-toast')).toContainText('Ôm bạn một cái!')
})

test('theme follows the system until an explicit saved preference is chosen', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
  await expect(page.locator('.cozy-app')).toHaveClass(/is-sleepy/)
  await expect(page.locator('.brand')).toHaveCSS('color', 'rgb(240, 239, 255)')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'day')
  await expect(page.locator('.cozy-app')).not.toHaveClass(/is-sleepy/)
  await page.getByRole('button', { name: 'Chuyển sang ban đêm' }).click()
  await expect(page.locator('.brand')).toHaveCSS('color', 'rgb(240, 239, 255)')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
  await expect(page.locator('.cozy-app')).toHaveClass(/is-sleepy/)
})

test('blocked localStorage does not break the experience', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Storage blocked') } })
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Nựng má David' }).click()
  await expect(page.locator('.affection-counter strong')).toHaveText('1')
  await page.getByRole('button', { name: 'Chuyển sang ban đêm' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
})

test('supplied character artwork keeps its composition and replaces the coming-soon caption', async ({ page }) => {
  await page.route('**/images/david/hero.png', route => route.fulfill({ contentType: 'image/svg+xml', body: art }))
  await page.goto('/')
  const image = page.locator('.character-pet img')
  await expect(image).toBeVisible()
  await expect(image).toHaveCSS('object-fit', 'contain')
  await expect(page.locator('.polaroid-caption')).not.toContainText('sắp có')
  await page.getByRole('button', { name: 'Vuốt ve David' }).click()
  await expect(image).toBeVisible()
})

test('mobile navigation opens, closes with Escape, selects a section and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Mở menu' })
  await menu.click()
  await expect(page.getByRole('button', { name: 'Đóng menu' })).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await page.getByRole('link', { name: 'Âm nhạc', exact: true }).click()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#music')).toBeFocused()
  await expect(page).toHaveURL(/#music$/)
  await menu.click()
  await expect(page.getByRole('link', { name: 'Âm nhạc', exact: true })).toHaveAttribute('aria-current', 'location')
})

test('only configured social links appear; Discord copies and remains selectable if clipboard is blocked', async ({ page }) => {
  const fixture = [
    { id: 'facebook', label: 'Facebook fixture', url: 'https://example.com/profile' },
    { id: 'instagram', label: 'Instagram fixture', url: 'https://example.com/instagram' },
    { id: 'discord', label: 'Discord fixture', username: 'test.fixture' },
    { id: 'other', label: 'Unsafe fixture', url: 'javascript:void(0)' },
  ]
  await page.route(url => url.pathname === '/src/data/socials.js', route => route.fulfill({ contentType: 'application/javascript', body: `export const socials = ${JSON.stringify(fixture)}` }))
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/#contact')
  await expect(page.getByRole('link', { name: 'Facebook fixture' })).toHaveAttribute('href', 'https://example.com/profile')
  await expect(page.getByRole('link', { name: 'Instagram fixture' })).toHaveAttribute('href', 'https://example.com/instagram')
  await expect(page.getByRole('link', { name: 'Unsafe fixture' })).toHaveCount(0)
  const copy = page.getByRole('button', { name: 'Sao chép tên Discord: test.fixture' })
  await copy.click()
  await expect(page.locator('.social-status')).toHaveText('Đã sao chép!')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('test.fixture')
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => { throw new Error('Clipboard blocked') } }, configurable: true }))
  await copy.click()
  await expect(page.locator('.social-status')).toContainText('Chưa sao chép được')
  await expect(page.locator('.discord-name')).toHaveText('test.fixture')
})

test('empty gallery filters are real and do not invent artwork', async ({ page }) => {
  await mockGallery(page)
  await page.goto('/#gallery')
  await page.getByRole('button', { name: 'Bảng tham chiếu', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Bảng tham chiếu', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.gallery-empty [role="status"]')).toContainText('Chưa có tranh trong ngăn này')
  await page.getByRole('button', { name: 'Tất cả kỷ niệm', exact: true }).click()
  await expect(page.locator('.gallery-empty [role="status"]')).toContainText('Chiếc album đang chờ')
})

test('configured artwork filters, preserves full images and opens a keyboard accessible credited lightbox', async ({ page }) => {
  await mockGallery(page, [
      { id: 'one', title: 'Fixture reference', category: 'Reference Sheet', image: 'images/gallery/test-one.svg', alt: 'Test reference fixture', description: 'Fixture description', artistName: 'Test artist', artistUrl: 'https://example.com/artist' },
      { id: 'two', title: 'Fixture sticker', category: 'Stickers', image: 'images/gallery/test-two.svg', alt: 'Test sticker fixture' },
  ])
  await page.route('**/images/gallery/test-*.svg', route => route.fulfill({ contentType: 'image/svg+xml', body: art }))
  await page.goto('/#gallery')
  await expect(page.locator('.gallery-polaroid')).toHaveCount(2)
  await page.getByRole('button', { name: 'Fixture reference', exact: true }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(page.getByRole('button', { name: 'Đóng ảnh' })).toBeFocused()
  await expect(dialog.getByRole('link', { name: 'Test artist' })).toHaveAttribute('href', 'https://example.com/artist')
  expect(await dialog.locator('img').evaluate(element => getComputedStyle(element).objectFit)).toBe('contain')
  await page.keyboard.press('Shift+Tab')
  await expect(dialog.getByRole('button', { name: 'Ảnh tiếp theo' })).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(dialog.getByRole('heading')).toHaveText('Fixture sticker')
  await page.keyboard.press('ArrowLeft')
  await expect(dialog.getByRole('heading')).toHaveText('Fixture reference')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Fixture reference', exact: true })).toBeFocused()
  await page.getByRole('button', { name: 'Nhãn dán', exact: true }).click()
  await expect(page.locator('.gallery-polaroid')).toHaveCount(1)
})

for (const width of [320, 390, 768, 1440]) {
  test(`no page overflow or clipped primary content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    const sections = await page.locator('main > section').evaluateAll(elements => elements.map(element => ({ id: element.id, width: element.clientWidth })))
    expect(sections.every(section => section.width <= width)).toBe(true)
    for (const language of ['vi', 'en']) {
      await page.getByRole('button', { name: language === 'vi' ? 'Tiếng Việt' : 'English', exact: true }).click()
      const toggle = await page.locator('.language-toggle').boundingBox()
      const theme = await page.locator('.theme-toggle').boundingBox()
      expect(toggle.x >= 0 && toggle.x + toggle.width <= width).toBe(true)
      expect(theme.x >= 0 && theme.x + theme.width <= width).toBe(true)
      await page.locator('#music').scrollIntoViewIfNeeded()
      const next = page.getByRole('button', { name: language === 'vi' ? 'Xem các photocard tiếp theo' : 'See more photocards' })
      await page.locator('.photocard-shelf').evaluate(element => { element.scrollLeft = 0 })
      if (await page.locator('.photocard-shelf').evaluate(element => element.scrollWidth > element.clientWidth + 2)) {
        await next.click()
        await expect.poll(() => page.locator('.photocard-shelf').evaluate(element => element.scrollLeft)).toBeGreaterThan(0)
      } else {
        await expect(next).toHaveCount(0)
      }
    }
  })
}

for (const colorScheme of ['light', 'dark']) {
  for (const language of ['vi', 'en']) {
  test(`accessible ${language} document and controls in ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/')
    await page.getByRole('button', { name: language === 'vi' ? 'Tiếng Việt' : 'English', exact: true }).click()
    // Reveal each section so scroll-triggered headings are included in the scan.
    for (const section of await page.locator('main > section').all()) await section.scrollIntoViewIfNeeded()
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(results.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(node => ({ target: node.target, summary: node.failureSummary })) }))).toEqual([])
  })
  }
}

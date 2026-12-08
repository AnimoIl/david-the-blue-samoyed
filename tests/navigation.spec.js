import { test, expect } from '@playwright/test'

test('Contact stays highlighted at the bottom on a large screen and clears when scrolling up', async ({ page }) => {
  await page.setViewportSize({ width: 2560, height: 1440 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const contact = page.locator('.nav-links a[href="#contact"]')
  await contact.click()
  await expect(page).toHaveURL(/#contact$/)
  // The final section cannot reach the usual activation line on tall screens.
  expect(await page.locator('#contact').evaluate(element => element.getBoundingClientRect().top)).toBeGreaterThan(200)
  await expect(contact).toHaveClass('active')
  await expect(contact).toHaveAttribute('aria-current', 'location')

  await page.locator('.nav-links a[href="#gallery"]').click()
  await expect(page.locator('.nav-links a[href="#gallery"]')).toHaveAttribute('aria-current', 'location')
  await expect(contact).not.toHaveClass('active')

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await expect(contact).toHaveAttribute('aria-current', 'location')
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(page.locator('.nav-links a[href="#home"]')).toHaveAttribute('aria-current', 'location')
})

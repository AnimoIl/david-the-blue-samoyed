// Replace only the test response. Owner-added artwork and credits stay untouched.
export async function mockGallery(page, items = []) {
  await page.route(url => url.pathname === '/src/data/gallery.js' && !url.searchParams.has('gallery-copy'), route => route.fulfill({
    contentType: 'application/javascript',
    body: `export { galleryCopy } from '/src/data/gallery.js?gallery-copy'; export const gallery = ${JSON.stringify(items)};`,
  }))
}

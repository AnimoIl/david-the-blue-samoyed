import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = command === 'serve' ? '/' : env.VITE_BASE_PATH || '/david-the-blue-samoyed/'
  return {
    plugins: [react(), tailwindcss(), {
      name: 'configured-social-metadata',
      transformIndexHtml() {
        const tags = []
        const isUrl = value => { try { return ['https:', 'http:'].includes(new URL(value).protocol) } catch { return false } }
        if (isUrl(env.VITE_SITE_URL)) {
          tags.push({ tag: 'link', attrs: { rel: 'canonical', href: env.VITE_SITE_URL }, injectTo: 'head' })
          tags.push({ tag: 'meta', attrs: { property: 'og:url', content: env.VITE_SITE_URL }, injectTo: 'head' })
        }
        if (isUrl(env.VITE_SOCIAL_IMAGE)) {
          tags.push({ tag: 'meta', attrs: { property: 'og:image', content: env.VITE_SOCIAL_IMAGE }, injectTo: 'head' })
          tags.push({ tag: 'meta', attrs: { name: 'twitter:image', content: env.VITE_SOCIAL_IMAGE }, injectTo: 'head' })
        }
        return tags
      },
    }],
    base: `/${base.replace(/^\/+|\/+$/g, '')}${base === '/' ? '' : '/'}`,
    build: { target: 'es2022' },
  }
})

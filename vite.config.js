import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => {
  const pagesUrl = command === 'build' && process.env.PAGES_URL
    ? new URL(process.env.PAGES_URL)
    : null

  if (pagesUrl && !pagesUrl.pathname.endsWith('/')) pagesUrl.pathname += '/'

  const pagesMetadata = {
    name: 'pages-metadata',
    transformIndexHtml() {
      if (!pagesUrl) return []
      const image = new URL('carta-social.jpg', pagesUrl).href

      return [
        { tag: 'meta', attrs: { property: 'og:url', content: pagesUrl.href }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image }, injectTo: 'head' },
      ]
    },
  }

  return {
    base: pagesUrl?.pathname ?? '/',
    plugins: [react(), tailwindcss(), pagesMetadata],
  }
})

/** Небольшая карта сайта: страниц всего две, отдельный модуль ради этого не нужен. */
export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig()
  const base = siteUrl.replace(/\/$/, '')
  const today = new Date().toISOString().slice(0, 10)

  const pages = [
    { loc: base, priority: '1.0', changefreq: 'weekly' },
    { loc: `${base}/privacy`, priority: '0.2', changefreq: 'yearly' },
  ]

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${page.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`
})

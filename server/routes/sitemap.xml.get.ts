/**
 * Небольшая карта сайта: индексируемая страница всего одна, отдельный модуль ради этого не нужен.
 *
 * `/privacy` сюда намеренно не попадает — у неё `robots: noindex`, а карта сайта
 * с закрытыми от индексации адресами вызывает предупреждения в вебмастерах.
 */

/**
 * Считается один раз при старте сервера, то есть меняется на деплое, а не на каждом запросе.
 * Если отдавать текущую дату, поисковик при каждом обходе видит свежий lastmod,
 * перестаёт ему верить и просто игнорирует поле.
 */
const lastmod = new Date().toISOString().slice(0, 10)

export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig()
  const base = siteUrl.replace(/\/$/, '')

  const pages = [
    { loc: `${base}/`, priority: '1.0', changefreq: 'weekly' },
  ]

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${page.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`
})

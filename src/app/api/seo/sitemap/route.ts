import { NextResponse } from 'next/server'
import { generateNichePages, SEO_INDUSTRIES } from '@/lib/seo/niche-pages'

const BASE_URL = 'https://leadforge.ai'

export async function GET() {
  const pages = generateNichePages()
  
  const staticPages = [
    { path: '/', priority: 1.0 as const, changefreq: 'daily' as const },
    { path: '/#features', priority: 0.8 as const, changefreq: 'weekly' as const },
    { path: '/#pricing', priority: 0.9 as const, changefreq: 'weekly' as const },
    { path: '/demo', priority: 0.9 as const, changefreq: 'weekly' as const },
    { path: '/login', priority: 0.5 as const, changefreq: 'monthly' as const },
  ]
  
  const today = new Date().toISOString().split('T')[0]
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  ${staticPages.map(page => `  <url>
    <loc>${BASE_URL}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
  ${pages.map(page => `  <url>
    <loc>${BASE_URL}${page.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`).join('\n')}
</urlset>`
  
  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}

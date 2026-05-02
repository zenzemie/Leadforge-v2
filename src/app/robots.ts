import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/dashboard/',
          '/login',
          '/register',
          '/checkout',
        ],
      },
    ],
    sitemap: 'https://leadforge.ai/api/seo/sitemap',
  }
}

import { MetadataRoute } from 'next'
import { products } from '@/lib/products'
import { blogPosts } from '@/lib/blog'

type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'

const BASE_URL = 'https://exevolv.io'
// Date of the last meaningful content update. Change it when pages are edited.
const SITE_UPDATED = '2026-12-26'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
    { path: '', changeFrequency: 'weekly', priority: 1 },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/products', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/authors/muhammad-huzaifa', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/editorial-policy', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/site-map', changeFrequency: 'monthly', priority: 0.3 },
    { path: '/services', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/docs', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/faqs', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/cookie-policy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms-of-service', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/refund-policy', changeFrequency: 'yearly', priority: 0.2 },
    { path: '/dmca', changeFrequency: 'yearly', priority: 0.2 },
  ]

  const staticUrls: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${BASE_URL}${page.path}`,
    lastModified: SITE_UPDATED,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))

  const productUrls: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${BASE_URL}/products/${product.slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: 0.8,
  }))

  const blogUrls: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.updated ?? post.date,
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: 0.8,
  }))

  return [...staticUrls, ...productUrls, ...blogUrls]
}

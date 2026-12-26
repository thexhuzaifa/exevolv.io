import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { products } from '@/lib/products'
import { blogPosts, getCategories } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Site Map',
  description: 'Every page on exevolv.io in one place: products with their guides and policies, all articles by topic, company pages and legal pages.',
  alternates: { canonical: '/site-map' },
}

const groups = [
  {
    title: 'Company',
    links: [
      { name: 'Home', href: '/' },
      { name: 'About us', href: '/about' },
      { name: 'Muhammad Huzaifa, author', href: '/authors/muhammad-huzaifa' },
      { name: 'Services', href: '/services' },
      { name: 'Contact', href: '/contact' },
      { name: 'FAQs', href: '/faqs' },
      { name: 'Documentation', href: '/docs' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { name: 'Privacy policy', href: '/privacy-policy' },
      { name: 'Cookie policy', href: '/cookie-policy' },
      { name: 'Terms of service', href: '/terms-of-service' },
      { name: 'Editorial policy', href: '/editorial-policy' },
      { name: 'Disclaimer', href: '/disclaimer' },
      { name: 'Refund policy', href: '/refund-policy' },
      { name: 'DMCA policy', href: '/dmca' },
    ],
  },
]

export default function SiteMapPage() {
  const categories = getCategories()

  return (
    <>
      <section className="gradient-bg py-10 md:py-14">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Site Map' }]} />
          <h1 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4 leading-[1.1]">Site Map</h1>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl">
            Every page on exevolv.io, grouped so you can find what you need quickly.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom grid gap-12 lg:grid-cols-3">
          <div className="space-y-10">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-xl font-bold text-dark-900 dark:text-white mb-3 pb-2 border-b-2 border-dark-900 dark:border-dark-200">{group.title}</h2>
                <ul className="space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex min-h-[36px] items-center text-dark-700 dark:text-dark-300 hover:text-primary-700 dark:hover:text-primary-300 hover:underline underline-offset-4">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-xl font-bold text-dark-900 dark:text-white mb-3 pb-2 border-b-2 border-dark-900 dark:border-dark-200">Products</h2>
            <ul className="space-y-5">
              {products.map((product) => (
                <li key={product.id}>
                  <Link href={`/products/${product.slug}`} className="font-semibold text-dark-900 dark:text-white hover:text-primary-700 dark:hover:text-primary-300 hover:underline underline-offset-4">
                    {product.name}
                  </Link>
                  <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    <li><Link href={`/products/${product.slug}/documentation`} className="text-dark-600 dark:text-dark-400 hover:underline underline-offset-4">Guide</Link></li>
                    <li><Link href={`/products/${product.slug}/faqs`} className="text-dark-600 dark:text-dark-400 hover:underline underline-offset-4">FAQ</Link></li>
                    <li><Link href={`/products/${product.slug}/privacy-policy`} className="text-dark-600 dark:text-dark-400 hover:underline underline-offset-4">Privacy</Link></li>
                    {product.category === 'android-app' && (
                      <li><Link href={`/products/${product.slug}/delete-account`} className="text-dark-600 dark:text-dark-400 hover:underline underline-offset-4">Delete account</Link></li>
                    )}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-dark-900 dark:text-white mb-3 pb-2 border-b-2 border-dark-900 dark:border-dark-200">
              <Link href="/blog" className="hover:underline underline-offset-4">Guides</Link>
            </h2>
            <div className="space-y-6">
              {categories.map((category) => (
                <div key={category}>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-dark-600 dark:text-dark-400 mb-2">{category}</h3>
                  <ul className="space-y-2">
                    {blogPosts
                      .filter((post) => post.category === category)
                      .map((post) => (
                        <li key={post.slug}>
                          <Link href={`/blog/${post.slug}`} className="text-dark-700 dark:text-dark-300 hover:text-primary-700 dark:hover:text-primary-300 hover:underline underline-offset-4">
                            {post.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

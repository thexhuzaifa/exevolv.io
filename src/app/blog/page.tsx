import { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { Calendar, ArrowRight, Clock } from 'lucide-react'
import { getAllPosts, getCategories, coverUrl } from '@/lib/blog'
import CategoryBadge, { CategoryIcon } from '@/components/ui/CategoryBadge'

export const metadata: Metadata = {
  title: 'Blog: Browser Privacy, PDF and Study Guides',
  description: 'Practical, original guides from exevolv.io on browser privacy and extension safety, Android PDF workflows, studying smarter and publishing apps and extensions.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog - exevolv.io',
    description: 'Practical guides on browser privacy, extension safety, PDF workflows, studying smarter and app publishing.',
    url: 'https://exevolv.io/blog',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

const categorySlug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export default function BlogPage() {
  const posts = getAllPosts()
  const categories = getCategories()
  const featured = posts.filter((p) => p.featured).slice(0, 2)

  return (
    <>
      <section className="relative gradient-bg py-10 md:py-14 overflow-hidden">
        <div className="container-custom relative">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <div className="max-w-3xl">
            <span className="badge-primary mb-4 inline-block">Guides &amp; how-tos</span>
            <h1 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4 leading-[1.1]">
              The exevolv.io Blog
            </h1>
            <p className="text-lg text-dark-600 dark:text-dark-400 leading-relaxed">
              Plain-English guides on browser privacy and extension safety, getting documents into
              PDF on Android, studying more effectively, and publishing apps and extensions. Written by
              the developer behind the exevolv.io products.
            </p>
          </div>

          <nav aria-label="Blog categories" className="mt-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <a
                key={category}
                href={`#${categorySlug(category)}`}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-white/80 dark:bg-dark-800 text-dark-700 dark:text-dark-300 border border-dark-100 dark:border-dark-700 hover:border-primary hover:text-primary transition-colors"
              >
                {category}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white dark:bg-dark-950">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">Start here</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((post) => (
              <article key={post.slug} className="card card-hover p-6 md:p-8 flex flex-col">
                <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true" className="block mb-4">
                  <img src={coverUrl(post.slug)} alt="" width={1200} height={630} loading="lazy" className="w-full h-auto rounded-xl border border-dark-200/70 dark:border-dark-800" />
                </Link>
                <div className="flex items-center gap-3 mb-4 text-sm text-dark-500">
                  <CategoryBadge category={post.category} />
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-3 leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed mb-5 flex-1">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="text-primary-700 dark:text-primary-300 font-medium text-sm inline-flex items-center gap-1">
                  Read the guide <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {categories.map((category) => (
        <section
          key={category}
          id={categorySlug(category)}
          className="py-10 md:py-12 bg-white dark:bg-dark-950 border-t border-dark-100 dark:border-dark-800 scroll-mt-24"
        >
          <div className="container-custom">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-dark-900 dark:text-white mb-6">
              <CategoryIcon category={category} />
              {category}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts
                .filter((p) => p.category === category)
                .map((post) => (
                  <article key={post.slug} className="card card-hover p-6 flex flex-col">
                    <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true" className="block mb-4">
                      <img src={coverUrl(post.slug)} alt="" width={1200} height={630} loading="lazy" className="w-full h-auto rounded-xl border border-dark-200/70 dark:border-dark-800" />
                    </Link>
                    <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-2 leading-snug">
                      <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-dark-500">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formatDate(post.date)}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>
      ))}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'exevolv.io Blog',
            url: 'https://exevolv.io/blog',
            publisher: { '@type': 'Organization', name: 'exevolv.io', url: 'https://exevolv.io' },
            blogPost: posts.map((post) => ({
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.excerpt,
              datePublished: post.date,
              author: { '@type': 'Person', name: post.author },
              url: `https://exevolv.io/blog/${post.slug}`,
            })),
          }),
        }}
      />
    </>
  )
}

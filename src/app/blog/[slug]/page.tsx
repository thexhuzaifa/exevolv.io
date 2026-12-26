import { Metadata } from 'next'
import { pageTitle, shortDescription } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { Clock, ArrowLeft, ArrowRight, Calendar } from 'lucide-react'
import { AUTHOR, blogPosts, getAllPosts, getBlogPostBySlug, coverUrl } from '@/lib/blog'
import { getProductBySlug } from '@/lib/products'
import { markdownToHtml, extractHeadings } from '@/lib/markdown'
import CategoryBadge from '@/components/ui/CategoryBadge'
import ReadingProgress from '@/components/ui/ReadingProgress'

interface BlogPostPageProps {
  params: { slug: string }
}

export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getBlogPostBySlug(params.slug)
  if (!post) return { title: 'Article not found' }

  const url = `https://exevolv.io/blog/${post.slug}`
  return {
    title: pageTitle(post.metaTitle),
    description: shortDescription(post.metaDescription),
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: post.author, url: 'https://exevolv.io/authors/muhammad-huzaifa' }],
    keywords: post.tags,
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: 'article',
      url,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: ['/og-image.png'],
    },
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const all = getAllPosts().filter((p) => p.slug !== post.slug)
  const related = [
    ...all.filter((p) => p.category === post.category),
    ...all.filter((p) => p.category !== post.category),
  ].slice(0, 3)
  const headings = extractHeadings(post.content).filter((h) => h.level === 2)
  const product = post.relatedProduct ? getProductBySlug(post.relatedProduct) : undefined

  return (
    <>
      <ReadingProgress />
      <section className="relative gradient-bg py-10 md:py-14 overflow-hidden">
        <div className="container-custom relative">
          <Breadcrumbs items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-5 text-sm text-dark-500 dark:text-dark-400">
              <CategoryBadge category={post.category} />
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-5 leading-[1.15]">
              {post.title}
            </h1>
            <p className="text-lg md:text-xl text-dark-600 dark:text-dark-400 mb-6 leading-relaxed">{post.excerpt}</p>
            <div className="flex items-center gap-3 text-sm">
              <img
                src="/Assets/MdHuzaifa.png"
                alt={AUTHOR.name}
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover border-2 border-white shadow"
              />
              <div>
                <Link href={AUTHOR.url} className="block font-semibold text-dark-800 dark:text-dark-200 hover:text-primary">
                  {AUTHOR.name}
                </Link>
                <span className="text-dark-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.updated && post.updated !== post.date && (
                    <> · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-white dark:bg-dark-950">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-10">
            <article className="lg:col-span-8 min-w-0">
              <img
                src={coverUrl(post.slug)}
                alt={`Cover image for ${post.title}`}
                width={1200}
                height={630}
                className="w-full h-auto rounded-2xl border border-dark-200/70 dark:border-dark-800 mb-8"
              />
              {headings.length > 2 && (
                <nav aria-label="In this article" className="lg:hidden mb-8 p-5 rounded-xl bg-dark-50 dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
                  <p className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-3">In this article</p>
                  <ol className="space-y-1.5 text-sm list-decimal pl-5">
                    {headings.map((h) => (
                      <li key={h.id}><a href={`#${h.id}`} className="text-dark-700 dark:text-dark-300 hover:text-primary">{h.text}</a></li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="article-content prose max-w-none" dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }} />

              {product && (
                <aside className="mt-10 p-6 rounded-2xl border border-primary-200 dark:border-primary-800 bg-primary-50/50 dark:bg-primary-900/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-300 mb-2">From the same developer</p>
                  <p className="text-dark-700 dark:text-dark-300 text-sm leading-relaxed">
                    <strong className="text-dark-900 dark:text-white">{product.name}</strong>: {product.tagline}.{' '}
                    <Link href={`/products/${product.slug}`} className="text-primary-700 dark:text-primary-300 font-medium underline underline-offset-2">
                      See how it works
                    </Link>
                  </p>
                </aside>
              )}

              <div className="mt-10 pt-6 border-t border-dark-100 dark:border-dark-800 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 text-xs bg-dark-50 dark:bg-dark-800 text-dark-600 dark:text-dark-400 rounded-lg border border-dark-100 dark:border-dark-700">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 p-6 md:p-8 bg-dark-50 dark:bg-dark-900 rounded-2xl border border-dark-100 dark:border-dark-800 flex flex-col sm:flex-row gap-5">
                <img
                  src="/Assets/MdHuzaifa.png"
                  alt={AUTHOR.name}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
                />
                <div>
                  <p className="font-bold text-lg text-dark-900 dark:text-white">About the author</p>
                  <p className="text-sm text-primary-700 dark:text-primary-300 mb-2">{AUTHOR.role}</p>
                  <p className="text-sm text-dark-600 dark:text-dark-400 leading-relaxed">{AUTHOR.bio}</p>
                  <Link href={AUTHOR.url} className="inline-flex items-center gap-1 text-primary-700 dark:text-primary-300 text-sm font-medium mt-3">
                    More about the author <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <p className="mt-6 text-xs text-dark-500 leading-relaxed">
                This article is general information, not professional legal, security or academic advice.
                Software menus and policies change, so check official documentation for the latest details.
                Found an error? <Link href="/contact" className="underline">Tell us</Link> and we will correct it.
              </p>
            </article>

            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                {headings.length > 0 && (
                  <nav aria-label="In this article" className="card p-6">
                    <p className="font-bold text-dark-900 dark:text-white mb-3 text-xs uppercase tracking-wider">In this article</p>
                    <ul className="space-y-1">
                      {headings.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`} className="block text-sm py-1 pl-3 border-l-2 border-dark-200 dark:border-dark-700 text-dark-600 dark:text-dark-400 hover:text-primary hover:border-primary transition-colors">
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
                <Link href="/blog" className="flex items-center gap-2 text-primary-700 dark:text-primary-300 font-medium text-sm">
                  <ArrowLeft className="w-4 h-4" /> All articles
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 md:py-16 bg-dark-50 dark:bg-dark-900">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">Keep reading</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card card-hover p-6 group block">
                  <CategoryBadge category={p.category} className="mb-3" />
                  <h3 className="font-bold text-dark-900 dark:text-white group-hover:text-primary transition-colors mb-2 leading-snug">{p.title}</h3>
                  <p className="text-sm text-dark-600 dark:text-dark-400 line-clamp-2">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.metaDescription,
            image: `https://exevolv.io${coverUrl(post.slug)}`,
            author: { '@type': 'Person', name: post.author, url: 'https://exevolv.io/authors/muhammad-huzaifa' },
            publisher: {
              '@type': 'Organization',
              name: 'exevolv.io',
              url: 'https://exevolv.io',
              logo: { '@type': 'ImageObject', url: 'https://exevolv.io/logo.png' },
            },
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            mainEntityOfPage: { '@type': 'WebPage', '@id': `https://exevolv.io/blog/${post.slug}` },
            keywords: post.tags.join(', '),
            articleSection: post.category,
            wordCount: post.wordCount,
            inLanguage: 'en',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://exevolv.io' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://exevolv.io/blog' },
              { '@type': 'ListItem', position: 3, name: post.title, item: `https://exevolv.io/blog/${post.slug}` },
            ],
          }),
        }}
      />
    </>
  )
}

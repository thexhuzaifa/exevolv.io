import Link from 'next/link'
import type { Metadata } from 'next'
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  BookOpen,
  Star, 
  Globe,
  Lock,
  Rocket,
  CheckCircle,
  ChevronRight,
  Mail
} from 'lucide-react'
import ProductCard from '@/components/ui/ProductCard'
import StatCard from '@/components/ui/StatCard'
import { products } from '@/lib/products'
import { getAllPosts, coverUrl } from '@/lib/blog'
import CategoryBadge from '@/components/ui/CategoryBadge'

const extensionCount = products.filter((p) => p.category !== 'android-app').length
// Home shows six products (two even rows); products with a store listing come first.
const homeProducts = [...products].sort((a, b) => Number(!a.storeUrl) - Number(!b.storeUrl)).slice(0, 6)
const appCount = products.filter((p) => p.category === 'android-app').length

const features = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Privacy first',
    description: 'Each product collects only what its features need. We never sell personal information, and each one has its own privacy policy.',
    href: '/privacy-policy',
    cta: 'Read our privacy policy',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Light and fast',
    description: 'Small builds that stay out of your way and do not slow down your browser or your phone.',
    href: '/products',
    cta: 'See all products',
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: 'Secure by design',
    description: 'Minimal permissions, no remotely loaded code in our extensions, and HTTPS everywhere.',
    href: '/docs',
    cta: 'Read the docs',
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Real support',
    description: 'Questions go straight to the developer who built the product, not to a ticket bot.',
    href: '/contact',
    cta: 'Contact us',
  },
]

const promises = [
  'Installed only from the official Chrome Web Store or Google Play',
  'A guide, FAQ and privacy policy for every product',
  'Free to download, and easy to remove whenever you like',
]

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function HomePage() {
  const posts = getAllPosts()
  const latestPosts = posts.slice(0, 6)
  const stats = [
    { value: String(extensionCount), label: 'Chrome extensions', icon: <Globe className="w-6 h-6" /> },
    { value: String(appCount), label: 'Android apps', icon: <Rocket className="w-6 h-6" /> },
    { value: String(posts.length), label: 'In-depth guides', icon: <BookOpen className="w-6 h-6" /> },
    { value: 'Free', label: 'To download', icon: <Star className="w-6 h-6" /> },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-bg">
        <div className="container-custom relative">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start lg:items-center pt-4 pb-14 md:pt-5 md:pb-16 lg:pt-6 lg:pb-20">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-dark-900/80 backdrop-blur-sm rounded-full shadow-sm mb-6 border border-dark-100 dark:border-dark-800">
                <span className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-sm font-medium text-dark-600 dark:text-dark-400">
                  Chrome extensions, Android apps &amp; practical guides
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-dark-900 dark:text-white mb-6 leading-[1.1]">
                Useful tools that
                <span className="gradient-text block mt-1">respect your privacy</span>
              </h1>

              <p className="text-lg md:text-xl text-dark-600 dark:text-dark-400 mb-8 max-w-2xl mx-auto lg:mx-0">
                exevolv.io builds lightweight browser extensions and Android apps, and publishes
                clear guides on browser safety, PDF workflows and studying smarter.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link href="/products" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
                  Explore Products
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link href="/blog" className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto">
                  Read the Guides
                </Link>
              </div>

              <ul className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-dark-600 dark:text-dark-400">
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary-600" />Free to download</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary-600" />Minimal permissions</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary-600" />Clear privacy policies</li>
              </ul>
            </div>

            {/* Product icon grid */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-200/60 to-transparent dark:from-primary-900/30 rounded-[2rem] rotate-3" />
                <div className="relative bg-white/90 dark:bg-dark-900/90 backdrop-blur rounded-[2rem] shadow-2xl shadow-dark-900/10 border border-dark-100 dark:border-dark-800 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-dark-500 mb-4">Our products</p>
                  <ul className="grid grid-cols-2 gap-3">
                    {products.slice(0, 6).map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/products/${product.slug}`}
                          className="flex items-center gap-3 p-3 rounded-xl border border-dark-100 dark:border-dark-800 hover:border-primary-300 hover:bg-primary-50/60 dark:hover:bg-primary-900/20 transition-colors"
                        >
                          <img src={product.icon} alt="" width={36} height={36} className="w-9 h-9 rounded-lg object-contain flex-shrink-0" />
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-dark-900 dark:text-white leading-snug">{product.name}</span>
                            <span className="block text-xs text-dark-500">{product.category === 'android-app' ? 'Android' : 'Chrome'}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/products" className="mt-4 flex items-center justify-center gap-1 text-sm font-medium text-primary-700 dark:text-primary-300 hover:gap-2 transition-all">
                    See all {products.length} products <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-dark-950 border-y border-dark-100 dark:border-dark-800">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <span className="badge-primary mb-4">Our Products</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white mb-4">
              Built for You
            </h2>
            <p className="text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
              Chrome extensions for privacy, audio, ad blocking and study, plus Android apps for PDFs,
              revision and PUBG trivia. Each one has its own guide, FAQ and privacy policy.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* View All CTA */}
          <div className="text-center mt-12">
            <Link href="/products" className="btn-outline inline-flex items-center gap-2">
              View all {products.length} products
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white dark:bg-dark-950" aria-labelledby="why-heading">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
              <span className="badge-primary mb-4">Why choose us</span>
              <h2 id="why-heading" className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-dark-900 dark:text-white mb-5 leading-tight">
                Quality products you can trust
              </h2>
              <p className="text-lg text-dark-600 dark:text-dark-400 mb-8">
                Every product is built and maintained by the same developer, with the smallest set of
                permissions it needs and a clear privacy policy you can read before installing.
              </p>

              <ul className="space-y-3 mb-8">
                {promises.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-dark-800 dark:text-dark-200">
                    <CheckCircle className="w-5 h-5 mt-0.5 text-primary-700 dark:text-primary-300 flex-shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-4 p-4 rounded-2xl border border-dark-200 dark:border-dark-800 bg-dark-50 dark:bg-dark-900">
                <img src="/Assets/MdHuzaifa.png" alt="" width={48} height={48} className="w-12 h-12 rounded-xl object-cover object-top flex-shrink-0 border border-dark-200 dark:border-dark-700" />
                <div className="min-w-0">
                  <p className="font-semibold text-dark-900 dark:text-white">Built by Muhammad Huzaifa</p>
                  <p className="text-sm text-dark-600 dark:text-dark-400">Android and Chrome extension developer</p>
                </div>
                <Link href="/authors/muhammad-huzaifa" className="ml-auto text-sm font-semibold text-primary-700 dark:text-primary-300 hover:underline underline-offset-4 whitespace-nowrap">
                  Meet the developer
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {features.map((feature, index) => (
                <li key={feature.title} className="group relative flex flex-col p-6 md:p-7 rounded-2xl border border-dark-200 dark:border-dark-800 bg-white dark:bg-dark-900 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center" aria-hidden="true">
                      {feature.icon}
                    </span>
                    <span className="font-display text-3xl font-bold text-dark-200 dark:text-dark-700 tabular-nums" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-dark-600 dark:text-dark-400 mb-5">{feature.description}</p>
                  <Link
                    href={feature.href}
                    className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-700 dark:text-primary-300 hover:gap-2 transition-all"
                  >
                    {feature.cta}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Latest Guides */}
      <section className="section-padding bg-dark-50 dark:bg-dark-900">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <span className="badge-primary mb-4">From the blog</span>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-3">
                Practical Guides
              </h2>
              <p className="text-dark-600 dark:text-dark-400 max-w-2xl">
                Step-by-step help with browser privacy, extensions, PDFs on Android and studying effectively.
              </p>
            </div>
            <Link href="/blog" className="btn-outline inline-flex items-center gap-2 self-start md:self-auto">
              All articles
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <article key={post.slug} className="card card-hover p-6 flex flex-col">
                <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true" className="block mb-4">
                  <img src={coverUrl(post.slug)} alt="" width={1200} height={630} loading="lazy" className="w-full h-auto rounded-xl border border-dark-200/70 dark:border-dark-800" />
                </Link>
                <CategoryBadge category={post.category} className="mb-3 self-start" />
                <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-2 leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm text-dark-600 dark:text-dark-400 leading-relaxed flex-1">{post.excerpt}</p>
                <span className="text-xs text-dark-500 mt-4">{post.readTime}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/10 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/5 rounded-full" />
        </div>

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/80 mb-10">
              Browse the extensions and apps, or get in touch if you need help with your own
              Android app, Chrome extension or Play Console listing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/products" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-primary bg-white rounded-lg hover:bg-dark-50 transition-all duration-200 shadow-lg"
              >
                Browse Products
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-lg hover:bg-white/10 transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

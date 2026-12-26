import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import CategoryBadge from '@/components/ui/CategoryBadge'
import { AUTHOR, getAllPosts } from '@/lib/blog'
import { products } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Muhammad Huzaifa, Author and Developer',
  description: 'Muhammad Huzaifa builds the exevolv.io Chrome extensions and Android apps and writes its guides on browser privacy, PDFs, studying and app publishing.',
  alternates: { canonical: '/authors/muhammad-huzaifa' },
  openGraph: {
    title: 'Muhammad Huzaifa - exevolv.io',
    description: 'Android and Chrome extension developer, and author of the exevolv.io guides.',
    url: 'https://exevolv.io/authors/muhammad-huzaifa',
    type: 'profile',
  },
}

const skills = [
  'Kotlin and Jetpack Compose',
  'Flutter and Dart',
  'Chrome extensions (Manifest V3)',
  'Google Play policy and the Data safety form',
  'AdMob and ad monetization',
  'Firebase and Supabase',
]

const links = [
  { name: 'GitHub', href: 'https://github.com/thexhuzaifa', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/thexhuzaifa', icon: Linkedin },
  { name: 'Email', href: 'mailto:thexhuzaifa@gmail.com', icon: Mail },
]

export default function AuthorPage() {
  const posts = getAllPosts()

  return (
    <>
      <section className="gradient-bg py-10 md:py-14">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'About', href: '/about' }, { label: AUTHOR.name }]} />
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8 max-w-4xl">
            <img
              src="/Assets/MdHuzaifa.png"
              alt={AUTHOR.name}
              width={128}
              height={128}
              className="w-28 h-28 md:w-32 md:h-32 rounded-3xl object-cover object-top border border-dark-200 dark:border-dark-800 bg-white"
            />
            <div>
              <p className="text-sm font-semibold text-primary-700 dark:text-primary-300 mb-1">{AUTHOR.role}</p>
              <h1 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white mb-3 leading-[1.1]">{AUTHOR.name}</h1>
              <p className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl">{AUTHOR.bio}</p>
              <ul className="flex flex-wrap gap-3 mt-5">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer me' : undefined}
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl border border-dark-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-sm font-semibold text-dark-800 dark:text-dark-100 hover:border-primary-700 dark:hover:border-primary-300 transition-colors"
                    >
                      <link.icon className="w-4 h-4" aria-hidden="true" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-dark-900 dark:text-white mb-4">What he works on</h2>
              <ul className="space-y-2">
                {skills.map((skill) => (
                  <li key={skill} className="flex gap-2 text-dark-700 dark:text-dark-300">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-700 dark:bg-primary-300 flex-shrink-0" aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-dark-900 dark:text-white mb-4">Products he built</h2>
              <ul className="space-y-2">
                {products.map((product) => (
                  <li key={product.id}>
                    <Link href={`/products/${product.slug}`} className="text-primary-700 dark:text-primary-300 font-medium hover:underline underline-offset-4">
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-800">
              <h2 className="text-base font-bold text-dark-900 dark:text-white mb-2">How the guides are written</h2>
              <p className="text-sm text-dark-600 dark:text-dark-400 mb-3">
                Sources, corrections and how updates work are explained in the editorial policy.
              </p>
              <Link href="/editorial-policy" className="text-sm font-semibold text-primary-700 dark:text-primary-300 inline-flex items-center gap-1">
                Read the editorial policy <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-6">
              Articles by {AUTHOR.name} <span className="text-dark-500 font-normal text-lg">({posts.length})</span>
            </h2>
            <ul className="divide-y divide-dark-200 dark:divide-dark-800 border-y border-dark-200 dark:border-dark-800">
              {posts.map((post) => (
                <li key={post.slug} className="py-5">
                  <CategoryBadge category={post.category} className="mb-2" />
                  <h3 className="text-lg font-bold text-dark-900 dark:text-white leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-dark-600 dark:text-dark-400 mt-1">{post.excerpt}</p>
                  <p className="text-xs text-dark-500 mt-2">{post.readTime}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            mainEntity: {
              '@type': 'Person',
              name: AUTHOR.name,
              jobTitle: 'Android and Chrome extension developer',
              url: 'https://exevolv.io/authors/muhammad-huzaifa',
              image: 'https://exevolv.io/Assets/MdHuzaifa.png',
              worksFor: { '@type': 'Organization', name: 'exevolv.io', url: 'https://exevolv.io' },
              sameAs: ['https://github.com/thexhuzaifa', 'https://www.linkedin.com/in/thexhuzaifa'],
            },
          }),
        }}
      />
    </>
  )
}

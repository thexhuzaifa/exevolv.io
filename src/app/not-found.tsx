import Link from 'next/link'
import type { Metadata } from 'next'
import { Home, BookOpen, Package, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

const links = [
  { href: '/products', label: 'Products', description: 'Chrome extensions and Android apps', icon: Package },
  { href: '/blog', label: 'Guides', description: 'Privacy, PDF and study how-tos', icon: BookOpen },
  { href: '/contact', label: 'Contact', description: 'Tell us which link was broken', icon: Mail },
]

export default function NotFound() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-7xl md:text-8xl font-bold gradient-text font-display mb-4">404</p>
          <h1 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">Page not found</h1>
          <p className="text-dark-600 dark:text-dark-400 mb-8">
            The page you were looking for has moved or no longer exists. These pages might help instead.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
            {links.map(({ href, label, description, icon: Icon }) => (
              <Link key={href} href={href} className="card card-hover p-5 block">
                <Icon className="w-6 h-6 text-primary-700 dark:text-primary-300 mb-3" />
                <span className="block font-semibold text-dark-900 dark:text-white">{label}</span>
                <span className="block text-sm text-dark-500">{description}</span>
              </Link>
            ))}
          </div>
          <Link href="/" className="btn-primary">
            <Home className="w-5 h-5 mr-2" />
            Go to the homepage
          </Link>
        </div>
      </div>
    </section>
  )
}

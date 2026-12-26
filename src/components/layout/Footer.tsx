import Link from 'next/link'
import { Github, Linkedin, Mail } from 'lucide-react'
import CookieSettingsButton from '@/components/layout/CookieSettingsButton'

const footerLinks = {
  products: [
    { name: 'ProxyConnector Pro', href: '/products/proxyconnectorpro' },
    { name: 'QuizMaster AI', href: '/products/quizmaster-ai' },
    { name: 'Pulser Pro', href: '/products/pulser-pro' },
    { name: 'ZeroAds', href: '/products/zeroadsblocker' },
    { name: '1Click PDF Maker', href: '/products/oneclickpdfmaker' },
    { name: 'UC Max', href: '/products/uc-max' },
    { name: 'All Products', href: '/products' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Author', href: '/authors/muhammad-huzaifa' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ],
  resources: [
    { name: 'Blog & Guides', href: '/blog' },
    { name: 'Documentation', href: '/docs' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Site Map', href: '/site-map' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'Cookie Policy', href: '/cookie-policy' },
    { name: 'Refund Policy', href: '/refund-policy' },
    { name: 'Editorial Policy', href: '/editorial-policy' },
    { name: 'Disclaimer', href: '/disclaimer' },
    { name: 'DMCA Policy', href: '/dmca' },
  ],
}

const socialLinks = [
  { name: 'GitHub', icon: Github, href: 'https://github.com/thexhuzaifa' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/thexhuzaifa' },
  { name: 'Email', icon: Mail, href: 'mailto:thexhuzaifa@gmail.com' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center mb-4 group bg-white rounded-xl px-3 py-2" aria-label="exevolv.io home">
              <img 
                src="/Assets/logo.png" 
                alt="exevolv.io logo" 
                width={160}
                height={40}
                loading="lazy"
                className="h-8 w-auto object-contain transition-transform group-hover:scale-105" 
              />
            </Link>
            <p className="text-dark-400 text-sm mb-6 max-w-xs">
              Privacy-focused Chrome extensions and Android apps, plus practical guides on browser
              safety, PDFs and studying smarter. Built in Faisalabad, Pakistan.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-dark-400 hover:text-primary hover:bg-dark-700 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-dark-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-dark-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-dark-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-dark-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-dark-700">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-dark-500">
              © {new Date().getFullYear()} exevolv.io. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-dark-500">
              <Link href="/privacy-policy" className="hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link href="/terms-of-service" className="hover:text-primary transition-colors">
                Terms
              </Link>
              <Link href="/cookie-policy" className="hover:text-primary transition-colors">
                Cookies
              </Link>
              <CookieSettingsButton />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CookieConsent from '@/components/layout/CookieConsent'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })
const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700'], display: 'swap', variable: '--font-poppins' })

export const viewport: Viewport = {
  themeColor: '#00C853',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://exevolv.io'),
  title: {
    default: 'exevolv.io - Innovative Browser Extensions & Apps',
    template: '%s | exevolv.io'
  },
  description: 'exevolv.io builds privacy-focused Chrome extensions and Android apps, and publishes practical guides on browser privacy, extension safety, PDF workflows and studying smarter.',
  keywords: ['browser extensions', 'chrome extensions', 'android apps', 'browser privacy', 'extension security', 'pdf tools', 'study tips', 'productivity tools'],
  authors: [{ name: 'Muhammad Huzaifa', url: 'https://exevolv.io/about' }],
  creator: 'Muhammad Huzaifa',

  publisher: 'exevolv.io',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://exevolv.io',
    siteName: 'exevolv.io',
    title: 'exevolv.io - Innovative Browser Extensions & Apps',
    description: 'Privacy-focused Chrome extensions, Android apps and practical guides from exevolv.io.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'exevolv.io - Innovative Browser Extensions & Apps',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'exevolv.io - Innovative Browser Extensions & Apps',
    description: 'Privacy-focused Chrome extensions, Android apps and practical guides from exevolv.io.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'q5fHhQyhTBB21tgAnEurKxloggJinzmdORzM6R8NmPI',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content="ca-pub-8994420696207686" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        {/* Apply the saved theme before paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if (localStorage.getItem('theme') === 'dark') document.documentElement.classList.add('dark') } catch (e) {}`,
          }}
        />
        {/* Google Consent Mode v2: everything off until the visitor chooses in the cookie banner */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              var c = null;
              try { c = localStorage.getItem('cookie-consent'); } catch (e) {}
              var g = c === 'all' ? 'granted' : 'denied';
              gtag('consent', 'default', {
                ad_storage: g,
                ad_user_data: g,
                ad_personalization: g,
                analytics_storage: g,
                functionality_storage: 'granted',
                security_storage: 'granted',
                wait_for_update: 500
              });
            `
          }}
        />
        {/* Schema.org Organization markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'exevolv.io',
              url: 'https://exevolv.io',
              logo: 'https://exevolv.io/logo.png',
              founder: {
                '@type': 'Person',
                name: 'Muhammad Huzaifa',
                url: 'https://exevolv.io/about'
              },
              sameAs: [
                'https://github.com/thexhuzaifa',
                'https://www.linkedin.com/in/thexhuzaifa'
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'huzaifa@exevolv.io',
                contactType: 'customer support'
              }
            })
          }}
        />
      </head>
      <body className="min-h-screen bg-white dark:bg-dark-950">
        <Navbar />
        <main className="pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
        <CookieConsent />
        {/* Google Analytics (respects the consent defaults set in <head>) */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-3LH93Q9P11" strategy="afterInteractive" />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3LH93Q9P11', { anonymize_ip: true });
          `}
        </Script>
      </body>
    </html>
  )
}

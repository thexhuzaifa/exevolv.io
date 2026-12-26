import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers about exevolv.io products: installing our Chrome extensions and Android apps, privacy, permissions, pricing and how to get support.',
  alternates: { canonical: '/faqs' },
  openGraph: {
    title: 'Frequently Asked Questions - exevolv.io',
    description: 'Answers about installing exevolv.io extensions and apps, privacy, permissions and support.',
    url: 'https://exevolv.io/faqs',
  },
}

export default function FaqsLayout({ children }: { children: React.ReactNode }) {
  return children
}

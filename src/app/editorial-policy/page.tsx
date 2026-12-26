import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description: 'How exevolv.io writes, checks, updates and corrects its guides, how we handle our own products in articles, and how to report a mistake.',
  alternates: { canonical: '/editorial-policy' },
  openGraph: {
    title: 'Editorial Policy - exevolv.io',
    description: 'How exevolv.io writes, checks, updates and corrects its guides.',
    url: 'https://exevolv.io/editorial-policy',
  },
}

export default function EditorialPolicyPage() {
  return (
    <>
      <section className="gradient-bg py-10 md:py-14">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Editorial Policy' }]} />
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4 leading-[1.1]">Editorial Policy</h1>
            <p className="text-lg text-dark-600 dark:text-dark-400">
              What you can expect from the guides on exevolv.io, and what to do if you find a mistake.
              Last updated: December 26, 2026.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <h2>Who writes the guides</h2>
            <p>
              Guides on exevolv.io are published under the name of{' '}
              <Link href="/authors/muhammad-huzaifa">Muhammad Huzaifa</Link>, the developer who builds the
              exevolv.io extensions and apps. He is responsible for what is published and for correcting it.
              We write about subjects we work with every day: Chrome extensions, browser privacy, Android apps,
              Google Play publishing, PDFs and studying.
            </p>

            <h2>What a guide must do</h2>
            <ul>
              <li><strong>Answer a real question.</strong> Each guide starts from a problem people actually have, such as a quiet laptop speaker or a confusing permission warning.</li>
              <li><strong>Give steps you can follow.</strong> Where a setting or menu is involved, we name it and say where to find it.</li>
              <li><strong>Say what it does not know.</strong> Menus and policies change. When a detail may differ on your device or version, the guide says so.</li>
              <li><strong>Stay general.</strong> Guides are general information, not legal, financial, medical or professional security advice.</li>
            </ul>

            <h2>Sources and checking</h2>
            <p>
              We rely first on official documentation, such as Google’s Chrome, Chrome Web Store and Google Play
              help pages and developer policies, and on what we can see and test in the software ourselves.
              Where a guide describes a setting, we describe it as it appears in current versions at the time of
              writing. We may use writing and research tools, including AI tools, while drafting, but the published
              text is our responsibility and is held to the same standard as everything else on the site.
            </p>

            <h2>Our own products in articles</h2>
            <p>
              Some guides mention an exevolv.io extension or app when it is relevant to the topic. When they do,
              the guide still explains how to solve the problem without it, and the product is named as ours.
              We do not accept payment to mention or review other companies’ products, and we do not publish
              sponsored articles.
            </p>

            <h2>Advertising</h2>
            <p>
              exevolv.io may show advertising, for example from Google AdSense, to pay for the site. Advertisers
              have no say in what we write. Ads are kept clearly separate from article text and are never
              disguised as download buttons or navigation. You can read more in our{' '}
              <Link href="/privacy-policy">privacy policy</Link> and <Link href="/cookie-policy">cookie policy</Link>.
            </p>

            <h2>Updates and dates</h2>
            <p>
              Each guide shows the date it was published, and an updated date when we make a change that affects
              its advice. We review guides when the software or policy they describe changes, and we rewrite or
              remove guides that are no longer accurate rather than leaving outdated steps online.
            </p>

            <h2>Corrections</h2>
            <p>
              If you find an error, please <Link href="/contact">contact us</Link> or email{' '}
              <a href="mailto:thexhuzaifa@gmail.com">thexhuzaifa@gmail.com</a> with the page address and what
              is wrong. We check every report. When a correction changes the meaning of a guide, we update the
              article and its updated date.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

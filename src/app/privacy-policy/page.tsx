import { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How exevolv.io collects, uses and protects information on this website, including cookies, Google Analytics and Google advertising.',
  alternates: { canonical: '/privacy-policy' },
}

const LAST_UPDATED = 'December 25, 2026'

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="gradient-bg py-10 md:py-14">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white">Privacy Policy</h1>
            </div>
            <p className="text-dark-600 dark:text-dark-400">Last updated: {LAST_UPDATED}</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <h2>Who we are</h2>
            <p>
              This website, exevolv.io (&quot;exevolv.io&quot;, &quot;we&quot;, &quot;us&quot;), is operated by
              Muhammad Huzaifa, an independent software developer based in Faisalabad, Pakistan. This policy
              explains what information we collect when you visit exevolv.io, how we use it and the choices
              you have.
            </p>
            <p>
              Each of our browser extensions and mobile apps has its own privacy policy, linked from its
              product page (for example, <Link href="/products">see our products</Link>). Those policies
              describe the data each product handles. This page covers the website.
            </p>

            <h2>Information we collect</h2>
            <h3>Information you give us</h3>
            <ul>
              <li><strong>Contact form and email:</strong> your name, email address and the content of your message when you contact us.</li>
              <li><strong>Support requests:</strong> any details you choose to share so we can help, such as your device or browser version.</li>
            </ul>
            <h3>Information collected automatically</h3>
            <ul>
              <li><strong>Server logs:</strong> our hosting provider (Vercel) processes technical data such as IP address, browser type, requested pages and timestamps to deliver and secure the site.</li>
              <li><strong>Analytics:</strong> if you allow analytics cookies, Google Analytics collects information such as pages viewed, approximate location, device and browser type and how you arrived at the site.</li>
              <li><strong>Advertising:</strong> if advertising is shown on this site and you allow advertising cookies, Google and its partners may collect information as described below.</li>
            </ul>

            <h2>How we use information</h2>
            <ul>
              <li>To reply to your messages and provide support.</li>
              <li>To understand which pages are useful and improve the website and our guides.</li>
              <li>To keep the website secure and prevent abuse.</li>
              <li>To show advertising that helps keep our guides free, where applicable.</li>
              <li>To comply with legal obligations.</li>
            </ul>
            <p>We do not sell your personal information.</p>

            <h2>Cookies</h2>
            <p>
              Cookies are small text files stored by your browser. We use essential cookies and local storage
              needed for the site to work (for example, to remember your cookie choice). With your consent we
              also use analytics and advertising cookies. When you first visit, a banner lets you choose
              &quot;Accept All&quot; or &quot;Necessary Only&quot;. You can change your choice at any time using the
              &quot;Cookie settings&quot; link in the footer. More detail is in our{' '}
              <Link href="/cookie-policy">Cookie Policy</Link>.
            </p>
            <p>
              We use Google Consent Mode. Until you accept, Google tags are told not to store analytics or
              advertising cookies.
            </p>

            <h2>Google AdSense and third-party advertising</h2>
            <p>
              This website may display advertisements served by Google AdSense. In connection with advertising:
            </p>
            <ul>
              <li>Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites.</li>
              <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to this site and/or other sites on the Internet.</li>
              <li>
                You may opt out of personalised advertising by visiting Google&apos;s{' '}
                <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Ads Settings</a>. You can also opt out of some third-party vendors&apos; use of cookies for personalised advertising at{' '}
                <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>{' '}
                (US) or{' '}
                <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer">www.youronlinechoices.eu</a>{' '}
                (EU).
              </li>
              <li>
                To learn how Google uses information from sites that use its services, see{' '}
                <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use our services</a>.
              </li>
            </ul>
            <p>
              Ads are labelled and kept separate from our navigation and content. We do not control the
              content of individual ads, and an ad does not mean we endorse the advertiser.
            </p>

            <h2>Google Analytics</h2>
            <p>
              We use Google Analytics to understand how visitors use the site. Google Analytics uses cookies
              and processes data on Google&apos;s servers. IP anonymisation is enabled. You can prevent Google
              Analytics from collecting data by choosing &quot;Necessary Only&quot; in our cookie banner or by
              installing the{' '}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out browser add-on</a>.
            </p>

            <h2>Service providers</h2>
            <p>We rely on a small number of providers to run the website:</p>
            <ul>
              <li><strong>Vercel</strong> for hosting and content delivery.</li>
              <li><strong>Google</strong> for analytics and, where shown, advertising.</li>
              <li><strong>Web3Forms</strong> to deliver messages sent through our contact forms to our inbox.</li>
            </ul>
            <p>These providers process data on our behalf or under their own privacy policies.</p>

            <h2>How long we keep information</h2>
            <p>
              We keep emails and contact-form messages for as long as needed to handle your request and for a
              reasonable period afterwards for our records, and then delete them. Analytics data is kept
              according to the retention setting in our Google Analytics account.
            </p>

            <h2>Your rights and choices</h2>
            <p>Depending on where you live (for example under the GDPR in the EU/UK or the CCPA in California), you may have the right to:</p>
            <ul>
              <li>access the personal information we hold about you,</li>
              <li>ask us to correct or delete it,</li>
              <li>object to or restrict certain processing,</li>
              <li>withdraw consent for cookies at any time,</li>
              <li>receive a copy of your data in a portable format.</li>
            </ul>
            <p>To make a request, email us using the details below. We will respond within a reasonable time and in any case within the period required by applicable law.</p>

            <h2>Children&apos;s privacy</h2>
            <p>
              This website is not directed to children under 13, and we do not knowingly collect personal
              information from them. If you believe a child has sent us personal information, contact us and
              we will delete it.
            </p>

            <h2>Security</h2>
            <p>
              The site is served over HTTPS. We take reasonable measures to protect information, but no method
              of transmission or storage is completely secure.
            </p>

            <h2>International transfers</h2>
            <p>
              Our providers may process data in countries other than your own, including the United States.
              Where required, they use appropriate safeguards such as standard contractual clauses.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The &quot;Last updated&quot; date at the top shows when it
              last changed. Significant changes will be highlighted on this page.
            </p>

            <h2>Contact</h2>
            <p>Questions about this policy or your data:</p>
            <ul>
              <li>Email: <a href="mailto:huzaifa@exevolv.io">huzaifa@exevolv.io</a></li>
              <li>Contact form: <Link href="/contact">exevolv.io/contact</Link></li>
              <li>Location: Faisalabad, Punjab, Pakistan</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

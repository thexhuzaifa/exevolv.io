import { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { Cookie } from 'lucide-react'

export const metadata: Metadata = {
  alternates: { canonical: '/cookie-policy' },
  title: 'Cookie Policy',
  description: 'Cookie policy for exevolv.io. Learn about how we use cookies and similar technologies on our website.',
}

export default function CookiePolicyPage() {
  return (
    <>
      <section className="gradient-bg py-16 md:py-24">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Cookie Policy' }]} />
          
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center">
                <Cookie className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white">
                Cookie Policy
              </h1>
            </div>
            <p className="text-dark-600 dark:text-dark-400">
              Last updated: December 25, 2026
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-dark-950">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <h2>What Are Cookies?</h2>
            <p>
              Cookies are small text files that are stored on your device when you visit a website. 
              They are widely used to make websites work more efficiently and provide information 
              to website owners.
            </p>

            <h2>How We Use Cookies</h2>
            <p>We use cookies on exevolv.io for the following purposes:</p>
            
            <h3>Essential Cookies</h3>
            <p>
              These cookies are necessary for the website to function properly. They enable basic 
              features like page navigation and access to secure areas. The website cannot function 
              properly without these cookies.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Cookie</th>
                  <th>Purpose</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>cookie-consent (local storage)</td>
                  <td>Remembers whether you chose &quot;Accept All&quot; or &quot;Necessary Only&quot;</td>
                  <td>Until you clear it or use &quot;Cookie settings&quot;</td>
                </tr>
              </tbody>
            </table>

            <h3>Analytics Cookies</h3>
            <p>
              These cookies help us understand how visitors interact with our website by collecting 
              and reporting information anonymously.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Cookie</th>
                  <th>Purpose</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>_ga</td>
                  <td>Google Analytics - distinguishes users</td>
                  <td>2 years</td>
                </tr>
                <tr>
                  <td>_gid</td>
                  <td>Google Analytics - distinguishes users</td>
                  <td>24 hours</td>
                </tr>
              </tbody>
            </table>

            <p>Analytics cookies are only set if you choose &quot;Accept All&quot;.</p>

            <h3>Advertising Cookies</h3>
            <p>
              If this site shows ads served by Google AdSense, Google and its partners may use cookies such as
              <code>__gads</code>, <code>__gpi</code>, <code>IDE</code> and similar identifiers to serve ads, limit
              how often you see an ad, measure ad performance and, where you allow it, show personalised ads based on
              your visits to this and other websites. These cookies are only used for personalised advertising
              if you choose &quot;Accept All&quot;. You can manage personalised ads in Google&apos;s{' '}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Ads Settings</a>{' '}
              and learn more in{' '}
              <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">How Google uses cookies in advertising</a>.
            </p>

            <h2>Third-Party Cookies</h2>
            <p>
              Some cookies are placed by third-party services that appear on our pages. We do not 
              control these cookies. Third parties we may work with include:
            </p>
            <ul>
              <li>Google Analytics (analytics)</li>
              <li>Google AdSense and its advertising partners (advertising, where shown)</li>
            </ul>

            <h2>Managing Cookies</h2>
            <p>
              You can control and manage cookies in various ways:
            </p>
            
            <h3>Browser Settings</h3>
            <p>
              Most browsers allow you to refuse or accept cookies, delete existing cookies, or 
              receive notification before a cookie is set. Here's how to manage cookies in popular browsers:
            </p>
            <ul>
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener">Mozilla Firefox</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener">Microsoft Edge</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener">Safari</a></li>
            </ul>

            <h3>Our Cookie Consent Tool</h3>
            <p>
              When you first visit our website, you&apos;ll see a cookie banner. You can accept all cookies or
              only necessary ones. We use Google Consent Mode, so Google tags do not store analytics or
              advertising cookies until you accept. You can change your choice at any time with the
              &quot;Cookie settings&quot; link at the bottom of every page.
            </p>

            <h2>Impact of Disabling Cookies</h2>
            <p>
              If you choose to disable cookies, some features of our website may not function properly. 
              Essential cookies cannot be disabled as they are required for the website to work.
            </p>

            <h2>Updates to This Policy</h2>
            <p>
              We may update this Cookie Policy from time to time. We will post the updated policy 
              on this page and update the "Last updated" date.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about our use of cookies, please contact us:
            </p>
            <ul>
              <li>Email: <a href="mailto:huzaifa@exevolv.io">huzaifa@exevolv.io</a></li>
              <li>Website: <Link href="/contact">exevolv.io/contact</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

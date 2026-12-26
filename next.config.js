/** @type {import('next').NextConfig} */

// Old article and tool URLs that no longer exist. Each one points to the closest
// current page so visitors and search engines do not land on a 404.
const oldBlogRedirects = {
  'understanding-webrtc-leaks': '/blog/what-is-a-webrtc-leak',
  'what-is-a-proxy-server-how-it-works': '/blog/proxy-vs-vpn-what-each-hides',
  'how-to-choose-the-best-vpn-in-2026': '/blog/proxy-vs-vpn-what-each-hides',
  'complete-guide-to-browser-extension-security': '/blog/check-chrome-extension-permissions-before-installing',
  'how-to-protect-your-online-privacy': '/blog/browser-privacy-checkup',
  'chrome-vs-firefox-which-browser-is-more-private': '/blog/browser-privacy-checkup',
  'understanding-internet-cookies-complete-guide': '/blog/browser-privacy-checkup',
  'what-is-dns-and-why-it-matters-for-privacy': '/blog/browser-privacy-checkup',
  'how-to-boost-browser-audio-quality': '/blog/laptop-volume-too-low-in-chrome',
  'why-online-ads-slow-down-your-browser': '/blog/how-ad-blockers-work-manifest-v3',
  'complete-guide-to-ad-blockers-2026': '/blog/how-ad-blockers-work-manifest-v3',
  'manifest-v3-future-of-browser-extensions': '/blog/publishing-a-chrome-extension-manifest-v3-checklist',
  'how-browser-extensions-make-money': '/blog/publishing-a-chrome-extension-manifest-v3-checklist',
  'how-ai-is-transforming-education': '/blog/use-ai-to-study-without-cheating-yourself',
  'board-exam-preparation-tips-pakistani-students': '/blog/active-recall-practice-questions',
  'best-study-apps-for-pakistani-students-2026': '/blog/active-recall-practice-questions',
  'digital-literacy-guide-for-students': '/blog/use-ai-to-study-without-cheating-yourself',
  'essential-chrome-extensions-for-students': '/blog/use-ai-to-study-without-cheating-yourself',
  'how-to-speed-up-your-browser-performance': '/blog/browser-privacy-checkup',
  'remote-work-productivity-tools-and-tips': '/blog',
}

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'play-lh.googleusercontent.com',
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async redirects() {
    return [
      ...Object.entries(oldBlogRedirects).map(([slug, destination]) => ({
        source: `/blog/${slug}`,
        destination,
        permanent: true,
      })),
      { source: '/youtube-downloader', destination: '/', permanent: true },
      { source: '/youtube-downloader/:path*', destination: '/', permanent: true },
      { source: '/ip-finder', destination: '/blog/what-is-a-webrtc-leak', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/terms', destination: '/terms-of-service', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
    ]
  },
}

module.exports = nextConfig

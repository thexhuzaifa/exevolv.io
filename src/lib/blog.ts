import fs from 'fs'
import path from 'path'
import { countWords } from './markdown'

export interface BlogPost {
  id: number
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  updated?: string
  featured: boolean
  metaTitle: string
  metaDescription: string
  tags: string[]
  /** slug of a related exevolv.io product, shown as a soft link under the article */
  relatedProduct?: string
}

export interface BlogPostWithContent extends BlogPost {
  content: string
  readTime: string
  wordCount: number
}

export const AUTHOR = {
  name: 'Muhammad Huzaifa',
  role: 'Founder & developer, exevolv.io',
  bio: 'Muhammad Huzaifa is an Android and Chrome extension developer from Faisalabad, Pakistan. He builds the exevolv.io apps and extensions and works with clients on Play Console policy, app monetization and Manifest V3 extensions.',
  url: '/authors/muhammad-huzaifa',
}

const DATE = '2026-12-25'

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'check-chrome-extension-permissions-before-installing',
    title: 'How to Check a Chrome Extension’s Permissions Before You Install It',
    excerpt: 'Extensions can read pages, change downloads and see your browsing history. Here is how to read the permission warning, what each common permission really means, and when to say no.',
    category: 'Privacy & Security',
    author: AUTHOR.name,
    date: DATE,
    featured: true,
    metaTitle: 'How to Check Chrome Extension Permissions Before Installing',
    metaDescription: 'A practical guide to reading Chrome extension permission warnings, spotting risky requests and limiting site access after you install.',
    tags: ['chrome extensions', 'permissions', 'browser security'],
  },
  {
    id: 2,
    slug: 'what-is-a-webrtc-leak',
    title: 'What Is a WebRTC Leak, and How Do You Test for One?',
    excerpt: 'A proxy or VPN can hide your IP address from websites, yet WebRTC can still reveal it. This guide explains why it happens, how to test for it in two minutes and how to fix it.',
    category: 'Privacy & Security',
    author: AUTHOR.name,
    date: DATE,
    featured: true,
    metaTitle: 'What Is a WebRTC Leak? How to Test and Fix It in Chrome',
    metaDescription: 'Learn what a WebRTC IP leak is, why proxies and VPNs do not always stop it, how to test your browser and the settings that fix it.',
    tags: ['webrtc', 'ip leak', 'proxy', 'privacy'],
    relatedProduct: 'proxyconnectorpro',
  },
  {
    id: 3,
    slug: 'proxy-vs-vpn-what-each-hides',
    title: 'Proxy vs VPN: What Each One Actually Hides',
    excerpt: 'Proxies and VPNs both change the IP address websites see, but they protect very different things. A plain-English comparison with examples of when each one is the right tool.',
    category: 'Privacy & Security',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'Proxy vs VPN: Differences, Use Cases and What Each Hides',
    metaDescription: 'A clear comparison of browser proxies and VPNs: encryption, scope, speed, cost and the situations where each one makes sense.',
    tags: ['proxy', 'vpn', 'privacy', 'networking'],
    relatedProduct: 'proxyconnectorpro',
  },
  {
    id: 4,
    slug: 'time-zone-mismatch-proxy',
    title: 'Why Your Time Zone Can Give Away Your Location When You Use a Proxy',
    excerpt: 'Changing your IP address is only part of the picture. Your browser also reports a time zone and language, and a mismatch is easy for websites to notice.',
    category: 'Privacy & Security',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'Time Zone Mismatch: How It Reveals Your Location Behind a Proxy',
    metaDescription: 'How websites read your browser time zone and language, why a mismatch with your proxy IP stands out, and how to keep them consistent.',
    tags: ['proxy', 'time zone', 'browser fingerprinting'],
    relatedProduct: 'proxyconnectorpro',
  },
  {
    id: 5,
    slug: 'how-ad-blockers-work-manifest-v3',
    title: 'How Ad Blockers Work in Chrome After Manifest V3',
    excerpt: 'Chrome changed the rules for extensions with Manifest V3. Here is how modern ad blockers filter requests and hide page elements, what got harder, and how to support sites you value.',
    category: 'Browser Extensions',
    author: AUTHOR.name,
    date: DATE,
    featured: true,
    metaTitle: 'How Ad Blockers Work in Chrome After Manifest V3',
    metaDescription: 'An explainer on declarativeNetRequest, cosmetic filtering and the trade-offs of ad blocking under Chrome Manifest V3.',
    tags: ['ad blocker', 'manifest v3', 'chrome extensions'],
    relatedProduct: 'zeroadsblocker',
  },
  {
    id: 6,
    slug: 'browser-privacy-checkup',
    title: 'A 15-Minute Browser Privacy Checkup for Chrome',
    excerpt: 'Six settings and habits that make a real difference to your privacy in Chrome, in the order worth doing them. No paid tools required.',
    category: 'Privacy & Security',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'Chrome Privacy Checkup: 15-Minute Step-by-Step Guide',
    metaDescription: 'A step-by-step Chrome privacy checkup covering Safety Check, cookies, site permissions, extensions, passwords and sync.',
    tags: ['chrome', 'privacy settings', 'security checkup'],
  },
  {
    id: 7,
    slug: 'laptop-volume-too-low-in-chrome',
    title: 'Laptop Volume Too Low in Chrome? 9 Fixes to Try First',
    excerpt: 'Quiet video calls and tutorials are usually caused by a setting, not your speakers. Work through these fixes before you reach for a sound booster, and protect your hearing when you do.',
    category: 'How-To Guides',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'Laptop Volume Too Low in Chrome? 9 Fixes That Work',
    metaDescription: 'Fix quiet audio in Chrome on Windows and Mac: tab mute, site settings, enhancements, Bluetooth, drivers and safe use of sound boosters.',
    tags: ['audio', 'chrome', 'volume', 'troubleshooting'],
    relatedProduct: 'pulser-pro',
  },
  {
    id: 8,
    slug: 'convert-word-excel-powerpoint-to-pdf-on-android',
    title: 'How to Convert Word, Excel and PowerPoint Files to PDF on Android',
    excerpt: 'Three reliable ways to turn Office documents into PDFs on your phone, how to keep fonts and layout intact, and what to check before you send the file.',
    category: 'Android & PDF',
    author: AUTHOR.name,
    date: DATE,
    featured: true,
    metaTitle: 'Convert Word, Excel and PowerPoint to PDF on Android',
    metaDescription: 'Step-by-step ways to convert DOCX, XLSX and PPTX files to PDF on Android, keep formatting intact and check the result before sharing.',
    tags: ['pdf', 'android', 'office documents'],
    relatedProduct: 'oneclickpdfmaker',
  },
  {
    id: 9,
    slug: 'scan-documents-with-your-phone',
    title: 'How to Scan Documents With Your Phone So They Look Professional',
    excerpt: 'Lighting, angle, background and file settings matter more than the app. A short guide to phone scans that are sharp, readable and small enough to email.',
    category: 'Android & PDF',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'How to Scan Documents With Your Phone (Clear, Small PDFs)',
    metaDescription: 'Practical tips for phone document scanning: lighting, angles, backgrounds, filters, resolution and keeping PDF file size small.',
    tags: ['document scanning', 'pdf', 'android'],
    relatedProduct: 'oneclickpdfmaker',
  },
  {
    id: 10,
    slug: 'use-ai-to-study-without-cheating-yourself',
    title: 'How to Use AI to Study Without Cheating Yourself',
    excerpt: 'AI tools can explain almost any question, which makes it easy to feel productive while learning very little. Here is a study routine that uses AI to build understanding instead of replacing it.',
    category: 'Study Smarter',
    author: AUTHOR.name,
    date: DATE,
    featured: true,
    metaTitle: 'How to Use AI for Studying the Right Way',
    metaDescription: 'A practical routine for using AI as a tutor: attempt first, ask for explanations, check answers, and respect your school’s academic integrity rules.',
    tags: ['ai', 'studying', 'academic integrity'],
    relatedProduct: 'quizmaster-ai',
  },
  {
    id: 11,
    slug: 'active-recall-practice-questions',
    title: 'Active Recall and Practice Questions: The Study Method That Works',
    excerpt: 'Rereading notes feels productive but fades fast. Retrieval practice and spaced repetition are two of the best-supported study techniques. Here is how to use them with any subject.',
    category: 'Study Smarter',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'Active Recall and Spaced Repetition: A Practical Guide',
    metaDescription: 'How to use active recall, practice questions and spaced repetition to remember more with less study time, with a weekly plan.',
    tags: ['active recall', 'spaced repetition', 'study tips'],
    relatedProduct: 'quizmaster-ai-android',
  },
  {
    id: 12,
    slug: 'multiple-choice-question-strategies',
    title: 'How to Answer Multiple-Choice Questions: 10 Strategies That Help',
    excerpt: 'Good MCQ technique will not replace knowing the material, but it stops you losing marks you should have earned. Ten habits for reading, eliminating and checking answers.',
    category: 'Study Smarter',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'Multiple-Choice Question Strategies: 10 Tips for Exams',
    metaDescription: 'Ten practical strategies for multiple-choice exams: reading the stem, eliminating options, handling “all of the above”, time management and review.',
    tags: ['mcq', 'exam tips', 'test taking'],
  },
  {
    id: 13,
    slug: 'publishing-a-chrome-extension-manifest-v3-checklist',
    title: 'Publishing a Chrome Extension on Manifest V3: A Developer Checklist',
    excerpt: 'The Chrome Web Store review is stricter than it used to be. A checklist covering single purpose, permissions, remote code, privacy disclosures and listing assets.',
    category: 'Developer Notes',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'Chrome Web Store Manifest V3 Publishing Checklist',
    metaDescription: 'A practical checklist for publishing a Manifest V3 extension: single purpose, minimal permissions, no remote code, privacy fields and store listing.',
    tags: ['manifest v3', 'chrome web store', 'extension development'],
  },
  {
    id: 14,
    slug: 'google-play-data-safety-form-guide',
    title: 'Google Play’s Data Safety Form: A Plain-English Guide for Indie Developers',
    excerpt: 'The Data safety section is where many first-time Android developers get rejected or flagged. What the form asks, how SDKs affect your answers, and how to keep it matched to your privacy policy.',
    category: 'Developer Notes',
    author: AUTHOR.name,
    date: DATE,
    featured: false,
    metaTitle: 'Google Play Data Safety Form Explained for Developers',
    metaDescription: 'How to fill in Google Play’s Data safety form correctly: collected vs shared data, SDKs, encryption, deletion requests and privacy policy alignment.',
    tags: ['google play', 'data safety', 'android development', 'privacy policy'],
  },
  {
    id: 15,
    slug: 'spot-fake-copycat-chrome-extensions',
    title: 'How to Spot a Fake or Copycat Chrome Extension',
    excerpt: 'Lookalike extensions borrow the name and icon of popular tools to collect data or inject ads. Five quick checks on the store listing filter out nearly all of them.',
    category: 'Browser Extensions',
    author: AUTHOR.name,
    date: '2026-12-26',
    featured: false,
    metaTitle: 'How to Spot a Fake or Copycat Chrome Extension',
    metaDescription: 'Five checks that expose lookalike Chrome extensions: the developer line, users and reviews, permissions, privacy practices and signs of a fake already installed.',
    tags: ['chrome extensions', 'browser security', 'chrome web store'],
  },
  {
    id: 16,
    slug: 'delete-account-and-data-from-android-app',
    title: 'How to Delete Your Account and Data From an Android App',
    excerpt: 'Uninstalling an app does not delete your account. Here is where to find the delete option, how to use the web deletion link on Google Play, and what to clean up afterwards.',
    category: 'How-To Guides',
    author: AUTHOR.name,
    date: '2026-12-26',
    featured: false,
    metaTitle: 'How to Delete Your Account and Data From an Android App',
    metaDescription: 'Uninstalling is not deleting. Find an app’s delete-account option, use the Google Play web deletion link, email the developer and cancel subscriptions.',
    tags: ['android', 'privacy', 'google play', 'data deletion'],
  },
]

/** Original cover image for an article, written by scripts/make-covers.mjs */
export const coverUrl = (slug: string) => `/blog/covers/${slug}.svg`

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content', 'blog')

function readContent(slug: string): string {
  return fs.readFileSync(path.join(CONTENT_DIR, `${slug}.md`), 'utf8')
}

function withContent(post: BlogPost): BlogPostWithContent {
  const content = readContent(post.slug)
  const wordCount = countWords(content)
  return {
    ...post,
    content,
    wordCount,
    readTime: `${Math.max(1, Math.round(wordCount / 220))} min read`,
  }
}

export function getAllPosts(): BlogPostWithContent[] {
  return blogPosts.map(withContent)
}

export function getBlogPostBySlug(slug: string): BlogPostWithContent | undefined {
  const post = blogPosts.find((p) => p.slug === slug)
  return post ? withContent(post) : undefined
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category)
}

export function getCategories(): string[] {
  return Array.from(new Set(blogPosts.map((p) => p.category)))
}

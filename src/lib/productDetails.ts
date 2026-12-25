// Long-form, product-specific copy for each product page.
// Kept separate from products.ts so client components that import products stay small.

export interface ProductDetails {
  overview: string[]
  goodFor: string[]
  steps: { title: string; description: string }[]
  notice?: { title: string; text: string }
  relatedPosts: string[]
}

export const productDetails: Record<string, ProductDetails> = {
  proxyconnectorpro: {
    overview: [
      'ProxyConnector Pro is a Chrome extension for people who work with proxies every day: developers testing localized pages, QA teams checking regional content and privacy-minded users who want websites to see a different IP address. It keeps your proxy list in one place and lets you connect, switch or disconnect from the toolbar.',
      'A browser proxy on its own can still expose your real IP address through WebRTC, and a time zone that does not match the proxy location is easy for websites to notice. ProxyConnector Pro includes WebRTC leak protection and can match the reported time zone to the proxy, so your setup is consistent.',
      'Proxy settings apply to the browser only. Other apps on your computer keep using your normal connection, which is often exactly what you want when testing.',
    ],
    goodFor: [
      'Checking how a site looks from another country',
      'Switching between several proxies without opening Chrome settings',
      'Reducing WebRTC IP leaks while a proxy is active',
      'Keeping browser time zone consistent with the proxy location',
    ],
    steps: [
      { title: 'Install from the Chrome Web Store', description: 'Add the extension to Chrome and pin it to the toolbar so it is one click away.' },
      { title: 'Add your proxy details', description: 'Enter the host, port and, if your provider requires it, the username and password for each proxy you use.' },
      { title: 'Connect and verify', description: 'Choose a proxy and connect, then open an IP and WebRTC test page to confirm that only the proxy address is visible.' },
      { title: 'Switch or disconnect any time', description: 'Change proxies from the popup, or disconnect to return to your normal connection.' },
    ],
    notice: {
      title: 'Use proxies responsibly',
      text: 'Follow the terms of the websites and services you use and the laws where you live. ProxyConnector Pro does not provide proxy servers; you connect to proxies from a provider you choose.',
    },
    relatedPosts: ['what-is-a-webrtc-leak', 'proxy-vs-vpn-what-each-hides', 'time-zone-mismatch-proxy'],
  },
  'uc-max': {
    overview: [
      'UC Max is an Android rewards app for PUBG Mobile fans. You collect points by answering PUBG trivia, completing simple tasks and taking part in surveys, and you can redeem points for the rewards offered in the app once you reach the required balance.',
      'Reward availability and point costs are set in the app and can change. The app explains the conditions for each reward before you redeem it, and the privacy policy and account deletion pages below explain what data the app uses and how to remove your account.',
    ],
    goodFor: [
      'PUBG Mobile players who enjoy trivia',
      'Collecting reward points in short daily sessions',
    ],
    steps: [
      { title: 'Install the app', description: 'Install UC Max on your Android phone. If you cannot find it in your country, contact us for availability.' },
      { title: 'Create your account', description: 'Sign in so your points are saved to your account.' },
      { title: 'Play quizzes and tasks', description: 'Answer PUBG trivia and complete the tasks shown in the app to collect points.' },
      { title: 'Redeem when eligible', description: 'When you reach the required points, choose a reward and follow the redemption steps in the app.' },
    ],
    notice: {
      title: 'Independent app',
      text: 'UC Max is not affiliated with, endorsed by or sponsored by KRAFTON, Tencent or PUBG Mobile. PUBG and UC are trademarks of their respective owners. Rewards are subject to availability and the app terms.',
    },
    relatedPosts: [],
  },
  'quizmaster-ai': {
    overview: [
      'QuizMaster AI is a Chrome extension for self-study. When you are working through practice questions online, it can read a question from your screen, suggest an answer and explain the reasoning step by step, so you understand the method behind it.',
      'The most effective way to use it is to attempt a question yourself first, then use the explanation to check your thinking and fill gaps. AI can be wrong, so compare important answers with your textbook or teacher.',
      'QuizMaster AI is designed for practice, revision and homework help where it is allowed. Using it, or any outside help, during a graded test or exam where it is not permitted breaks academic integrity rules.',
    ],
    goodFor: [
      'Getting step-by-step explanations for practice questions',
      'Checking your own answers while revising',
      'Asking follow-up questions about a topic',
    ],
    steps: [
      { title: 'Install the extension', description: 'Add QuizMaster AI to Chrome and pin it to the toolbar.' },
      { title: 'Try the question yourself', description: 'Write down your answer and reasoning before asking for help. This is where most learning happens.' },
      { title: 'Scan and read the explanation', description: 'Capture the practice question and read the explanation, focusing on why the answer is correct.' },
      { title: 'Redo it without help', description: 'Close the explanation and solve a similar question on your own to confirm you understand.' },
    ],
    notice: {
      title: 'Responsible use',
      text: 'Do not use QuizMaster AI during graded quizzes, tests or exams unless your instructor explicitly allows it. Always follow your school or university academic integrity policy.',
    },
    relatedPosts: ['use-ai-to-study-without-cheating-yourself', 'active-recall-practice-questions', 'multiple-choice-question-strategies'],
  },
  'pulser-pro': {
    overview: [
      'Pulser Pro is a sound booster for Chrome. It raises the volume of a browser tab beyond the normal maximum, with per-tab control and a bass option, which helps with quiet lectures, recordings and video calls on laptop speakers.',
      'Because each tab is controlled separately, you can boost a quiet tutorial without making music in another tab louder. Audio processing happens in your browser.',
      'Before boosting, check the simple causes of low volume first, such as a muted tab or a low per-app volume in Windows. High boost levels can distort sound, and loud audio through headphones can damage hearing, so increase the level gradually.',
    ],
    goodFor: [
      'Quiet online lectures and recorded meetings',
      'Laptop speakers that are not loud enough',
      'Adjusting volume per tab',
    ],
    steps: [
      { title: 'Install from the Chrome Web Store', description: 'Add Pulser Pro to Chrome and pin it to the toolbar.' },
      { title: 'Open the tab you want to boost', description: 'Play the audio or video, then open the Pulser Pro popup.' },
      { title: 'Raise the level gradually', description: 'Increase the boost until speech is clear, and stop before it crackles.' },
      { title: 'Reset when you are done', description: 'Turn the boost back down before switching to headphones or loud content.' },
    ],
    notice: {
      title: 'Protect your hearing',
      text: 'Avoid high boost levels through headphones and take regular listening breaks. If your ears ring after listening, lower the volume.',
    },
    relatedPosts: ['laptop-volume-too-low-in-chrome'],
  },
  zeroadsblocker: {
    overview: [
      'ZeroAds is a lightweight ad blocker for Chrome that blocks common display, pop-up and video ads and many tracking scripts. It works without setup: install it and browse.',
      'Like other Manifest V3 ad blockers, ZeroAds gives Chrome a set of filtering rules that the browser applies to network requests, and hides leftover ad spaces on pages. This is efficient and means the extension does not need to inspect each request in its own code.',
      'Many websites rely on advertising to stay free. If a site you value shows reasonable ads, you can pause ZeroAds on that site.',
    ],
    goodFor: [
      'Cleaner, less cluttered pages',
      'Reducing tracking scripts',
      'Saving data on slow connections',
    ],
    steps: [
      { title: 'Install from the Chrome Web Store', description: 'Add ZeroAds to Chrome. Blocking starts immediately.' },
      { title: 'Browse normally', description: 'Ads and many trackers are blocked automatically on the pages you visit.' },
      { title: 'Pause on sites you support', description: 'If a page breaks or you want to support a site, pause blocking for that site.' },
      { title: 'Keep it updated', description: 'Chrome updates extensions automatically; updates bring new filtering rules.' },
    ],
    relatedPosts: ['how-ad-blockers-work-manifest-v3', 'check-chrome-extension-permissions-before-installing'],
  },
  'quizmaster-ai-android': {
    overview: [
      'QuizMaster AI for Android is a study helper for homework practice and revision. Scan a practice question with your camera, or with the floating capture button from another app, and get a worked explanation of how to reach the answer.',
      'Text is extracted with Google ML Kit and explanations come from an AI model. Signing in with Google lets you keep your history across devices. AI explanations can contain mistakes, so check important answers against your notes.',
      'The app is meant for self-study. Using it, or any outside help, during graded tests or exams where it is not allowed breaks academic integrity rules.',
    ],
    goodFor: [
      'Understanding worked solutions to practice questions',
      'Revising from textbooks and worksheets',
      'Keeping a history of questions you studied',
    ],
    steps: [
      { title: 'Install from Google Play', description: 'Download QuizMaster AI and open it.' },
      { title: 'Sign in (optional)', description: 'Sign in with Google if you want your history saved across devices.' },
      { title: 'Scan a practice question', description: 'Use the camera or the floating button to capture the question.' },
      { title: 'Learn the method', description: 'Read the explanation, then try a similar question without help.' },
    ],
    notice: {
      title: 'Responsible use',
      text: 'Do not use QuizMaster AI during graded quizzes, tests or exams unless your teacher explicitly allows it. Follow your school or university academic integrity policy.',
    },
    relatedPosts: ['active-recall-practice-questions', 'use-ai-to-study-without-cheating-yourself', 'multiple-choice-question-strategies'],
  },
  oneclickpdfmaker: {
    overview: [
      '1Click PDF Maker is an Android PDF toolkit for everyday documents. It converts Word, Excel and PowerPoint files to PDF, turns photos into PDFs, scans paper documents with edge detection and filters, and lets you write simple documents in a text editor and save them as PDF.',
      'Conversions and edits run on your device, so files are not uploaded to a server. That makes it suitable for private documents such as contracts, forms and ID copies.',
      'Once you have PDFs, you can merge them, rotate pages, rename files and place a signature image where it is needed.',
    ],
    goodFor: [
      'Converting Office files to PDF on your phone',
      'Scanning forms, receipts and notes',
      'Merging several documents into one PDF for an upload portal',
    ],
    steps: [
      { title: 'Install the app', description: 'Install 1Click PDF Maker on your Android phone. If it is not yet listed in your country, contact us for availability.' },
      { title: 'Choose a tool', description: 'Pick Office conversion, image to PDF, scanner or text editor from the home screen.' },
      { title: 'Create the PDF', description: 'Select your files or scan pages, arrange them and save.' },
      { title: 'Check and share', description: 'Open the PDF, check every page, then share or merge it with other files.' },
    ],
    relatedPosts: ['convert-word-excel-powerpoint-to-pdf-on-android', 'scan-documents-with-your-phone'],
  },
}

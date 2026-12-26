You clear your cookies, open a site again, and it still seems to know you. One possible reason is **browser fingerprinting**: recognising a browser from the combination of details it reveals, rather than from anything stored on your device.

This guide explains how fingerprinting works, why clearing cookies does not stop it, and what you can realistically do to reduce it. The honest headline is that no setting or extension makes you completely unfingerprintable.

![Diagram: many small browser details such as user agent, screen size, time zone, languages, fonts and IP address combine into one fingerprint that can recognise a browser](/blog/browser-fingerprinting-explained/fingerprint-signals.svg "Many ordinary details, combined, can single out one browser")

## What a browser fingerprint is

The W3C, which writes web standards, defines fingerprinting as a site's ability to identify or re-identify a visiting user, browser or device using its configuration settings or other observable characteristics.

No single detail identifies you. Millions of people use the same version of Chrome. But combine the browser version, operating system, screen size, time zone, preferred languages, installed fonts and how the device draws graphics, and the mix can be unusual enough to pick out one browser. Mozilla's developer documentation notes that combining these elements is often enough to uniquely identify a single browser.

## Passive and active fingerprinting

Standards bodies split fingerprinting into two kinds.

**Passive fingerprinting** uses what your browser sends anyway, without running any code:

- your IP address,
- HTTP headers such as the User-Agent and language preferences,
- details of the encrypted connection itself.

**Active fingerprinting** runs JavaScript on the page to probe the device, for example:

- screen and window size,
- installed fonts,
- available audio and video formats,
- how the device renders graphics,
- time zone and locale.

Passive collection is almost impossible for you to see or block. Active collection is easier for browsers to spot and limit, which is where most protections focus.

## Why clearing cookies does not stop it

Cookies are stored on your device, so you can delete them. A fingerprint is not stored anywhere on your device. It is worked out again from your browser's characteristics on each visit. The W3C notes that because fingerprints can be recreated without stored state, tools such as clearing cookies do not prevent further correlation.

That is also why Incognito mode does not solve it. See [what Incognito mode hides](/blog/what-incognito-mode-hides) for the details.

## What fingerprinting is used for

Fingerprinting is used for more than advertising:

- **Fraud and bot detection.** Banks, shops and sign-in pages often use device signals to spot account takeovers and automated abuse.
- **Security checks.** A sudden change of device profile can trigger extra verification.
- **Tracking.** Some trackers use it to follow people across sites, even when cookies are blocked.

So reducing your fingerprint can sometimes mean more CAPTCHAs or "confirm it is you" prompts. That trade-off is worth knowing about before you change lots of settings.

## What browsers are doing about it

Browsers and standards groups try to reduce the information available:

- **Less detailed User-Agent.** Chrome has shipped User-Agent reduction on desktop and Android, which replaces minor version numbers and detailed OS and device values with generic ones by default.
- **Less precise APIs.** Browsers can deliberately return rounded or fixed values for some properties.
- **Standards guidance.** The W3C publishes guidance asking spec authors to limit how much identifying information new features expose.

The W3C is frank about the limits: it says eliminating fingerprinting by technical means alone is implausible, and that these measures are mitigations, not solutions.

## Practical ways to reduce your fingerprint

The goal is to look ordinary and consistent, not unique.

1. **Keep your browser updated.** Running an old version narrows the group you belong to.
2. **Install fewer extensions.** Each extension can change how pages behave or what they detect. Our guide on [checking extension permissions](/blog/check-chrome-extension-permissions-before-installing) helps you decide what to keep.
3. **Avoid unusual tweaks.** Rare fonts, odd window sizes and heavily customised settings can make you stand out more, not less.
4. **Keep your signals consistent.** If you use a proxy, a browser time zone that does not match its location is an obvious mismatch. So is a WebRTC leak that reveals your real IP address.
5. **Separate activities.** Different browser profiles keep cookies and sign-ins apart, which limits how easily separate activities are joined together, though the underlying device details stay similar.
6. **Consider a browser with stronger anti-fingerprinting settings** if this matters a lot to you. Expect some sites to break or ask for more verification.

## Where our extension fits, and where it does not

If you use proxies in Chrome, our extension [ProxyConnector Pro](/products/proxyconnectorpro) can match the browser's reported time zone to the proxy's location and block WebRTC leaks of your real IP address. That removes two common inconsistencies.

It does **not** make you unfingerprintable. Your screen size, fonts, graphics rendering and other details are unchanged, and no extension can hide all of them. You can fix the same two issues without it: change your system time zone to match the proxy, and use a browser setting or privacy extension that restricts WebRTC. Our guides on [time zone mismatches](/blog/time-zone-mismatch-proxy) and [WebRTC leaks](/blog/what-is-a-webrtc-leak) walk through both.

## How to see your own fingerprint

Several research and privacy organisations run free fingerprint test pages that show which details your browser reveals and how unusual they are. Run one in your normal setup, change one thing, and run it again. Treat the results as a guide rather than a precise score, because they compare you only with the people who have visited that test.

## Summary

- Fingerprinting recognises a browser from a combination of ordinary details.
- It does not rely on cookies, so clearing them or using Incognito does not stop it.
- Browsers reduce the information exposed, but standards bodies say it cannot be eliminated.
- Aim to look common and consistent: stay updated, use few extensions, avoid rare tweaks, and keep proxy signals matched.

## Sources

- [Mitigating Browser Fingerprinting in Web Specifications](https://www.w3.org/TR/2025/NOTE-fingerprinting-guidance-20250320/) (W3C)
- [Tracking - Privacy on the web](https://developer.mozilla.org/en-US/docs/Web/Privacy/Tracking) (MDN Web Docs)
- [What is User-Agent reduction?](https://developer.chrome.com/en/docs/privacy-sandbox/user-agent/) (Chrome for Developers)

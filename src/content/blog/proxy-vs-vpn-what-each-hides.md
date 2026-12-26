"Should I use a proxy or a VPN?" is one of the most common privacy questions, and the honest answer is: it depends on what you are trying to hide, and from whom. Both change the IP address that websites see. Beyond that, they work very differently.

This guide compares them in plain language, with examples of when each one is the right tool and when neither is enough.

## The one-sentence version

- A **proxy** forwards traffic from one application (usually your browser) through another server, so websites see that server's IP address.
- A **VPN** creates an encrypted tunnel for all traffic from your whole device, so websites see the VPN server's IP and your local network sees only encrypted data.

![Diagram: with a proxy only the browser goes through the proxy server and other apps connect directly; with a VPN every app on the device goes through an encrypted tunnel to the VPN server](/blog/proxy-vs-vpn-what-each-hides/proxy-vs-vpn-coverage.svg "A proxy usually covers one app; a VPN covers the whole device")

## How a proxy works

When you configure a proxy in your browser, each request goes to the proxy server first. The proxy then requests the page on your behalf and sends it back. The website sees the proxy's address, not yours.

Common types:

- **HTTP/HTTPS proxies** handle web traffic. For HTTPS sites, the page content is still encrypted between your browser and the website, but the proxy can see which domains you connect to.
- **SOCKS5 proxies** are more general and can carry other kinds of traffic, but they do not add encryption by themselves.

One exception to watch for: an *HTTPS proxy* (a proxy you connect to over TLS) encrypts the link between you and the proxy. That is different from visiting HTTPS sites through an ordinary proxy.

A proxy only covers the apps you configure. If you set it only for Chrome, for example through a proxy extension, your email client, games and system updates still use your normal connection.

## How a VPN works

A VPN app connects your device to a VPN server and encrypts everything in between. Your internet provider, the café Wi-Fi owner or anyone else on the local network sees only that you are connected to a VPN and how much data you send. Websites see the VPN server's IP address.

Because the tunnel covers the whole device, every app uses it, including background services.

## Side-by-side comparison

| | Proxy | VPN |
|---|---|---|
| Changes the IP websites see | Yes | Yes |
| Covers | Configured apps only (often just the browser) | The whole device |
| Adds encryption | Usually not (HTTPS sites stay encrypted on their own) | Usually, between you and the VPN server |
| Hides activity from local Wi-Fi or ISP | Partly: domains can still be visible | Yes, they see only the VPN connection |
| Speed | Often fast, depends on server | Small overhead from encryption |
| Easy to switch locations per browser profile | Very easy | Usually one location per device |
| Typical cost | Free to paid; quality varies widely | Usually a subscription |

## When a proxy makes sense

- **Testing how a website looks from another country.** Developers, marketers and QA testers often need to check localized pricing, ads or content. A browser proxy lets you switch quickly without affecting other apps.
- **Managing several accounts or profiles.** Some workflows need different browser profiles on different IP addresses. Proxies are easier to assign per profile.
- **Light privacy from websites.** If you only want sites not to see your home IP, a reputable proxy can do that.

## When a VPN makes more sense

- **Public Wi-Fi.** At airports, hotels and cafés, a VPN encrypts traffic from all your apps, not just the browser.
- **Hiding activity from your ISP.** A proxy without encryption does not stop your provider seeing which servers you connect to.
- **Protecting apps you cannot configure.** Mobile apps and background services follow the VPN automatically.

## What neither one hides

A proxy or VPN changes your network address. It does not make you anonymous.

- **Accounts:** if you log in to Google, Facebook or any site, it knows who you are regardless of your IP.
- **Cookies and browser fingerprinting:** sites can recognise your browser through cookies, screen size, fonts, language and time zone.
- **WebRTC leaks:** browser-level proxies can leak your real IP through WebRTC unless it is restricted. See our guide to [testing for WebRTC leaks](/blog/what-is-a-webrtc-leak).
- **Time zone and language mismatches:** an IP in Germany with a browser set to Pakistan time is easy to spot. We cover this in [why your time zone can give away your location](/blog/time-zone-mismatch-proxy).
- **The provider itself:** the proxy or VPN operator can see your traffic metadata. Choose providers with a clear privacy policy and a track record.

## Free proxies and VPNs: be careful

Running servers costs money. Free services often pay for themselves by showing ads, limiting speed or, in the worst cases, logging and selling data or injecting content into pages. If you use a free service, prefer one with a published privacy policy and avoid logging in to sensitive accounts through it.

## Legal and policy considerations

Using a proxy or VPN is legal in most countries, but not everywhere, and many services forbid using them to get around regional licensing or account rules. Using either tool to break a website's terms, commit fraud or access content you are not entitled to is not something a privacy tool makes acceptable. Check the rules where you live and the terms of the services you use.

## Choosing quickly

- Only need a different IP **in the browser**, often switching locations? A proxy.
- Want **everything on the device encrypted**, especially on public Wi-Fi? A VPN.
- Need real **anonymity**? Neither is enough on its own; you would also need separate browsers, no logged-in accounts and careful habits.

Understanding what each tool protects keeps you from relying on one for something it was never designed to do.

## Sources

- [Shopping for a VPN app? Read this.](https://www.consumer.ftc.gov/blog/2018/02/shopping-vpn-app-read?page=1) (US Federal Trade Commission)
- [chrome.proxy API](https://developer.chrome.com/docs/extensions/reference/api/proxy) (Chrome for Developers)
- [Proxy support in Chrome](https://chromium.googlesource.com/chromium/src/+/HEAD/net/docs/proxy.md) (Chromium)

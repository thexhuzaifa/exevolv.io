Every time you open a website, your device first asks a DNS server to turn the name (like `example.com`) into an IP address. Traditionally, that lookup is sent **unencrypted**, so anyone on the network path can see which sites you are looking up, and in some cases tamper with the answer.

Chrome's **Use secure DNS** setting encrypts those lookups using DNS over HTTPS (DoH). It takes about a minute to check, and this guide explains what it does, how to turn it on, and what it does not hide.

![Diagram comparing a normal DNS lookup, visible on the local network, with a secure DNS lookup that travels encrypted to the DNS provider](/blog/chrome-secure-dns-dns-over-https/dns-lookup-before-after.svg "Secure DNS encrypts the lookup between your browser and the DNS provider")

## What DNS over HTTPS changes

Google's Public DNS documentation explains that ordinary DNS queries and replies travel over UDP or TCP without encryption, making them open to surveillance, spoofing and DNS-based filtering. DNS over HTTPS wraps the lookup in the same kind of encrypted connection used by secure websites.

With secure DNS on:

- other people on the same Wi-Fi, and networks along the way, cannot read which names you are looking up in the DNS request itself,
- it becomes much harder for someone in the middle to change the answer and send you to a fake site.

The DNS provider you choose can still see your lookups, because it has to answer them. That is why the choice of provider matters.

## How to turn on secure DNS in Chrome (computer)

1. Open the three-dot **More** menu, then **Settings**.
2. Select **Privacy and security**, then **Security**.
3. Scroll to **Advanced** and turn on **Use secure DNS**.
4. Choose a provider: keep your **current service provider**, or pick a custom provider from the drop-down list.

On a Chromebook, the same section shows **Manage secure DNS in ChromeOS settings**, where you turn on **Use secure connections to look up sites**.

## How to turn it on in Chrome for Android

1. Open Chrome, tap **More**, then **Settings**.
2. Tap **Privacy and security**.
3. Under **Security**, tap **Use secure DNS**.
4. Turn it on and select a provider.

Android also has a system-wide option called **Private DNS**, usually found under **Settings > Network & internet > Private DNS**. It covers apps as well as Chrome. Menu names vary by phone maker, so search Settings for "Private DNS" if you cannot find it. Google recommends keeping Private DNS turned on.

## "Current provider" vs a custom provider

This is the one decision that matters.

**Use your current service provider (automatic mode).** Chrome uses the DNS server your network already gives you, and upgrades to an encrypted connection if that provider supports it. If an encrypted lookup fails in this mode, Chrome falls back to an ordinary unencrypted lookup, so sites keep working.

**Choose a custom provider.** Chrome sends all lookups to the provider you pick, always encrypted. Google notes that a custom provider does not fall back to unencrypted mode. If the provider is unreachable, you may see errors saying the server's IP address could not be found. Fix this by checking the provider setting or turning secure DNS off.

| | Current provider | Custom provider |
|---|---|---|
| Who sees your lookups | Your network's DNS provider, often your ISP | The provider you choose |
| Encrypted | When the provider supports it | Always |
| Falls back if it fails | Yes, to unencrypted | No, you get an error |
| Respects network filtering | Usually | May bypass it |

Read a provider's privacy policy before choosing it. You are moving trust from one company to another, not removing the need for trust.

## When the setting is greyed out

Google states that if your device is managed or parental controls are turned on, you cannot use Chrome's secure DNS feature. On a work or school computer, the administrator decides how DNS works, often for security filtering. Do not try to work around that on a device you do not own.

## What secure DNS does not hide

Secure DNS protects the lookup step only. It does not:

- hide your IP address from the websites you visit,
- hide which server you connect to afterwards, since the network can still see the IP address you connect to and, in many cases, the site's name during the secure connection setup,
- encrypt the website itself (HTTPS does that),
- stop tracking by websites, or
- replace a VPN if you want to hide your traffic from your network.

For a clear picture of what each tool hides, see [proxy vs VPN: what each hides](/blog/proxy-vs-vpn-what-each-hides). Secure DNS works well alongside HTTPS, which Chrome can enforce with **Always use secure connections** in the same **Security** page.

## If sites stop loading after you turn it on

1. Switch from a custom provider back to your current provider and test again.
2. If you are on a captive portal (a hotel or café sign-in page), turn secure DNS off briefly, sign in to the network, then turn it back on.
3. Check whether security software on your computer is also changing DNS settings.

## Quick checklist

- Go to **More > Settings > Privacy and security > Security** and turn on **Use secure DNS**.
- Keep **current provider** for maximum compatibility, or choose a reputable custom provider for always-on encryption.
- On Android, consider **Private DNS** for app traffic too.
- Pair it with **Always use secure connections**.
- Remember it protects lookups, not your whole connection. Our [public Wi-Fi checklist](/blog/public-wifi-safety-checklist) covers the rest.

## Sources

- [Manage Chrome safety and security](https://support.google.com/chrome/answer/10468685?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Secure transports for DNS](https://developers.google.com/speed/public-dns/docs/secure-transports) (Google for Developers)
- [Manage advanced network settings on your Android phone](https://support.google.com/android/answer/9654714?hl=en) (Android Help)

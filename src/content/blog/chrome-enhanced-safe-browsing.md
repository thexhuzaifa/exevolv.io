Chrome's Safe Browsing feature warns you before you open a dangerous site, download a harmful file or install a risky extension. It has three levels: **Enhanced protection**, **Standard protection** and **No protection**.

The short answer: keep at least Standard on, always. Choose Enhanced if you are a likely target for phishing or you want the strongest warnings, and you are comfortable sending Google more information about the pages you visit. This guide explains the trade-off so you can decide.

![Comparison diagram of Chrome Safe Browsing levels: No protection, Standard and Enhanced, showing more protection and more data shared with Google as you move up](/blog/chrome-enhanced-safe-browsing/safe-browsing-levels.svg "More protection, more data sent to Google")

## Where to change it

**On a computer**

1. Open the three-dot **More** menu, then **Settings**.
2. Select **Privacy and security**, then **Security**.
3. Under Safe Browsing, choose **Enhanced protection**, **Standard protection** or **No protection**.

**On Android**, tap **More > Settings > Privacy and security > Safe Browsing** and pick a level. On iPhone and iPad the setting is also under Chrome's privacy and security settings, though labels can differ between versions. Chrome's **Safety Check** can remind you to review it.

If your Chrome is managed by a work or school, the administrator may have fixed this setting.

## Standard protection (the default)

Standard protection is on unless you change it. According to Google:

- It warns you about sites, downloads and extensions that are known to be dangerous.
- Chrome downloads a list of unsafe sites and keeps it on your device, along with a list of known-safe sites, and refreshes it regularly.
- For addresses not on the safe list, Chrome sends an **obfuscated portion** of the URL to Google through a privacy server that hides your IP address, and checks it against Safe Browsing lists.
- Full URLs and bits of page content are sent to Google only if a site does something suspicious.

This is a good balance for most people: solid protection against known threats while sharing relatively little.

## Enhanced protection

Google describes Enhanced protection as its most secure browsing experience in Chrome. The extra protection comes from checking more things, in more detail, in real time:

- **Warnings about new threats.** It can warn you about risky sites, downloads and extensions that Google did not previously know about.
- **Deeper download checks.** It can scan suspicious downloads in more depth.
- **Breached password warnings.** It warns you if you use a password that was exposed in a data breach.
- **Account-wide protection.** If you are signed in, it can link this data to your Google Account to improve protection in other Google services, such as better phishing detection in Gmail.

The cost is data. With Enhanced protection, Chrome sends Google the URLs you visit, a small sample of page content, extension activity and system information. Google states that information sent to Safe Browsing is used only for security purposes, and that the feature does not noticeably slow down your browser or device.

## No protection

This turns Safe Browsing off in Chrome. You get no warnings about dangerous sites, downloads or extensions. Google marks it as not recommended, and there is rarely a good reason to choose it on a computer you use every day.

If a legitimate file or site is being flagged by mistake, it is far safer to proceed past that single warning, after checking the source, than to switch protection off for everything.

## Side-by-side comparison

| | Standard | Enhanced |
|---|---|---|
| Warns about known dangerous sites, downloads and extensions | Yes | Yes |
| Designed to catch threats Google has not listed yet | Not its focus | Yes |
| Deeper scans of suspicious downloads | No | Yes |
| Warns about breached passwords | Not part of this level | Yes |
| What is sent to Google | Obfuscated part of some URLs, more only if a site looks suspicious | URLs, a small page sample, extension activity, system info |
| Can link to your Google Account | No | Yes, if signed in |

On Standard, you can still check saved passwords separately with Password Checkup in Google Password Manager.

## Who should pick Enhanced

Enhanced protection makes the most sense if you:

- handle money, payroll or customer data for work,
- manage important accounts such as a website, an ad account or a developer console,
- are frequently targeted by phishing, or
- tend to install extensions and download files from many sources.

For developers and site owners, an account takeover can be very costly, so the extra warnings are often worth it.

## Who might stay on Standard

Standard is reasonable if you prefer to share as little browsing data as possible with Google and you already have careful habits. It is not "unsafe". It just relies more on known threats.

## What Safe Browsing will not do

- It does not replace caution. A brand-new phishing page can still slip through. Our guide on [spotting phishing emails](/blog/spot-phishing-emails) covers the signs.
- It does not remove malware already on your computer.
- It does not stop websites tracking you or hide your connection. See [what Incognito mode hides](/blog/what-incognito-mode-hides) for that side of privacy.
- Some checks are limited in Incognito windows, to avoid sharing extra data with Google.

## Summary

- Keep Safe Browsing on: Standard at minimum.
- Enhanced adds real-time checks, deeper download scans and breached password warnings, in exchange for sending Google more data.
- Change it under **More > Settings > Privacy and security > Security**.
- Treat warnings seriously, and do not turn protection off to get past a single false alarm.

## Sources

- [Choose your Safe Browsing protection level in Chrome](https://support.google.com/chrome/answer/9890866) (Google Chrome Help)
- [How Chrome Safe Browsing keeps your browsing data private](https://support.google.com/chrome/answer/13844634?hl=en) (Google Chrome Help)
- [Manage Chrome safety and security](https://support.google.com/chrome/answer/10468685?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)

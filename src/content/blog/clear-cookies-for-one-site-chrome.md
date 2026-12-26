When one website misbehaves, such as a login loop, a page stuck on an old version, or a cart that will not empty, clearing that site's cookies and data often fixes it. You do not need to wipe everything and get signed out of every site you use. Chrome lets you remove data for **just one site**.

This guide covers Chrome on a computer. Menu names can change slightly between versions.

![Comparison of clearing data for one site, which keeps you signed in elsewhere, versus clearing all browsing data, which signs you out of most sites](/blog/clear-cookies-for-one-site-chrome/one-site-vs-all.svg "One site versus everything")

## Cookies, site data and cache: what is the difference?

- **Cookies** are small files websites create to remember you: your sign-in, your preferences, what is in your basket.
- **Site data** is a wider term. It includes cookies plus other storage sites use, such as Web Storage and IndexedDB, which web apps use to save things on your device.
- **Cache** is a copy of images, scripts and other files that Chrome keeps so pages load faster next time.

Login and account problems are usually about cookies and site data. Pages that look out of date or broken after a site update are usually about cache.

## Method 1: Clear one site's data from Settings

This works even if you do not want to open the site.

1. Click **More** (the three dots) at the top right, then **Settings**.
2. Click **Privacy and security**, then **Third-party cookies**.
3. Click **See all site data and permissions**.
4. Use the search box at the top right to find the site's name.
5. Click the **Delete** icon next to the site, then confirm with **Delete**.

You can also reach a similar list from **Privacy and security**, then **Site settings**, then **View permissions and data stored across sites**.

Deleting a site's data removes its cookies and stored data, and it can also reset the permissions you gave that site, such as camera or location access. You will be signed out of that site and need to sign in again.

## Method 2: Clear data while you are on the site

1. Open the site.
2. Click **View site information**, the icon to the left of the web address.
3. Open **Cookies and site data** or **Site settings**.
4. Choose the option to manage or delete the data stored on your device for that site, and confirm.

The exact wording here has changed several times between Chrome versions, so if you cannot find it, use Method 1.

### Watch out for related sites

Big services often use several domains. A sign-in might involve `accounts.example.com` as well as `www.example.com`, or a completely different domain for payments. If clearing one entry does not fix the problem, search for the brand name in the site data list and look for related entries.

## Clearing the cache for one site

Chrome's settings do not offer a simple button to clear cached files for only one site. You have two practical options.

### Option A: Hard reload

A hard reload tells Chrome to fetch the page again, ignoring the cached copy.

- **Windows and Linux:** `Ctrl + Shift + R` or `Shift + F5`
- **Mac:** `⌘ + Shift + R`

This fixes most "the site looks old" problems and does not affect any other site.

### Option B: Developer tools (for stubborn cases)

If you are comfortable with Chrome's developer tools, they offer an option to empty the cache and hard reload the current page, and an Application panel that can clear the current site's stored data. These tools are aimed at web developers, so if you are not sure what an option does, stick to Method 1 and a hard reload.

## When to clear everything instead

Sometimes clearing all data is the better choice, such as on a shared computer before you hand it on, or when many sites are behaving oddly.

1. Click **More**, then **Delete browsing data**. On Windows and Linux, `Ctrl + Shift + Delete` opens the same window; on a Mac it is `⌘ + Shift + Delete`.
2. Choose a **time range**, such as **Last hour** or **All time**.
3. Tick **Cookies and other site data**, and **Cached images and files** if you want to clear the cache too.
4. Click **Delete data**.

If you are signed in to Chrome with sync turned on, deleting history or autofill data also removes it from your other synced devices and your Google Account. Clearing cookies signs you out of most websites.

## Stop a site from storing cookies at all

If you want a site to forget you every time, you can block it from using cookies, or limit third-party cookies more broadly. In **Privacy and security**, then **Third-party cookies**, Chrome lets you allow or block third-party cookies and add exceptions for specific sites. Blocking cookies on a site you need to sign in to will stop sign-in from working, so use this sparingly.

For a broader look at what your browser keeps and shares, see the [browser privacy checkup](/blog/browser-privacy-checkup). If you just want a session that leaves no cookies behind, [Incognito mode](/blog/what-incognito-mode-hides) is often simpler.

## Troubleshooting checklist

If one site is not working:

1. Try a **hard reload** first.
2. If that fails, **delete that site's data** from Settings.
3. Check for **related domains** and delete those too.
4. Sign in again and test.
5. Try the site in an **Incognito window**. If it works there, an extension may be interfering, so disable extensions one by one.
6. Only then consider clearing all browsing data.

## Sources

- [Delete, allow and manage cookies in Chrome](https://support.google.com/chrome/answer/95647?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Delete browsing data in Chrome](https://support.google.com/chrome/answer/2392709?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Chrome keyboard shortcuts](https://support.google.com/chrome/answer/157179?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Application panel overview](https://developer.chrome.com/docs/devtools/application) (Chrome for Developers)

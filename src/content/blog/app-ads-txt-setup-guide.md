An **app-ads.txt** file is a small public text file on your developer website that lists who is authorised to sell ads in your apps. AdMob reads it to check that ad requests really come from your app, and some ad buyers only purchase inventory on apps with a verified file. Setting it up takes about fifteen minutes plus up to a day of waiting.

The short version: add your developer website to your store listing, copy the line AdMob gives you into a plain text file called `app-ads.txt`, upload it to the root of that website, and wait for AdMob to crawl it.

## What you need first

- An app published on **Google Play** or the **Apple App Store** and added to AdMob.
- A **developer website** listed on the app's store page. AdMob Help says you must have one to use app-ads.txt.
- The ability to upload a file to the **root** of that website. If your site builder cannot do that, AdMob Help suggests hosting the file with Firebase Hosting.

## Why it matters

Without the file, anyone could claim to be selling ads in your app. app-ads.txt follows a standard from the IAB Tech Lab: buyers compare the publisher ID in an ad request with the IDs you list publicly. AdMob Help notes that ad sources that have adopted app-ads.txt only buy inventory on apps with a verified file, so a missing or broken file can cost you demand.

![Flow showing a store listing pointing to a developer website, the app-ads.txt file at the root of that domain, and AdMob checking the publisher ID in the file](/blog/app-ads-txt-setup-guide/app-ads-txt-flow.svg "How AdMob finds and verifies your app-ads.txt file")

## Step 1: Add your developer website to the store listing

**Google Play:** in Play Console, AdMob Help points to **Grow users > Store presence > Store settings**, where the store listing contact details include a website field. Add your site there. Play Console menus are reorganised from time to time, so if the path differs, look for the website field in your store listing contact details.

**Apple App Store:** add the site as the app's marketing URL when you release a new version, so it shows as the developer website.

AdMob can take **up to 24 hours** to notice a change to your store listing.

## Step 2: Create the file

1. Open a plain text editor such as Notepad or TextEdit (not a word processor).
2. In AdMob, select **Apps** in the sidebar, then **app-ads.txt**, then **How to set up app-ads.txt**, and copy your personal snippet.
3. Paste it into the file. It will look like this, with your own publisher ID:

```text
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
```

4. If you use other ad networks through mediation, add each network's line exactly as that network gives it to you. Each line is one authorised seller.
5. Save the file as `app-ads.txt`, encoded as **UTF-8 without a byte order mark**.

Copy the snippet rather than typing it. A missing digit in the publisher ID, a stray trailing comma or a hidden character is enough for verification to fail.

## Step 3: Upload it to the right place

Upload the file so it opens at `https://yourdomain.com/app-ads.txt`. Then open that address in a browser: if you see the plain text lines, AdMob will most likely find it too.

AdMob's crawler has specific rules about which address it checks:

| Developer website in store listing | Where AdMob looks |
|---|---|
| `https://example.com/apps` | `example.com/app-ads.txt` (HTTPS first, then HTTP) |
| `https://www.example.com` | `example.com/app-ads.txt` (www. is skipped) |
| `https://m.example.com` | `example.com/app-ads.txt` (m. is skipped) |
| `https://support.help.example.com` | `help.example.com/app-ads.txt`, then `example.com/app-ads.txt` |

A redirect is allowed, for example from `example.com/app-ads.txt` to a copy on a `www` subdomain or a CDN, as long as it is a valid redirect. The detailed status in AdMob shows the exact address the crawler tried, which is the quickest way to debug a "not found" result.

Also check your `robots.txt`. If it blocks crawlers, AdMob Help suggests allowing the `Google-adstxt` user agent, for example:

```text
User-agent: Google-adstxt
Disallow:
```

## Step 4: Wait for verification

AdMob can take **up to 24 hours** to crawl and verify a new file. You can request a faster check in **Apps > app-ads.txt** by expanding your app's row and selecting **Check for updates**, although the button is not always available.

Status only appears for apps that have made ad requests in the last seven days, so a brand new app with no traffic may show nothing yet.

## Troubleshooting

| Problem | Likely fix |
|---|---|
| File not found | Check the file is at the root of the domain AdMob crawls, opens in a browser, and the developer website is in the store listing |
| Developer website missing | Add it to the store listing and allow 24 hours |
| Unsupported subdomain | Host the file at the address AdMob shows, or redirect that address to your file |
| Formatting error | Re-copy the AdMob snippet, remove trailing commas and hidden characters, save as UTF-8 without BOM |
| Blocked by robots.txt | Allow the `Google-adstxt` user agent |
| Different App Store regions | Use the same developer website in every localised App Store listing; detection can take up to 7 days |

If someone else's app appears in your account's app-ads.txt list, AdMob Help says that means the system is working: that app lists your publisher ID. If you do not own it, you can block it in AdMob.

## Keep it up to date

- When you add or remove a mediation partner, update the file the same day.
- If you move hosting or change domains, make sure the file moves with the site.
- If you publish under several brands, every store listing must point to a site that hosts a file with your publisher ID.

A website with a privacy policy is useful for other reasons too. Our guide on [what an app privacy policy should include](/blog/app-privacy-policy-what-to-include) can go on the same site.

## Checklist

- Developer website added to every store listing.
- `app-ads.txt` copied from AdMob, plain text, UTF-8 without BOM.
- File opens at the root domain AdMob crawls.
- robots.txt does not block `Google-adstxt`.
- Status in AdMob checked after 24 hours.
- Mediation partners' lines added and kept current.

For more on protecting your ad account, see [how to avoid AdMob invalid traffic problems](/blog/admob-invalid-traffic-prevention).

## Sources

- [Set up an app-ads.txt file for your app](https://support.google.com/admob/answer/9363762?hl=en) (Google AdMob Help)
- [Resolve app-ads.txt issues in AdMob](https://support.google.com/admob/answer/9776740?hl=en) (Google AdMob Help)
- [Authorized Sellers for Apps (app-ads.txt)](https://developers.google.com/admob/android/app-ads) (Google for Developers)

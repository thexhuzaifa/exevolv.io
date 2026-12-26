Many Chrome extensions ask to "read and change all your data on all websites" when they only need to work on one or two. You do not have to accept that all-or-nothing deal. Chrome lets you limit each extension's **site access** so it runs only when you click it, or only on sites you choose. It takes under a minute per extension and is one of the most useful privacy settings in the browser.

![Diagram comparing three extension site access levels: on all sites, on specific sites and on select, from widest to narrowest](/blog/chrome-extension-site-access-on-click/site-access-levels.svg "Three levels of extension site access")

## Why site access matters

An extension with access to a site can read what is on the page and change it. That is how a grammar checker sees what you type, or how a coupon tool spots a checkout page. It also means the extension could, in principle, read your email, banking pages or anything else you open, if it has access to every site.

Most extensions are honest, but extensions can be sold, updated or compromised later. Limiting access shrinks the damage if that happens, and it costs you very little. If you want to check an extension before you install it, see our guide on [checking Chrome extension permissions](/blog/check-chrome-extension-permissions-before-installing).

## The three options

Chrome's help page describes three site access levels in an extension's details:

| Setting | What it does | Good for |
|---|---|---|
| **On all sites** | Runs automatically everywhere | Ad blockers and tools you truly need on every page |
| **On specific sites** | Runs automatically only on sites you list | Tools for one service, such as a store, a webmail or a work app |
| **On select** | Runs on the current site only after you click the extension | Tools you use now and then, such as screenshot or colour pickers |

Older versions of Chrome, and many guides online, call the last option **On click**. It is the same idea: nothing runs on a page until you ask.

## Change site access from the toolbar

This is the quickest way, and you can do it while you are on the site.

1. Click the **Extensions** icon (the puzzle piece) at the top right of Chrome.
2. Next to the extension, open its menu and point to **This can read and change site data**.
3. Choose one of the options listed below.

- **When you select the extension**: access only to the current site, and only when you click it.
- **On [current site]**: run automatically on the site you are viewing.
- **On all sites**: run automatically everywhere.

The wording can differ slightly between Chrome versions, but the three choices are the same.

## Change site access from Manage extensions

This route gives you more control, including a list of allowed sites.

1. In Chrome, click **More** (the three dots), then **Extensions**, then **Manage extensions**. You can also type `chrome://extensions` in the address bar.
2. Find the extension and click **Details**.
3. Find the site access setting and choose **On select**, **On specific sites** or **On all sites**.

### Add the sites an extension may use

If you choose **On specific sites**:

1. In the same Details page, under **Permissions**, click **Add** next to **Allowed sites**.
2. Enter the site address, such as `https://mail.example.com`, and save.
3. To remove a site later, click **More** next to it and choose **Remove**.

If you do not see **Add**, set site access to **On specific sites** first.

## What happens after you limit an extension

When an extension is set to run only when you select it, it does nothing on a page until you click its icon. Clicking it gives the extension access to the site in that tab, so it can do its job there.

A few things to expect:

- **The page may need a reload.** Some extensions only work after Chrome reloads the page with their access turned on.
- **Background features stop.** A price tracker that watches pages silently, for example, will not see them unless it has access.
- **Some extensions need full access to work at all.** Ad blockers and privacy tools usually need every site. Our explainer on [how ad blockers work under Manifest V3](/blog/how-ad-blockers-work-manifest-v3) covers why.

If an extension breaks completely when limited, decide whether you trust it enough to give it more access, or whether a narrower tool would do the job.

## Which setting to choose

A simple rule of thumb:

- **Use On select by default** for anything you use occasionally.
- **Use On specific sites** when an extension clearly belongs to one or two services.
- **Use On all sites only** for tools whose whole job is to act on every page, and only from developers you trust.

Review your extensions every few months. Remove the ones you no longer use, since a disabled or forgotten extension is still installed and can still be updated. If an extension suddenly asks for more than it used to, read our guide on [what to do when an extension asks for new permissions](/blog/extension-asks-new-permissions).

## Pin the ones you click often

If you switch an extension to on-click access, pin it so it is easy to reach. Click the **Extensions** icon, find the extension and choose **Pin**. To hide one again, right-click its icon and choose **Unpin**.

## If your browser is managed

On a work or school computer, your organisation may control which extensions you can install and what they can access. If a setting is greyed out, it is probably set by policy. Ask your IT team rather than trying to work around it.

## Checklist

- Open the Extensions menu or `chrome://extensions` and review every extension.
- Set occasional tools to **On select** (also called On click).
- Set single-service tools to **On specific sites** and add only those sites.
- Keep **On all sites** for tools that truly need it.
- Pin on-click extensions so you can reach them quickly.
- Remove extensions you no longer use.

## Sources

- [Install and manage extensions](https://support.google.com/chrome_webstore/answer/2664769?hl=en) (Chrome Web Store Help)
- [Install and manage extensions](https://support.google.com/chrome/answer/2664769?hl=en-QA) (Google Chrome Help)

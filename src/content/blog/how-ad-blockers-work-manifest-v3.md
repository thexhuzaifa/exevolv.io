Ad blockers are among the most installed browser extensions in the world. They also sit at the centre of one of the biggest changes Chrome has made to extensions: the move from Manifest V2 to **Manifest V3**. If you have wondered why some blockers changed, lost features or now ask you to update more often, this explainer covers how they work today.

## The two jobs of an ad blocker

Almost every ad blocker does two separate things:

1. **Network filtering.** It stops the browser from downloading certain files, such as ad scripts, tracking pixels and video ad segments. If the request never happens, the ad never loads, which also saves data and speeds up pages.
2. **Cosmetic filtering.** Some ads are part of the page itself, or leave empty boxes behind when blocked. The blocker hides those elements with CSS rules, for example "hide any element with the class `sponsored-banner`".

Both jobs are driven by **filter lists**: large, community-maintained text files with rules describing what to block or hide. EasyList and EasyPrivacy are well-known examples.

## How it worked under Manifest V2

Under Manifest V2, extensions could use the `webRequest` API in "blocking" mode. Chrome paused every network request, handed it to the extension's own JavaScript, and waited for a decision: allow, block or redirect. This gave blockers complete flexibility. They could run any logic they wanted on every request.

The downside was that the extension could also see and modify all of that traffic, and a slow or badly written extension could slow every page load.

## What changed with Manifest V3

Manifest V3 replaced blocking `webRequest` for most extensions with an API called **declarativeNetRequest** (often shortened to DNR). Instead of inspecting each request in its own code, the extension gives Chrome a list of rules in advance, and Chrome applies them itself.

![Comparison: in Manifest V2 each request is handed to the extension's code to allow or block; in Manifest V3 the extension gives declarativeNetRequest rules in advance and Chrome matches each request itself](/blog/how-ad-blockers-work-manifest-v3/mv2-vs-mv3-blocking.svg "Manifest V3 moves the blocking decision from the extension to Chrome")

A simplified rule looks like this:

```
{
  "id": 1,
  "priority": 1,
  "action": { "type": "block" },
  "condition": { "urlFilter": "ads.example.com", "resourceTypes": ["script", "image"] }
}
```

Chrome supports a few kinds of rule sets:

- **Static rulesets** are bundled inside the extension package. They can be large, but changing them means publishing an extension update through store review.
- **Dynamic rules** can be added by the extension at runtime and survive restarts. They have lower limits.
- **Session rules** last only until the browser closes.

Chrome sets limits on how many rules an extension can use, with a guaranteed minimum per extension and a shared pool on top. For most users this is enough to cover the major filter lists, but very large custom lists have to be prioritised.

## What got better, and what got harder

**Better:**

- **Privacy:** the extension no longer needs to read every request in its own code to block it. The browser does the matching.
- **Performance:** rule matching happens inside Chrome, which is efficient and does not depend on the extension's speed.
- **Security:** Manifest V3 also forbids running remotely hosted code, so an extension cannot quietly download new JavaScript after review.

**Harder:**

- **Fast filter updates:** because static rules ship with the extension, new rules for a specific ad can take longer to reach users. Blockers work around this with dynamic rules and frequent updates.
- **Complex logic:** some advanced filtering techniques that relied on running custom code per request are harder or impossible.
- **Background work:** extensions now use service workers that Chrome can stop when idle, so developers have to design around that.

## Why YouTube ads are a special case

Video platforms often serve ads from the same servers and through the same player as the video itself. That makes simple network blocking unreliable, and platforms change their delivery frequently. Ad blockers respond with cosmetic rules and scripts injected into the page, and the platforms respond in turn. This is why video ad blocking tends to work, break and work again over time, and why keeping your extension updated matters.

## Choosing an ad blocker sensibly

- **Check the permissions.** An ad blocker legitimately needs access to all sites. It should not need things like your downloads or native app messaging. Our guide to [checking extension permissions](/blog/check-chrome-extension-permissions-before-installing) covers this in detail.
- **Prefer an active developer.** Frequent updates are a good sign under Manifest V3.
- **Use one blocker, not three.** Multiple blockers compete for the same rule limits and can break pages.
- **Know how to pause it.** You will occasionally need to allow a site to fix a broken checkout or login.

## Ads pay for a lot of the free web

It is worth being honest about the other side. Many free websites, tools and tutorials, including independent blogs, are funded by advertising. Intrusive, slow and misleading ads are a real problem, and blockers exist for good reasons. But if a site you value shows reasonable ads, consider adding it to your blocker's allow list. Most blockers make this a one-click setting.

## Summary

- Ad blockers filter network requests and hide page elements using filter lists.
- Manifest V3 moved network filtering to declarativeNetRequest: the extension provides rules and Chrome enforces them.
- This improves privacy and performance but makes very fast or very complex filtering harder.
- Keep your blocker updated, check its permissions, and allow sites you want to support.

## Sources

- [chrome.declarativeNetRequest](https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest) (Chrome for Developers)
- [Replace blocking web request listeners](https://developer.chrome.com/docs/extensions/develop/migrate/blocking-web-requests) (Chrome for Developers)
- [Extensions / Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3) (Chrome for Developers)

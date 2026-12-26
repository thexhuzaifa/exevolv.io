Getting an extension working on your machine is the fun part. Getting it through the Chrome Web Store review, and keeping it there, is where many first-time developers lose days. Reviews have become stricter, Manifest V3 is now the only manifest version the store accepts (Manifest V2 items have been removed from it), and most rejections come from a short list of avoidable problems.

This checklist is written for developers preparing a Manifest V3 extension for the store. Policies change, so always confirm details against the current Chrome Web Store Developer Program Policies before you submit.

![Eight numbered steps in two rows: single purpose, few permissions, no remote code, service worker state, privacy tab, listing assets, reviewer test and submit](/blog/publishing-a-chrome-extension-manifest-v3-checklist/mv3-publishing-checklist-flow.svg "The order to work through before you press Submit")

## 1. Define a single, clear purpose

The store requires every extension to have a **single purpose** that is narrow and easy to understand. "Boosts the volume of browser tabs" is a single purpose. "Volume booster, ad blocker and new-tab dashboard" is three.

- Write your purpose as one sentence before you write any code for the listing.
- Make sure every feature supports that sentence.
- If you have unrelated features, publish them as separate extensions.

You will paste this sentence into the *Privacy practices* tab of the developer dashboard, so it helps to settle it early.

## 2. Request the minimum permissions

Over-broad permissions are one of the most common reasons for rejection and for user distrust.

- **Prefer `activeTab`** when you only need access to the current tab after the user clicks your icon. It shows no scary install warning.
- **Avoid `<all_urls>` host permissions** unless the feature truly works on every site (for example, an ad blocker).
- **Use `optional_permissions` and `optional_host_permissions`** for features only some users need, and request them at the moment of use.
- **Remove permissions left over from experiments.** Reviewers ask about every one.

For each permission, prepare a short justification in plain language: "`storage` saves the user's volume level for each site."

## 3. No remotely hosted code

Manifest V3 forbids executing code that is not included in the extension package. That rules out:

- loading JavaScript from a CDN with a `<script>` tag in extension pages,
- `eval()` or `new Function()` on downloaded strings,
- downloading scripts and injecting them into pages.

Fetching **data** (JSON configuration, filter lists, API responses) is fine. Bundle all libraries into the package with your build tool. If the dashboard asks whether you use remote code, the answer for a compliant MV3 extension is no.

## 4. Design around the service worker

The background page is now a **service worker** that Chrome can stop when it is idle.

- Do not keep important state only in global variables. Save it with `chrome.storage`.
- Register event listeners at the top level of the worker so they are ready when Chrome wakes it.
- Use `chrome.alarms` instead of long `setInterval` timers.
- Test what happens after the browser has been idle for a few minutes.

## 5. Complete the Privacy practices tab honestly

The dashboard asks you to:

- describe your single purpose,
- justify each permission,
- answer whether you use remote code, if asked,
- disclose which categories of user data you collect (such as personally identifiable information, authentication information, web history, user activity or website content),
- certify that your data use complies with the store's Limited Use requirements.

If you collect or transmit any user data, you also need a **privacy policy** link that specifically covers the extension. Make sure the policy, the dashboard answers and the extension's actual behaviour all match. Mismatches are a common reason for takedowns after an update.

## 6. Prepare listing assets

Check the current asset requirements in the dashboard before designing. Typically you will need:

- a **128×128 icon** (Google suggests 96×96 artwork with 16 px of transparent padding on each side),
- at least one **screenshot** (up to five), at 1280×800 or 640×400,
- a **small promo tile** (440×280); it is optional, but items without one are shown after items that have one,
- a clear **description** that explains what the extension does, how to use it and what data it touches.

Avoid keyword stuffing, misleading claims, fake reviews or references to other brands' trademarks in ways that imply endorsement. These violate store policy and can lead to suspension.

## 7. Test like a reviewer

Before submitting:

1. Install the packaged build in a **fresh Chrome profile** with no developer tools state.
2. Follow your own listing's instructions step by step.
3. Check every permission warning and make sure it matches what you describe.
4. Confirm the extension does nothing surprising, such as opening tabs on install or changing the search engine without asking.
5. Provide test credentials in the dashboard if any feature requires an account.

## 8. Plan your updates

- **Bump the version** in `manifest.json` for every upload.
- **Adding permissions in an update** can disable the extension for existing users until they accept the new warning, so add them only when necessary.
- **Keep a changelog.** It helps users and reviewers understand what changed.
- **Review times vary.** Google says most reviews finish within a few days but some take up to a few weeks, and items with broad host permissions, powerful permissions or large amounts of code often take longer. Do not schedule a launch announcement for the same afternoon.

## Quick reference

| Area | Common mistake | Fix |
|---|---|---|
| Purpose | Several unrelated features | One extension per purpose |
| Permissions | `<all_urls>` for a one-site tool | Specific hosts or `activeTab` |
| Code | Library loaded from a CDN | Bundle it in the package |
| Background | State lost when worker stops | Persist with `chrome.storage` |
| Privacy | Dashboard says "no data" but extension sends analytics | Disclose accurately and update policy |
| Listing | Vague description, keyword lists | Clear explanation of features and data |

Publishing carefully up front saves you from the slow loop of rejection emails and resubmissions, and it builds the kind of trust that keeps users installing your extension.

## Sources

- [Manifest V2 support timeline](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) (Chrome for Developers)
- [Fill out the privacy fields](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) (Chrome for Developers)
- [Supplying images](https://developer.chrome.com/docs/webstore/images) (Chrome for Developers)
- [Chrome Web Store review process](https://developer.chrome.com/docs/webstore/review-process) (Chrome for Developers)

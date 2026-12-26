You open Chrome and find that one of your extensions has been switched off, with a message saying it needs new permissions. Or an extension you use every day pops up a box asking for access it never wanted before. Should you accept?

The short answer: **do not accept on autopilot.** Most permission requests are routine, but this moment is also when a sold or compromised extension can quietly gain far more access. Taking two minutes to check is worth it.

![Decision flow for a new extension permission request: check what changed, check whether it fits the extension's purpose, then accept, limit or remove](/blog/extension-asks-new-permissions/permission-decision.svg "Deciding what to do with a new permission request")

## Why Chrome disables an extension after an update

Chrome extensions update automatically in the background. Google's developer documentation explains that if an update adds a permission that triggers a new warning, **the extension is disabled until you accept the new permission**. Chrome shows a notice that the extension is disabled and then asks you to approve the new permissions before switching it back on.

This is a safety feature. Without it, an extension you installed for one small job could gain access to all your browsing without you ever knowing.

There are two other situations that look similar but are different:

- **Optional permissions.** Developers are encouraged to ask for some permissions only when you use a feature, rather than at install time. In that case the extension shows a request while it is running, usually right after you click something that needs the extra access.
- **Unsupported extensions.** Chrome may also disable extensions that no longer meet its requirements. That is not a permission request; it means the extension has not been updated to current standards. You can look for an alternative or remove it.

## Step 1: Read exactly what is being asked

Look at the wording of the warning. Some common types of access, in plain terms:

| Kind of access | What it allows |
|---|---|
| Read and change data on all websites | See and modify every page you open |
| Read and change data on specific sites | The same, but only on the listed sites |
| Read your browsing history | See the sites you visit |
| Manage your downloads | See and control downloaded files |
| Display notifications | Show desktop alerts |
| Change privacy-related settings | Alter browser privacy controls |

Access to all websites and to your browsing history are the most powerful. A request that adds either deserves the closest look.

## Step 2: Ask whether it fits the extension's job

The key question is simple: **does this new access make sense for what the extension does?**

- A screenshot tool asking for access to downloads: plausible, because it saves files.
- A tab manager asking to read your browsing history: plausible, if it adds a history search.
- A colour picker asking to read and change data on all websites, plus manage downloads: suspicious.
- A calculator or theme suddenly asking for any site access: a strong red flag.

If you cannot think of a good reason, treat the request as unexplained.

## Step 3: Look for an explanation

A trustworthy developer usually explains a new permission. Before accepting, check:

1. **The Chrome Web Store listing.** Open the extension's page and read the description and the latest reviews. Recent reviews often mention sudden changes.
2. **The developer's website or changelog.** A new feature that needs the permission should be described there.
3. **Who the developer is now.** If the listed developer or website has changed, the extension may have been sold. That does not prove anything bad, but it is a reason to be careful.
4. **The privacy section** of the store page, which describes what data the developer says it collects.

Our guide to [spotting fake and copycat Chrome extensions](/blog/spot-fake-copycat-chrome-extensions) covers more warning signs.

## Step 4: Decide

You have three sensible choices.

- **Accept** if the new access clearly fits a feature you want and the developer explains it.
- **Accept, then limit** if the extension wants access to all sites but you only use it on a few. After enabling it, change its site access so it runs only when you click it or only on specific sites. Our guide on [limiting an extension to specific sites](/blog/chrome-extension-site-access-on-click) shows how.
- **Remove it** if the request does not fit, the developer gives no explanation, or you rarely use the extension anyway.

Leaving an extension disabled is not the same as removing it. A disabled extension is still installed. If you do not plan to use it, remove it.

## How to remove an extension

1. Right-click the extension's icon in the toolbar and choose **Remove from Chrome**.
2. Or open **More**, then **Extensions**, then **Manage extensions**, find the extension and choose **Remove**, then confirm.

If you removed an extension because you suspect it misbehaved, consider changing passwords for important accounts you used while it was installed, and check your other extensions too.

## What to do if you accepted by mistake

If you clicked accept too quickly:

1. Open **Manage extensions** and click **Details** on the extension.
2. Review its site access and narrow it, or remove the extension entirely.
3. Check Chrome's settings for anything that changed, such as your search engine or start page.

## For developers

If you build extensions, the same documentation recommends requesting permissions at runtime where possible, and asking only for what a feature needs. Adding a warning-triggering permission in an update will disable your extension for existing users until they accept it, so plan for that, explain the change in your listing, and consider whether an optional permission would do instead. Our [Manifest V3 publishing checklist](/blog/publishing-a-chrome-extension-manifest-v3-checklist) has more on keeping permissions minimal.

## Checklist

- Read the exact permission wording before clicking anything.
- Ask whether the new access fits the extension's purpose.
- Check the store listing, reviews and developer for an explanation.
- Accept and then limit site access where possible.
- Remove extensions you do not trust or no longer use.

## Sources

- [Permission warning guidelines](https://developer.chrome.com/docs/extensions/develop/concepts/permission-warnings) (Chrome for Developers)
- [Install and manage extensions](https://support.google.com/chrome_webstore/answer/2664769?hl=en) (Chrome Web Store Help)

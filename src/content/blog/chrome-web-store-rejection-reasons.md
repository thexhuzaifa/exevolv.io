When the Chrome Web Store rejects an extension, the email names the policy you broke and usually includes a short **violation reference ID** made of a colour and an element, such as *Purple Potassium* or *Yellow Magnesium*. Each ID maps to a section of Google's official troubleshooting page, which explains the problem and the fix. Most rejections for small extensions come from a few of them: unused permissions, a broken package, thin listing details, missing privacy information or remotely hosted code.

This guide decodes the common IDs, explains what reviewers look for, and gives a calm way to fix and resubmit.

## How review works

Every submission goes through the same mix of automated and manual checks, whether you are a new or established developer. The Chrome Web Store review page says most extensions are reviewed **within a few days**, but it can take **up to a few weeks**. If an item has been pending for **more than three weeks**, Google suggests contacting developer support.

Review tends to take longer for:

- new developers and new extensions,
- powerful permissions and significant code changes,
- broad host permissions such as `<all_urls>`,
- large or hard-to-read code,
- submissions that follow a rejection or warning.

A **rejection** means that submission did not go live. If the extension was already published, the current version stays as it is and users are not told. The email explains the policy and how to appeal.

![Decision flow for a Chrome Web Store rejection: find the violation ID in the email, look it up on the troubleshooting page, then either fix and resubmit or appeal if you believe the decision is wrong](/blog/chrome-web-store-rejection-reasons/rejection-decision.svg "Work from the violation ID, not from guesses")

## The violation IDs you are most likely to see

| ID | Policy area | Typical cause | Fix |
|---|---|---|---|
| Purple Potassium | Excessive permissions | Permissions in the manifest that the code does not use or need | Remove unused entries from `permissions`, `optional_permissions` and `host_permissions`; request the narrowest access |
| Yellow Magnesium | Functionality not working | Missing files, wrong paths, a server that was down during review, or features that do not work as described | Test the exact ZIP you uploaded; check file names and case; show clear error messages |
| Yellow Zinc | Missing or insufficient metadata | No meaningful icon, title, screenshots or description | Add real screenshots and a clear description of the main features |
| Blue Argon | Manifest V3 requirements | Remotely hosted code, such as external scripts or code run through `eval()` | Bundle all JavaScript inside the package |
| Purple Lithium | User data: disclosure | Collects user data without a working privacy policy | Add a working privacy policy link in the dashboard that covers collection, use and sharing |
| Purple Argon | User data: inaccurate declarations | Privacy tab checkboxes do not match what the code and libraries collect | Audit your code and libraries; update the declarations and policy to match |
| Red Magnesium, Red Copper, Red Lithium, Red Argon | Single purpose | Several unrelated features, injected ads, or a non-compliant new tab or search experience | Narrow to one clear purpose, or split into separate extensions |
| Yellow Potassium | Minimum functionality | The item does almost nothing itself, or relies on an external site for its claimed features | Provide a real function performed by the extension |
| Yellow Argon | Keyword stuffing | Long keyword lists or irrelevant terms in the description | Remove them and describe the extension plainly |
| Red Titanium | Obfuscation | Obfuscated code or resources (minification is allowed) | Submit readable code |

The official troubleshooting page lists more IDs, covering deceptive behaviour, prohibited content, spam, affiliate ads, deceptive installation and others. Always look up the exact ID from your email.

## Fixing the common ones

### Excessive permissions (Purple Potassium)

This is probably the most frequent rejection for first-time publishers. Go through every permission and host pattern and ask: which line of code needs this? Some practical swaps:

- Use `activeTab` if you only act on the current page after a click, instead of broad host access.
- Move rarely used permissions to `optional_permissions` and request them when the feature is used.
- Remove permissions left over from templates or earlier versions.

Our guide to [extension site access on click](/blog/chrome-extension-site-access-on-click) explains how users experience these choices.

### Broken functionality (Yellow Magnesium)

Unzip the exact package you uploaded into a fresh folder and load it as an unpacked extension in a clean Chrome profile. Check that every file the manifest references exists with the same capitalisation. If the extension needs a login or a server, make sure the reviewer can use it, and show a helpful message when the server is unreachable rather than a blank popup.

### Privacy (Purple Lithium, Purple Argon)

If the extension handles any user data, link a privacy policy in the dashboard's privacy field and fill in the Privacy tab honestly. Include data collected by any library you bundle. The troubleshooting page is clear that disclosure alone does not make unnecessary data collection acceptable; collect only what the single purpose needs. See [what an app privacy policy should include](/blog/app-privacy-policy-what-to-include) for a structure you can adapt.

### Remote code (Blue Argon)

Manifest V3 requires all executable code, such as JavaScript or WebAssembly, to ship inside the package. Data such as JSON or CSS fetched from a server does not count as code. Download libraries into your package instead of loading them from a CDN, use a bundler so remote imports end up in local files, and replace `eval()` on fetched strings with logic bundled in the extension. Google's guide to dealing with remote hosted code violations covers a few further options for narrow cases, such as sandboxed iframes.

## Appeal or resubmit?

- **If the reviewer is right**, fix the problem, check the rest of the extension against the same policy, and upload a new version.
- **If you believe the decision is wrong**, the review process page says verdicts and account suspensions are appealed with the **Appeal** button in the Developer Dashboard, and other issues go through the One Stop Support form. Support replies can take up to three days, and escalations longer than seven.

A **warning** is different from a rejection: it gives you a set period (the review page says 7 to 30 days, depending on the violation) to publish a fixed version before further action.

## Before you submit next time

Run through our [Manifest V3 publishing checklist](/blog/publishing-a-chrome-extension-manifest-v3-checklist), then check:

- Every permission is used and explained by a feature.
- The uploaded ZIP works in a clean profile.
- No remote scripts or `eval()`.
- Real screenshots and a clear description.
- Privacy policy link and Privacy tab match the code, including libraries.
- One clear purpose.

## Sources

- [Troubleshooting Chrome Web Store violations](https://developer.chrome.com/docs/webstore/troubleshooting) (Chrome for Developers)
- [Chrome Web Store review process](https://developer.chrome.com/docs/webstore/review-process) (Chrome for Developers)
- [Deal with remote hosted code violations](https://developer.chrome.com/docs/extensions/develop/migrate/remote-hosted-code) (Chrome for Developers)

Chrome blocks most pop-ups by default, so if new windows, tabs or redirects keep appearing, something is usually getting around that block: a site you gave permission to, notifications you allowed, or unwanted software on your computer. This guide helps you find which one it is and fix it.

The steps are for Chrome on a computer. Menus can look slightly different in older or newer versions.

![Decision tree for unwanted pop-ups in Chrome: check the pop-up setting, then notifications, then extensions and unwanted software](/blog/chrome-pop-ups-redirects-block/popup-decision-tree.svg "Where unwanted pop-ups usually come from")

## Pop-ups, redirects and notifications are not the same

It helps to know what you are looking at:

| What you see | What it usually is | Where to fix it |
|---|---|---|
| A new window or tab opens when you click on a page | A pop-up | Pop-ups and redirects setting |
| A page sends you to a different site on its own | A redirect | Pop-ups and redirects setting |
| Alerts in the corner of your screen, even with Chrome minimised | Website notifications | Notifications setting |
| Ads, new tabs or a changed homepage on every site | Unwanted software or a bad extension | Extensions and installed programs |

Chrome controls pop-ups and redirects with a **single setting**, so fixing one usually fixes the other.

## Step 1: Check Chrome's pop-up setting

1. Click **More** (the three dots) at the top right, then **Settings**.
2. Click **Privacy and security**, then **Site settings**.
3. Click **Pop-ups and redirects**.
4. Make sure the default is set so sites are **not** allowed to send pop-ups or use redirects.

Then look at the list of sites under **Allowed to send pop-ups and use redirects**. If any site there is one you do not recognise or do not need:

1. Click **More** next to the site.
2. Choose **Block**.

### Block a site that is not listed

1. Next to **Not allowed to send pop-ups or use redirects**, click **Add**.
2. Enter the site address and click **Add**.

To cover a whole domain and all its subdomains, Chrome accepts a pattern such as `[*.]example.com`.

## Step 2: Allow pop-ups only where you need them

Some sites genuinely need pop-ups, for example a bank's statement viewer, a payment window or a sign-in box. When Chrome blocks one, a **Pop-up blocked** icon appears in the address bar.

1. Click **Pop-up blocked** in the address bar.
2. Click the link for the pop-up you want to see.
3. To always allow pop-ups on that site, choose **Always allow pop-ups and redirects from** that site, then **Done**.

Only do this for sites you trust. Allowing pop-ups on a streaming or download site is a common way people end up with endless ad windows.

## Step 3: Check notifications

If the "pop-ups" appear in the corner of your screen, or even when Chrome is closed or minimised, they are almost certainly **website notifications**, not pop-ups. Google's help page lists this as the first thing to check when pop-ups keep appearing.

To stop them from one site, open the site, click **View site information** to the left of the address, and choose **Block** next to **Notifications**. For the full clean-up, see [how to stop annoying website notifications in Chrome](/blog/stop-website-notifications-chrome).

## Step 4: Look for unwanted software

Google lists these as signs that unwanted software may be on your computer:

- Pop-up ads and new tabs that will not go away.
- Your Chrome homepage or search engine keeps changing without your permission.
- Unwanted Chrome extensions or toolbars keep coming back.
- Alerts about a virus or an infected device.

If you see these, work through the following:

1. **Review your extensions.** Open **More**, then **Extensions**, then **Manage extensions**. Remove anything you did not install on purpose or no longer use. Look-alike extensions are common, so our guide on [spotting fake and copycat extensions](/blog/spot-fake-copycat-chrome-extensions) can help you judge.
2. **Remove unwanted programs.** On Windows, open **Start**, then **Settings**, then **Apps**, then **Installed apps**, and uninstall anything you do not recognise or recently installed alongside a free download. On a Mac, check your Applications folder.
3. **Reset Chrome's settings.** Open **More**, then **Settings**, then **Reset settings**, then **Restore settings to their original defaults**, and confirm with **Reset settings**. After a reset you will need to turn some extensions back on. Only re-enable the ones you trust.
4. **Run a scan** with your security software.

If your search engine is the main problem, our guide on [fixing a hijacked Chrome search engine](/blog/chrome-search-engine-hijacked-fix) goes into more detail.

## Fake "allow" and "you have won" pages

Some redirects lead to pages that try to trick you into a next step: "Click Allow to continue", "Your computer is infected, call this number", or "You have won a prize". The safest response is the same every time:

- Do not click anything on the page, including its close buttons.
- Close the tab using the tab's own **X** or `Ctrl + W` (`⌘ + W` on a Mac).
- If the page will not let you leave, close Chrome completely and reopen it. When Chrome offers to restore tabs, do not restore that one.

Turning on stronger browser protection also helps. Our guide to [Chrome's Enhanced Safe Browsing](/blog/chrome-enhanced-safe-browsing) explains what it adds.

## If you run a website

If Chrome blocks pop-ups on your own site and you do not know why, Google points site owners to the **Abusive Experience Report**, which shows issues it has found on your site.

## Checklist

- Set **Pop-ups and redirects** to block by default.
- Remove unknown sites from the allowed list.
- Allow pop-ups only on trusted sites that need them.
- Block notifications from sites you do not want alerts from.
- Remove unknown extensions and programs, then reset Chrome if problems continue.
- Close scam pages with the tab's own close button, never the page's.

## Sources

- [Block or allow pop-ups in Chrome](https://support.google.com/chrome/answer/95472?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Remove unwanted ads, pop-ups and malware](https://support.google.com/chrome/answer/2765944?hl=en-na&co=GENIE.Platform%3DDesktop) (Google Chrome Help)

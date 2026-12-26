You type a search into Chrome's address bar and land on an unfamiliar search site covered in ads. Or every new tab opens a page you never chose. This is usually called a **browser hijack**, and it is almost always caused by an extension or a program on your computer that changed Chrome's settings.

The fix has two parts: remove whatever made the change, then put your settings back. If you only do the second part, the change tends to come back the next time Chrome starts.

![Flow diagram: check for management, remove the extension, remove unwanted programs, fix search and startup settings, then reset Chrome if it returns](/blog/chrome-search-engine-hijacked-fix/hijack-fix-flow.svg "Work from the cause to the settings, not the other way round")

## Signs that Chrome has been hijacked

Google lists these as signs of unwanted software or malware in Chrome:

- Pop-up ads and new tabs that will not go away.
- Your homepage or search engine keeps changing without your permission.
- Unwanted extensions or toolbars keep coming back.
- Your browsing is redirected to unfamiliar pages or ads.
- Alerts telling you that your device has a virus.

One of these on its own can have an innocent cause. Several together, or a change that keeps reappearing, point to something installed on your machine.

## Step 1: Check whether Chrome is managed

Open the three-dot **More** menu and look at the bottom. If it says **Managed by your organization**, a policy is controlling some settings. On a work or school computer that is normal, and your administrator may have set the search engine for you.

On a personal computer, it can be a sign that a program has installed policies. Type `chrome://management` in the address bar to see what is managed, and `chrome://policy` to see the policies themselves. Look for search, homepage or startup entries you do not recognise. If you did not expect management at all, Google's advice is to remove unwanted programs and extensions, reset Chrome, then restart Chrome and your device.

## Step 2: Remove suspicious extensions

Extensions are the most common cause, because Chrome lets an extension replace the homepage, the default search engine or the startup page. Chrome's developer documentation describes this as the "settings override" feature, available on Windows and Mac.

1. Open **More > Extensions > Manage extensions**.
2. Turn off any extension you do not remember installing, especially ones with names like "search", "new tab", "PDF converter" or "weather" that you did not choose.
3. Test a search. If the problem is gone, select **Remove** on the culprit.
4. If you are unsure which one it is, turn them all off and re-enable them one at a time.

Before reinstalling anything, read our guide on [spotting fake copycat Chrome extensions](/blog/spot-fake-copycat-chrome-extensions). Hijackers often pose as useful tools.

## Step 3: Remove unwanted programs

Some hijackers are desktop programs that reinstall the extension or rewrite Chrome's settings each time you start the computer.

- **Windows:** open **Start > Settings > Apps > Installed apps**, find anything you do not recognise (sort by install date to spot recent arrivals), then choose **Uninstall**.
- **Mac:** open **Finder > Applications**, move unrecognised apps to the Bin (Trash), then empty it.

Be careful not to remove drivers or software from your computer's manufacturer just because the name is unfamiliar. Search for the exact name first if you are not sure.

## Step 4: Fix your search engine and startup pages

Now set things back the way you want them.

**Default search engine**

1. Open **More > Settings > Search engine**.
2. Next to "Search engine", select **Change** and pick the one you want.
3. Open **Manage search engines and site search**. Under the site search list, use the **More** menu next to any entry you do not recognise and choose **Delete** or **Deactivate**.

**Startup page and homepage**

1. In **Settings**, open **On startup** and choose **Open the New Tab page**, or **Open a specific page or set of pages** and remove any page you did not add.
2. Under **Appearance**, check **Show Home button**. If it points to a strange address, switch it to the **New Tab page** or your own choice.

If an option is greyed out, something is still controlling it. Go back to steps 1 to 3.

## Step 5: Reset Chrome if the problem returns

If the change keeps coming back, reset Chrome's settings:

1. Open **More > Settings > Reset settings**.
2. Select **Restore settings to their original defaults**, then **Reset settings**.

Google says a reset restores Chrome's settings to their original defaults and turns off your extensions. Afterwards, go to **More > Extensions > Manage extensions** and turn back on only the ones you trust.

Google recommends checking for unwanted programs before resetting, otherwise the program can simply change the settings again.

## Phones and other browsers

On Android, extensions are not the usual cause. If the search engine changes, check it in Chrome under **More > Settings > Search engine**, then review recently installed apps and uninstall any you do not recognise. The same principle applies to Edge and Firefox: remove the add-on or program first, then fix the settings.

## Prevent it happening again

- Install extensions only from the Chrome Web Store, and check the publisher, reviews and permissions first. Our guide on [checking extension permissions before installing](/blog/check-chrome-extension-permissions-before-installing) explains what to look for.
- When installing free software, choose the custom or advanced option and untick any bundled "offers".
- Keep Safe Browsing turned on, which warns about known dangerous downloads and extensions.
- Review your extensions every few months and remove those you no longer use.

## Quick checklist

- Check the **More** menu for "Managed by your organization".
- Turn off and remove unknown extensions.
- Uninstall unknown programs on Windows or Mac.
- Set your search engine, startup pages and Home button again.
- Reset Chrome settings if it keeps coming back, then re-enable only trusted extensions.

## Sources

- [Remove unwanted ads, pop-ups & malware](https://support.google.com/chrome/answer/2765944?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Set default search engine and site search shortcuts](https://support.google.com/chrome/answer/95426?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Check if your Chrome browser is managed](https://support.google.com/chrome/answer/9281740?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Overriding Chrome settings](https://developer.chrome.com/docs/extensions/reference/manifest/chrome-settings-override) (Chrome for Developers)

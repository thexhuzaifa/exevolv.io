Websites cannot switch on your camera, microphone or location in Chrome without permission. Chrome asks the first time a site wants one of them, and remembers your answer. The trouble is that those answers pile up over months, and it is easy to forget which sites you said yes to.

This guide shows where those permissions live, how to change them for every site or just one, and what to do when a site that should work keeps saying it cannot reach your camera.

![Diagram showing two layers of permission: the operating system must allow Chrome, and Chrome must allow the website, before a site can use the camera, microphone or location](/blog/chrome-site-permissions-camera-microphone-location/two-permission-layers.svg "Two gates: your device lets Chrome in, then Chrome lets the site in")

## How the permission prompt works

When a site asks for your camera or microphone, Chrome shows a prompt near the address bar. Depending on your version, you will see choices such as:

- **Allow while visiting the site**: the site can use it while you are on it.
- **Allow this time**: a one-off permission for this visit.
- **Never allow**: the site is blocked and Chrome stops asking.

For location, Chrome asks by default whenever a site wants it. Google notes that when you allow a site, Chrome sends information to Google Location Services to estimate where you are and then passes that estimate to the site.

A site you have allowed to use your camera or microphone can only start recording while you are on it. It cannot begin recording from a different tab or app. Even so, there is little reason to leave permanent access with a site you used once.

## Change permissions for every site (computer)

1. Open the three-dot **More** menu, then **Settings**.
2. Select **Privacy and security**, then **Site settings**.
3. Under **Permissions**, choose **Camera**, **Microphone** or **Location**.
4. Pick the default behaviour you want. Asking first is the sensible default for most people.

The same page lists the sites you have allowed and the sites you have blocked. Select the delete icon next to a site to remove its saved permission, so it has to ask again next time.

To see everything in one place, open **Site settings** and select **View permissions and data stored across sites**. This is a good monthly or quarterly check.

## Change permissions for one site (computer)

This is quicker when you are already on the site.

1. Click the icon to the left of the web address, labelled **View site information**.
2. Select **Site settings**.
3. Change the setting for **Camera**, **Microphone** or **Location**.

Changes save automatically. If you see a **Reset permissions** button, it undoes the choices you made for that site.

## Change permissions on Android

1. Open Chrome, tap **More**, then **Settings**.
2. Under **Advanced**, tap **Site settings**.
3. Tap **Location**, or the camera and microphone entries, then adjust the default or individual sites.

For one site, open it, tap **More**, then **Site controls**, then **Permissions**. Tap a permission to change it, or tap **Reset permissions** to clear them all for that site.

Android also has its own permissions for the Chrome app itself. If Chrome is not allowed to use the camera in Android's settings, no website can use it either. Our guide to [reviewing Android app permissions](/blog/review-android-app-permissions) covers that layer.

## When a site says your camera or microphone is blocked

Video calls are the usual place this shows up. Work through these checks in order:

1. **Check the site permission.** Click **View site information** and make sure camera and microphone are set to **Allow**.
2. **Check your computer's settings.** If Chrome shows a prompt with **Open settings**, follow it and turn on camera or microphone access for Chrome. On Windows and Mac, the system controls which apps may use the camera and microphone, separately from Chrome. You may need to restart Chrome after changing it.
3. **Check the device selected.** Make sure the right camera and microphone are chosen in your computer's settings and in the call itself. A headset or external webcam may not be the default device. Google's help page links to Microsoft's and Apple's instructions for this.
4. **Close other apps.** Another program using the camera can stop Chrome from getting it.

For location, Chrome may say that location is turned off in your Windows or Mac system preferences. Select **System settings** in that message and follow the instructions.

## Chrome tidies up old permissions for you

Google says Chrome removes permissions from sites you have not used recently, to protect your data. That helps, but it is not a replacement for a manual review, especially for sites you visit often but no longer need to trust with your camera.

## Location: what sites know without permission

Blocking location stops a site from getting the estimate Chrome provides. It does not make you invisible. Websites can still make a rough guess about your country or city from your IP address, and they can read your time zone and language settings. If you want to understand those other signals, our guide on [time zone mismatches with proxies](/blog/time-zone-mismatch-proxy) explains what pages can read.

## Other permissions worth checking

While you are in **Site settings**, look at:

- **Notifications**: a common source of spammy pop-ups. See our guide on [stopping website notifications in Chrome](/blog/stop-website-notifications-chrome).
- **Pop-ups and redirects**, **Automatic downloads** and **Clipboard**, which are easy to allow by accident.

## Checklist

- Set camera, microphone and location to ask before allowing.
- Remove sites you no longer use from the allowed lists.
- Use **View site information** to fix a single site quickly.
- If a call still cannot reach your camera, check your computer's or phone's own privacy settings for Chrome.
- Repeat the review every few months.

## Sources

- [Use your camera and microphone in Chrome](https://support.google.com/chrome/answer/2693767?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Change site settings permissions](https://support.google.com/chrome/answer/114662?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Manage your location settings in Chrome](https://support.google.com/chrome/answer/142065?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)

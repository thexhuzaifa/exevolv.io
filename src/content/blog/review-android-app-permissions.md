You can see and change every permission an app has on Android in a couple of minutes. Open **Settings > Apps**, choose an app and tap **Permissions** to review it app by app, or open the **Permission manager** to see, for example, every app that can use your microphone. The privacy dashboard then shows which apps actually used sensitive permissions recently. Removing access you do not need is one of the simplest privacy improvements you can make on a phone.

Menus differ between phone makers and Android versions. The paths below follow Google's Android help pages; on some phones the same options sit under slightly different names, and the Settings search bar is the quickest way to find them.

## Step 1: Check one app's permissions

1. Open **Settings** and tap **Apps**.
2. Tap the app. If it is not listed, tap **See all apps** first.
3. Tap **Permissions**. You will see what is allowed and what is not.
4. Tap a permission and choose a new setting.

For location, camera and microphone, Android offers more than a simple yes or no:

| Option | What it means |
|---|---|
| All the time | Location only: the app can use it even when you are not using the app |
| Allow only while using the app | Only while the app is open and in use |
| Ask every time | The app must ask each time you open it |
| Don't allow | No access, even while the app is open |

**Allow only while using the app** is the right choice for most apps that need location, such as maps or food delivery. Very few apps genuinely need **All the time**.

![Diagram of the review flow: open Settings Apps, pick an app, open Permissions, ask whether the app needs this to do its job, then keep, change to while-using or ask every time, or remove](/blog/review-android-app-permissions/permission-review-flow.svg "For each permission, ask whether the app needs it to do its job")

## Step 2: Review by permission type

Going app by app takes a long time. It is often quicker to look at one sensitive permission and see every app that has it.

1. Open **Settings**, tap **Security & privacy**, then **Privacy**, then **Permission manager**.
2. Tap a permission type.
3. Tap any app that should not be on the list and change its setting.

Start with the permissions that reveal the most about you:

- **Location** and **Microphone** and **Camera**
- **Contacts**, **Call logs**, **SMS** and **Phone**
- **Files**, which can mean access to all files on the device
- **Photos and videos**
- **Health, Wellness, Fitness** and **Physical activity** (on Android 15 and earlier the health category may appear as "Body Sensors")
- **Nearby devices**, which lets apps find, connect to and work out the relative position of nearby devices

## Ask one question for each permission

For every permission, ask: **does this app need this to do the job I use it for?**

- A torch app does not need your contacts.
- A calculator does not need your location.
- A PDF tool needs the files you choose, not your call log.
- A messaging app needs the microphone for voice notes, but probably only while you are using it.

If you are unsure, remove the permission. A well-built app will ask again, with an explanation, when you use a feature that needs it. If an app refuses to work at all without unrelated permissions, consider whether you need that app. Our guide to [checking Chrome extension permissions](/blog/check-chrome-extension-permissions-before-installing) uses the same reasoning for browser add-ons.

## Step 3: Look at what apps actually used

The **privacy dashboard** shows which apps accessed sensitive permissions and when.

1. Open **Settings**.
2. Tap **Security & privacy** or **Privacy** (you may need to tap **Privacy** again).
3. Tap **Privacy dashboard**.

It covers the last 7 days on Android 13 and the last 24 hours on Android 12. Tap a permission such as camera, microphone or location to see which apps used it, and tap an app to change its access. An app using your microphone at times when you were not using it is a good reason to investigate.

## Step 4: Switch off camera or microphone completely

For moments when you want a hard stop, Android can block all apps from the camera or microphone at once:

1. Open **Settings > Security & privacy > Privacy > Privacy controls**.
2. Turn off **Camera access** or **Microphone access**.

Remember to switch it back on before a video call.

## Let Android tidy unused apps

Android can automatically remove permissions from apps you have not used for a long time, along with deleting their temporary files and stopping their notifications. To check this is on for an app, open **Settings > Apps**, choose the app and make sure **Pause app activity if unused** is turned on. You can review affected apps under **Apps > Unused apps**.

## Be careful with "restricted settings"

Some settings are powerful enough that Android locks them for newly installed apps. Accessibility access is the main example: an app with it can read your screen and act on your behalf. Google explains that harmful apps may push you to enable such settings, often after an unexpected message about a missed delivery or voicemail.

If an app asks you to go to **Settings > Apps**, open the three-dot menu and choose **Allow restricted settings**, only do it when you trust the developer and understand why the app needs it, such as a genuine accessibility tool. If you were asked by a stranger, a text message or a caller, stop. See also our guide to [spotting phishing emails](/blog/spot-phishing-emails).

## Make it a habit

A quick review every few months, and after installing new apps, keeps permissions under control. It is also worth checking the **Data safety** section on an app's Google Play page before installing, which describes what data the developer says it collects and shares.

## Quick checklist

- Review sensitive permissions in **Permission manager**: location, microphone, camera, contacts, SMS, files.
- Use **Allow only while using the app** or **Ask every time** instead of permanent access.
- Remove anything an app does not need for the job you use it for.
- Check the **privacy dashboard** for unexpected use.
- Keep **Pause app activity if unused** on.
- Never allow restricted settings because a stranger asked you to.

## Sources

- [Change app permissions on your Android phone](https://support.google.com/android/answer/9431959?hl=en) (Android Help)
- [Manage permissions from the privacy dashboard](https://support.google.com/android/answer/13530434) (Android Help)
- [Manage unused apps on your Android device](https://support.google.com/android/answer/13627979?hl=en) (Android Help)
- [Learn about restricted settings](https://support.google.com/android/answer/12623953?hl=en) (Android Help)

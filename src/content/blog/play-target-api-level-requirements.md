Google Play requires every app to target a recent version of Android. Under the current rules in Play Console Help, **new apps and app updates for phones and tablets must target Android 16 (API level 36) or higher**, a requirement that started on **31 August 2026**. Apps that are not updated must target at least **Android 15 (API level 35)** to stay available to new users on newer Android versions.

This guide explains the two parts of the rule, the different levels for Wear OS, TV, Automotive and XR, what happens if you miss the deadline, and how to plan the upgrade. Google moves these numbers up roughly once a year, so always check the official page before you rely on a specific level.

## The policy in one sentence

Google Play's Target API Level Policy says new apps and app updates must target an API level **within one year** of the latest major Android release, and existing apps that are not updated must target a level **within two years** to remain visible to new users. The exact levels and dates for each year are published in the Play Console Help article on target API level requirements.

## Current requirements (from 31 August 2026)

| App type | New apps and updates must target | Existing apps need at least this to reach new users on newer devices |
|---|---|---|
| Phones and tablets | Android 16 (API 36) | Android 15 (API 35) |
| Wear OS | Android 15 (API 35) | Android 14 (API 34) |
| Android Automotive OS | Android 15 (API 35) | Android 12L (API 32) |
| Android TV | Android 14 (API 34) | API 34 or API 33 (the two official pages differ) |
| Android XR | Android 14 (API 34) | Android 14 (API 34) |

The two official pages word the existing-app thresholds for TV slightly differently, so treat that row as something to confirm in your own Play Console. For phone and tablet apps, both pages agree: **36 for submissions, 35 to stay discoverable**.

![Timeline showing that from 31 August 2026 new apps and updates must target API 36, existing apps below API 35 lose visibility to new users on newer devices, and an extension was available until 1 November 2026](/blog/play-target-api-level-requirements/target-api-timeline.svg "How the 2026 target API deadlines fit together")

## What the two rules actually do

**The submission rule** is a hard block. If your new app or update targets a lower level than required, Play Console will not let you submit it. You find this out at release time, which is the worst moment, so check before you start a release.

**The availability rule** is softer but still serious. If an existing app targets too low a level, Play Console Help says it will only be available on devices running an Android version **the same as or lower than** your target. In practice, people on newer phones can no longer find or install it. Users who already installed the app keep it and can reinstall it.

## Extensions and exceptions

Google offered an **extension to 1 November 2026** for developers who needed more time, requested through a form in Play Console. Non-compliant apps receive a policy warning in Play Console notifications, and the extension form was linked from there and from the warning on the **Policy status** page. As of late December 2026 that extension date has passed, so if your app still targets an old level, plan the update now rather than looking for more time.

The only listed exception is **permanently private apps** that are restricted to users in one organisation and meant for internal distribution. Not updating the app is not an exception: it simply means the availability rule applies.

## How to check and change your target

Your target is set in your module's Gradle file. In a Kotlin DSL project it looks like this:

```kotlin
android {
    compileSdk = 36

    defaultConfig {
        targetSdk = 36
    }
}
```

You also need a matching `compileSdk` and an up-to-date Android Gradle Plugin that supports it. Android Studio's SDK Manager must have the Android 16 platform installed.

To check what an existing app targets, look at the `targetSdk` value in the code you last released. Play Console also flags published apps that fall behind, through a warning on the **Policy status** page and in your inbox.

## A safe upgrade plan

Google recommends starting at least three months before a deadline, because behaviour changes can break things you do not expect. A practical order:

1. **Read the behaviour changes** for every version you are jumping. If you go from 34 to 36, read the Android 15 and Android 16 "behaviour changes: apps targeting" pages on developer.android.com.
2. **Update your SDKs first.** Ads, analytics, billing and push libraries often need new versions to support a new target. An outdated SDK is a common reason an app fails after the bump.
3. **Raise `compileSdk`, then `targetSdk`.** Fix compile errors and deprecation warnings before you change behaviour.
4. **Test the risky areas:** runtime permissions (deny each one and check the app does not crash), background work, notifications, alarms and jobs, file sharing and media access, and edge-to-edge layouts.
5. **Ship to a test track first.** Use internal or closed testing and check pre-launch reports for crashes on recent Android versions.
6. **Roll out gradually** with a staged release so you can halt it if crash rates rise.

If you use a cross-platform framework such as Flutter or Unity, the target is usually set in the framework's Android project or build settings. Upgrade the framework and its plugins first, since they must support the new level too.

## Common mistakes

- **Raising `targetSdk` without testing.** The app compiles, but a permission or background behaviour change breaks a core feature.
- **Forgetting old apps.** An app you have not touched in two years quietly disappears for users on new phones.
- **Leaving it until release day.** The submission block appears only when you try to publish an update, often when you need a quick fix out.
- **Ignoring warnings in Play Console.** The policy warning and inbox messages are your early notice.

## Checklist

- Every app's current target noted, including apps you have not updated in a while.
- Phone and tablet apps target API 36 for any new release.
- Any app below API 35 scheduled for an update.
- SDKs and frameworks upgraded before the target bump.
- Behaviour changes for each skipped version read and tested.
- Release goes through a test track with pre-launch reports first.

For other release blockers, see our guide to [common reasons Google Play rejects an app](/blog/common-google-play-policy-rejections).

## Sources

- [Target API level requirements for Google Play apps](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en) (Play Console Help)
- [Google Play's Target API Level Policy](https://support.google.com/googleplay/android-developer/answer/16561298?hl=en) (Play Console Help)
- [Meet Google Play's target API level requirement](https://developer.android.com/google/play/requirements/target-sdk) (Android Developers)

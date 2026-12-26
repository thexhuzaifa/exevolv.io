If your Android app shows AdMob ads to users in the European Economic Area, the UK or Switzerland, Google requires a **Google-certified consent management platform** that works with the IAB Transparency and Consent Framework before those users can get personalised ads. The simplest way to meet that for an app is Google's own **User Messaging Platform (UMP) SDK**, paired with a consent message you create in AdMob's **Privacy & messaging** section.

This guide walks through the setup for Android: creating the message, adding the SDK, requesting consent on every launch, adding a privacy options entry point and testing it. Steps and versions are taken from Google's current documentation, which is updated regularly, so check it before you ship.

## Why you need it

AdMob Help says that publishers using AdMob, AdSense or Ad Manager must use a Google-certified CMP integrated with the TCF when serving **personalised** ads in the EEA and UK (enforced from 16 January 2024) and in Switzerland (from 31 July 2024). Only traffic from a certified CMP is eligible for personalised ads; other traffic may still get non-personalised or limited ads where supported.

Google's European regulations messages, created in Privacy & messaging, are certified under this requirement, and the UMP SDK is how an app shows them.

![Flow on app launch: request consent info update, load and show the consent form if required, then check canRequestAds before initialising and loading ads; a privacy options button appears when required](/blog/admob-ump-consent-setup/ump-consent-flow.svg "The UMP flow on every app launch")

## Step 1: Create the message in AdMob

You need an approved AdMob account. Then:

1. Sign in to AdMob and open **Privacy & messaging**.
2. On the **European regulations** card, select **Create** (or **Manage**, then **Create message** if you have one already).
3. Under apps, choose **Select apps**, pick the apps that should show the message and confirm.
4. Set a **default language** and any **additional languages** your app supports.
5. Under **User choices**, decide whether to show the **Do not consent** button, and optionally a **Close (do not consent)** icon.
6. Under **Targeting**, choose **Countries subject to GDPR (EEA, UK, and Switzerland)** or **Everywhere**.
7. Give the message an internal name, review the text, add your **privacy policy URL**, and select **Publish**.

The SDK shows the message linked to your app's AdMob app ID, so it must be published, not left as a draft.

## Step 2: Add the SDK and your app ID

Add the UMP dependency to your app-level Gradle file. At the time of writing, Google's Android guide uses version 4.0.0:

```kotlin
dependencies {
    implementation("com.google.android.ump:user-messaging-platform:4.0.0")
}
```

Make sure your `AndroidManifest.xml` contains your AdMob app ID inside `<application>`, as it already will if you use the Mobile Ads SDK:

```xml
<meta-data
    android:name="com.google.android.gms.ads.APPLICATION_ID"
    android:value="ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy"/>
```

## Step 3: Request consent on every launch

Google's guide says to request an update of the user's consent information **at every app launch**, and not to rely on consent you cached yourself. Then load and show the form if one is required. A minimal version in an activity looks like this:

```kotlin
private lateinit var consentInformation: ConsentInformation

override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)

    val params = ConsentRequestParameters.Builder().build()
    consentInformation = UserMessagingPlatform.getConsentInformation(this)
    consentInformation.requestConsentInfoUpdate(
        this,
        params,
        {
            UserMessagingPlatform.loadAndShowConsentFormIfRequired(this) { formError ->
                // Consent has been gathered (or no form was needed).
                if (consentInformation.canRequestAds()) initializeAds()
            }
        },
        { requestError ->
            // Consent info could not be updated.
        }
    )

    // Ads may be requested using consent from a previous session.
    if (consentInformation.canRequestAds()) initializeAds()
}
```

Two points from Google's guide matter here:

- `canRequestAds()` returns `false` until `requestConsentInfoUpdate()` has been called, and you check it in two places. Use a flag in `initializeAds()` so the Mobile Ads SDK is only initialised once.
- If an error occurs, the SDK falls back to the consent status from the previous session.

## Step 4: Add a privacy options entry point

Users must be able to change their choice later. After the consent update, check whether an entry point is required:

```kotlin
val required = consentInformation.privacyOptionsRequirementStatus ==
    ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED
```

If it is required, show a visible option, typically **Privacy settings** in your app's settings screen. When the user taps it, call `UserMessagingPlatform.showPrivacyOptionsForm(activity) { formError -> }`. If it is not required, keep the option hidden.

## Step 5: Test it properly

You will not see the form from outside Europe unless you force it:

1. Run the app once and look in Logcat for the message containing your **hashed device ID** (it mentions `addTestDeviceHashedId`).
2. Build debug settings with that ID and a forced region:

```kotlin
val debugSettings = ConsentDebugSettings.Builder(this)
    .setDebugGeography(ConsentDebugSettings.DebugGeography.DEBUG_GEOGRAPHY_EEA)
    .addTestDeviceHashedId("TEST-DEVICE-HASHED-ID")
    .build()

val params = ConsentRequestParameters.Builder()
    .setConsentDebugSettings(debugSettings)
    .build()
```

3. To see the first-launch experience again, call `consentInformation.reset()`. Google says this is for testing only and must not stay in production code.

Debug settings only work on test devices, and according to the guide emulators count as test devices by default from SDK version 2.2.0. Remove the debug code before release, and keep using [test ads](/blog/admob-invalid-traffic-prevention) while you check the flow.

## Troubleshooting: NOT_REQUIRED

If the SDK reports `ConsentStatus.NOT_REQUIRED` when you expect a form, Google lists three usual causes:

- your AdMob account is not approved yet,
- the device is outside the regions your message targets (use a forced debug geography),
- no **published** message is linked to your app ID.

## Flutter and Unity

Google publishes separate UMP setup guides for Flutter and Unity on its AdMob developer site. The method names differ by framework, so follow the guide for the framework you build with rather than copying the Android code above.

## Update your privacy policy too

Consent is only one part of the picture. Your privacy policy should name AdMob and your other ad partners and explain users' choices. See [what an app privacy policy should include](/blog/app-privacy-policy-what-to-include).

## Checklist

- European regulations message created, linked to the right apps and **published**.
- UMP dependency added; AdMob app ID in the manifest.
- Consent info requested on every launch, before ads load.
- Mobile Ads SDK initialised once, only when `canRequestAds()` is true.
- Privacy options entry point shown when required.
- Tested with a forced EEA geography; debug code removed before release.

## Sources

- [Set up UMP SDK (Android)](https://developers.google.com/admob/android/privacy) (Google for Developers)
- [Create a European regulations message for apps](https://support.google.com/admob/answer/10113207?hl=en) (Google AdMob Help)
- [Google consent management requirements for serving ads in the EEA, the UK, and Switzerland](https://support.google.com/admob/answer/14189727?hl=en) (Google AdMob Help)

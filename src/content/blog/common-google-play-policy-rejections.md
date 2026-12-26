Most Google Play rejections are not mysterious. They usually come down to a handful of repeat problems: reviewers cannot get past a login screen, the app crashes or does not do what the listing says, the store listing is misleading, or an **App content** declaration does not match the app. Each has a clear fix.

This guide goes through the common causes Google itself names, how to read a rejection, and how to resubmit without repeating the mistake.

## First, read the rejection properly

Open your app in Play Console and select **Policy status** in the left menu. The status tells you how serious the action is:

| Status | What it means |
|---|---|
| Rejected | The update was not approved. Your last published version stays live. |
| Removed | The app is not available until you submit a compliant update. |
| Suspended | The app is no longer available. You can appeal from the Policy status page. |

The email and the Policy status details name the policy and often give an example, such as a screenshot or the screen where the problem appeared. Read that carefully before changing anything. Google's guidance is not to republish until the violation is fixed, and Play Console Help warns that **multiple rejections may lead to suspension**, so a careless resubmission is risky.

![Decision flow: read the policy named in Policy status, identify whether the issue is access, functionality, listing or declarations, fix the app and the declaration, test, then resubmit](/blog/common-google-play-policy-rejections/rejection-fix-flow.svg "A calm way to work through a rejection")

## 1. Reviewers could not sign in

If any part of your app sits behind a login, membership, location check or other gate, reviewers need a way in. Google's **Login Credentials** guidance says that without an active demo account and valid login details, the app cannot be reviewed and may be rejected.

**Fix:** go to **Monitor and improve > Policy and programs > App content**, open **Sign-in details**, and add instructions. Provide a working username and password that does not expire, any one-time codes or steps, and use the extra instructions field for anything unusual (for example, if an account needs approval or a special region). Play Console Help says you can add up to five sets of instructions. Test the details yourself on a fresh install before you submit.

## 2. Broken functionality and crashes

Google rejects apps that do not work as expected under its **Broken Functionality** policy, and it expects apps to load correctly, respond quickly and not crash.

**Fix:**

- Check crashes and ANRs (app not responding errors) in Play Console's quality reports.
- Run pre-launch reports on a test track to see the app on a range of devices.
- Test with no network, with permissions denied, on a small screen and on the latest Android version.
- Remove placeholder screens, "coming soon" buttons and features that need a server that is not live yet.

## 3. A misleading or low-quality store listing

The **Metadata** policy covers store listing information that is misleading, non-descriptive, irrelevant, excessive or inappropriate. Play Console Help also flags listings that promise features the app does not have, or use misleading screenshots.

**Fix:**

- Screenshots must show your real app. Avoid mock-ups that look nothing like it.
- Describe what the app actually does. Remove features that are planned but not built.
- No keyword lists, repeated words or references to other brands to catch searches.
- As a matter of good practice, avoid claims you cannot back up, such as "number one", and ratings or awards in graphics that are not real.
- Make sure the title and icon do not imitate another app or company.

## 4. App content declarations that do not match the app

Before review, every app must complete the **App content** section. The declarations Google lists include:

- **Privacy policy:** required for every app, linked in Play Console and inside the app, at a public URL that is a normal web page, not a PDF.
- **Ads:** declare whether the app contains ads, including from SDKs.
- **Sign-in details:** as above.
- **Target audience and content:** your app's target age groups. Including children brings in the Families policy requirements.
- **Content ratings:** complete the questionnaire.
- **Permissions declaration form:** needed for some high-risk or sensitive permissions, such as SMS or Call Log.
- **Data safety:** what data the app collects and shares.

A mismatch is a common reason for rejection: the ads declaration says "No" but an ad SDK is included, the privacy policy does not mention the data the app sends, or the app requests a sensitive permission it does not need. Our guides to the [Data safety form](/blog/google-play-data-safety-form-guide) and [what an app privacy policy should include](/blog/app-privacy-policy-what-to-include) cover the two that trip people up most.

**Fix:** audit every SDK and permission in the build, remove anything you do not use, and update the declarations, privacy policy and app together in one release.

## 5. Sensitive permissions without a clear reason

Permissions such as SMS, Call Log and other sensitive access are evaluated during release, after you upload your app bundle. If your core feature does not genuinely need them, you will be asked to remove them or justify them.

**Fix:** remove the permission and any library that adds it (check your merged manifest), or complete the declaration form with an honest, specific explanation of the feature that needs it. If you collect data in a way users might not expect, Google's User Data policy also requires an in-app prominent disclosure before the permission request.

## 6. Technical requirements

Some rejections are not policy judgements but technical blocks, such as targeting an old API level. See our guide to [Google Play target API level requirements](/blog/play-target-api-level-requirements). New personal accounts also have to complete [closed testing before production](/blog/play-console-closed-testing-requirement).

## How to resubmit

1. Identify the exact policy and the screen or element involved.
2. Fix the cause in the app, not only the wording of the listing.
3. Update every related declaration and the privacy policy.
4. Test on a fresh install, ideally through a test track with pre-launch reports.
5. Increase the version code, upload the new bundle and submit.
6. If you believe the decision was a mistake, use the appeal route linked from Policy status instead of resubmitting the same build.

## Checklist

- Sign-in details work on a fresh install and do not expire.
- No crashes, placeholder screens or dead buttons.
- Screenshots and description match the real app.
- Ads, target audience, content rating and Data safety answers are accurate.
- Privacy policy is a public web page, names the app or developer, and is linked in the app.
- Only the permissions the core feature needs.

## Sources

- [Helpful tips to get your app published on Google Play](https://support.google.com/googleplay/android-developer/answer/15191715?hl=en) (Play Console Help)
- [Prepare your app for review](https://support.google.com/googleplay/android-developer/answer/9859455?hl=en) (Play Console Help)
- [Check your app's policy status](https://support.google.com/googleplay/android-developer/answer/9842754?hl=en-IN) (Play Console Help)
- [User Data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en) (Play Console Help)

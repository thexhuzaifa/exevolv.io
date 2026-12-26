Every app on Google Play has a **Data safety** section on its store listing. Users see it before they install, and Google uses it to check that apps are honest about the data they handle. For indie developers, it is also one of the most common sources of policy warnings: an answer in the form does not match the privacy policy, or a third-party SDK collects data the developer forgot to declare.

This guide walks through what the form asks and how to answer it accurately. Google updates its policies and form wording from time to time, so confirm details in Play Console Help before you submit.

## What the Data safety form is for

The form produces the "Data safety" summary on your store listing. It tells users:

- what types of data your app **collects**,
- what data it **shares** with third parties,
- whether data is **encrypted in transit**,
- whether users can **request deletion** of their data,
- and, for some categories, the purposes the data is used for.

You fill it in under **App content** in Play Console. You are responsible for its accuracy, including data handled by libraries you include.

## Collected vs shared: the key distinction

Google defines these terms specifically, and they are where most confusion lives.

- **Collected** means data is transmitted off the user's device (to your server or a third party's).
- **Shared** means data is transferred to a third party, outside of a few exceptions.

Data that is only processed **on the device** and never leaves it does not count as collected. An offline PDF converter that never uploads files does not collect those files.

![Decision tree: if data does not leave the device it is not collected; if it does, it is collected; if collected data goes to a third party it is shared unless an exception applies](/blog/google-play-data-safety-form-guide/collected-vs-shared-decision-tree.svg "Work through each data type with these two questions")

Common exceptions to "sharing" include transfers to a **service provider** that processes data on your behalf, transfers the user initiates or reasonably expects, transfers for legal obligations, and data that is fully anonymised. Read the current definitions carefully, because they decide which boxes you tick.

## Start with an inventory

Before opening the form, list everything your app does with data:

| Source | Example | Leaves device? |
|---|---|---|
| Your own code | Sign-in with email, saved notes synced to your backend | Yes |
| Analytics SDK | Usage events, crash logs | Usually yes |
| Ads SDK | Advertising ID, approximate location, app interactions | Usually yes |
| Authentication SDK | Name, email, profile photo | Yes |
| Device features | Camera images processed for OCR on device | Only if uploaded |

For each SDK, find its official Data safety guidance. Major SDK providers publish what their libraries collect by default and which settings change it.

## Walking through the form

### Data collection and security

You will answer whether your app collects or shares any of the required data types, whether all collected data is encrypted in transit (HTTPS for your API calls is the norm), and whether you provide a way for users to request deletion.

### Data types

Data is grouped into categories such as:

- **Location** (approximate or precise),
- **Personal info** (name, email address, user IDs),
- **Financial info**,
- **Health and fitness**,
- **Messages**,
- **Photos and videos**, **Audio files**, **Files and docs**,
- **App activity** (interactions, in-app search history),
- **App info and performance** (crash logs, diagnostics),
- **Device or other IDs** (such as the advertising ID).

For each type you select, Google asks whether it is collected, shared or both, whether it is processed ephemerally, whether collection is optional, and the purposes (for example app functionality, analytics, advertising, fraud prevention).

## Account deletion requirements

If your app lets users create an account, Google requires you to provide a way to delete that account and its associated data, both **inside the app** (a full in-app flow, or a link from the app to your web page) and through a **web link** that works without reinstalling the app. Add that URL in the data deletion questions of the Data safety form. A simple web page explaining how to request deletion, with a working contact method and a stated timeframe, is a common approach for small developers.

## Keep three things in sync

Most enforcement problems come from mismatches between:

1. **Your Data safety answers,**
2. **Your privacy policy,** which must be linked in Play Console and inside the app, and must name your app or developer account,
3. **What the app actually does,** as seen by Google's review and automated checks.

When you add an SDK, a sign-in method or an analytics event, update all three in the same release.

## Common mistakes

- **Forgetting the ads or analytics SDK.** If you show ads, you almost certainly need to declare device IDs and app interactions.
- **Saying "no data collected" while offering Google sign-in.** Sign-in sends at least an identifier and usually an email address.
- **A generic privacy policy** copied from a template that does not mention your app or the data it handles.
- **Declaring deletion support without a working method.** Test your deletion link and inbox.
- **Not updating after an SDK upgrade.** New versions can collect additional data by default.

## A pre-submission checklist

- I have listed every SDK and checked its official Data safety guidance.
- Every data type that leaves the device is declared as collected.
- Transfers to third parties are reviewed against the sharing exceptions.
- All network calls use HTTPS.
- Users who create accounts can delete them in the app and through a web link.
- My privacy policy names the app, matches the form and is linked in Play Console and the app.

Taking an hour to get this right is far cheaper than a policy warning, a rejected update or a removed app.

## Sources

- [Provide information for Google Play's Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en) (Play Console Help)
- [Understanding Google Play's app account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en-GB) (Play Console Help)

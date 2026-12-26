An app privacy policy is a public web page that tells users who you are, what data your app handles, why, who else receives it, how you protect it, how long you keep it and how to contact you or delete it. Google Play requires one for **every** app, even apps that collect nothing, and the Chrome Web Store expects one whenever an extension handles user data.

This guide lists what the platforms' own policies ask a privacy policy to cover and how to write it so it matches your app. It is general information based on Google's published developer policies, **not legal advice**. Privacy laws differ by country and by the kind of data you handle, so if you process sensitive data or have users in many regions, get advice from a qualified professional.

## The minimum Google Play asks for

Google Play's User Data policy says your privacy policy, together with any in-app disclosures, must comprehensively disclose how your app accesses, collects, uses and shares user data. It lists these elements:

| Element | What to write |
|---|---|
| Developer information and a privacy contact | Your name or company, and an email address or form for privacy questions |
| Types of data | The personal and sensitive data your app accesses, collects, uses and shares |
| Parties it is shared with | Who receives data, including SDK providers |
| Secure handling | How you protect data, for example encryption in transit |
| Retention and deletion | How long you keep data and how users can have it deleted |
| Clear label | A title that says it is a privacy policy |
| Name | The developer name shown on the store listing, or the app's name |

There are also rules about **where** it lives:

- Link it in the privacy policy field in Play Console **and** inside the app.
- Host it at an active, publicly accessible URL that is not geofenced.
- Use a normal web page, **not a PDF**, and make sure it cannot be edited by visitors.

Play Console Help adds that the privacy policy is required even if your app does not access sensitive data or target children.

![Layout of a privacy policy page with labelled sections: who we are, data we collect, how we use it, who we share it with, security, retention and deletion, your choices, and contact](/blog/app-privacy-policy-what-to-include/privacy-policy-outline.svg "A simple structure that covers what Google Play asks for")

## A practical structure

You can organise the page under plain headings that mirror those requirements.

### 1. Who we are

Name the app (or apps) the policy covers, the developer name exactly as it appears on the store listing, and a privacy contact. A dedicated email address you actually read is best.

### 2. Data we collect

Be specific, and separate what the **user gives you** from what is **collected automatically**:

- account details such as name and email address,
- content the user creates or uploads,
- device identifiers such as the advertising ID,
- crash logs and diagnostics,
- approximate or precise location, if used.

If your app processes something only on the device and never sends it anywhere, say so.

### 3. How we use it

Link each kind of data to a purpose: providing the feature, keeping accounts secure, fixing crashes, measuring usage, showing ads.

### 4. Who we share it with

List the third parties by name or category, and why. For most indie apps, this means SDKs:

- ad networks (for example, AdMob) and any mediation partners,
- analytics and crash reporting,
- authentication and cloud database providers,
- payment processors.

Each SDK provider publishes what its library collects. Read those pages and reflect them here. If you show ads in the EEA or UK, describe the consent choices users have; our guide to [setting up AdMob consent with the UMP SDK](/blog/admob-ump-consent-setup) covers the technical side.

### 5. How we protect it

Describe your safeguards honestly: HTTPS for network traffic, access controls, encryption at rest if you use it. Do not promise "100% secure".

### 6. Retention and deletion

Say how long you keep each type of data and what happens when a user deletes their account. If your app lets people create accounts, Google Play requires a way to request account deletion both **inside the app** and through a **web link**, and any data you keep after deletion for reasons such as security or legal compliance must be disclosed in the privacy policy. Our guide to [deleting an account and data from an Android app](/blog/delete-account-and-data-from-android-app) explains the user side.

### 7. Your choices

Explain what users can control: permission settings, opting out of personalised ads, the in-app privacy options, and how to contact you to access or correct data.

### 8. Children

State whether the app is directed at children. If your target audience includes children, Google Play's Families policy applies, which brings additional requirements to read carefully.

### 9. Changes and contact

Say how you will tell users about changes, show a "last updated" date, and repeat the contact details.

## Keep it consistent with everything else

The most common problem is not a missing section but a **mismatch**. Reviewers compare:

- your privacy policy,
- your [Data safety form](/blog/google-play-data-safety-form-guide) answers (or the Chrome Web Store Privacy tab),
- what the app and its libraries actually do.

If one says "no data shared" and another lists an ad SDK, expect a rejection. Whenever you add an SDK, permission or feature, update all three together.

## In-app disclosures are separate

A privacy policy does not replace in-app notices. Google Play's User Data policy requires a **prominent disclosure** inside the app when data access may go beyond what users would reasonably expect, such as collecting location in the background. That disclosure must appear during normal use, describe the data and how it is used, and come immediately before the consent or permission request. Burying it in the privacy policy is not enough.

## Chrome extensions

For extensions, the Chrome Web Store troubleshooting page lists a missing, broken or incomplete privacy policy as a disclosure violation (reference *Purple Lithium*). The policy should cover how the extension collects, uses, handles and shares user data, and the link goes in the designated field in the Developer Dashboard. The same structure above works well.

## Common mistakes

Copying a template that names another app, hosting the policy as a PDF or an editable shared document, forgetting ad and analytics SDKs, and listing a contact address nobody reads are the problems reviewers see most often.

## Checklist

- Public HTML page, clearly titled, linked in the store console and inside the app.
- Developer name matches the store listing; privacy contact works.
- Every data type, purpose and recipient listed, including SDKs.
- Security, retention and deletion explained.
- Matches your Data safety answers or Chrome Web Store Privacy tab.
- Reviewed whenever the app changes.

## Sources

- [User Data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en) (Play Console Help)
- [Prepare your app for review](https://support.google.com/googleplay/android-developer/answer/9859455?hl=en) (Play Console Help)
- [Troubleshooting Chrome Web Store violations](https://developer.chrome.com/docs/webstore/troubleshooting) (Chrome for Developers)

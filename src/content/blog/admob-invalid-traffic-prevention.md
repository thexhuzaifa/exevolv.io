Invalid traffic is the most common reason AdMob limits, suspends or disables a publisher account. The good news is that most of it is preventable: use test ads while you develop, never click your own live ads, place ads where nobody taps them by accident, and only buy traffic from sources you trust.

This guide explains what Google counts as invalid traffic, what happens when it is detected, and the habits that keep a small app account safe.

## What AdMob means by invalid traffic

AdMob Help defines invalid traffic as any clicks or impressions that may artificially inflate an advertiser's costs or a publisher's earnings. It covers **deliberate fraud and accidental clicks**. Intent does not matter much: an honest layout that causes lots of mis-taps can still be a problem.

Google's examples include:

- clicks or impressions from publishers clicking their own live ads,
- repeated clicks or impressions from one or more users,
- publishers encouraging clicks on their ads,
- automated clicking tools, bots and other deceptive software or traffic sources.

## What can happen

| Outcome | What it means |
|---|---|
| Earnings adjusted | Your finalised earnings can be lower than estimated, because invalid activity is not paid |
| Ad serving limit | Google temporarily limits how many ads your account can show while it assesses traffic quality or after it finds invalid traffic concerns |
| Suspension | Ad serving is stopped for a period |
| Disabled account | The account is closed and ad serving ends |

AdMob Help says ad serving limits typically affect publishers for **less than 30 days**, though some cases take longer. A limit applied because of invalid traffic affects the AdMob Network, and Google warns that continued invalid activity can lead to further enforcement or disabling. Account-level enforcement details appear in the **Policy center** of your AdMob account.

![Diagram contrasting risky habits such as clicking your own ads, ads next to buttons and paid bot traffic with safe habits such as test ads, spaced layouts and monitored traffic sources](/blog/admob-invalid-traffic-prevention/invalid-traffic-habits.svg "Habits that cause invalid traffic, and safer alternatives")

## 1. Always use test ads during development

AdMob Help is explicit: it is important to enable test ads during development, and testing your own ads by clicking them is not allowed. You have two options:

- **Google's sample ad unit IDs.** These always return test ads. Swap in your real IDs only for release builds.
- **Your own ad unit IDs with a test device.** Register your phone as a test device so real ad units return labelled test ads on it.

A simple safeguard is to keep ad unit IDs in build configuration, with sample IDs for debug builds and real IDs for release builds. Then a debug build on your phone can never request live ads.

Remember everyone else who installs debug builds: testers, clients and friends. If they tap live ads repeatedly while "checking" the app, that is invalid traffic too.

## 2. Never click your own live ads

Not to check a landing page, not to see if the ad works, not once. If you need to see what an advertiser's page looks like, use a test device. If you accidentally tap a live ad on your own app, do not try to "make up for it". Keep using test ads and move on; one accidental tap is not the same as a pattern.

## 3. Place ads so they cannot be tapped by mistake

Accidental clicks count. AdMob's guidance asks you to put users first and not implement ads in a way that encourages clicks or causes accidental taps. In practice:

- Keep banners away from buttons, navigation bars and game controls.
- Do not show an interstitial at a moment when the user is about to tap, such as straight after pressing a button or when a level loads.
- Never make ads look like app content, menu items or download buttons.
- Do not add arrows, "tap here" text or rewards that push people towards ordinary ads. Rewarded formats exist for opt-in rewards.
- Make sure interstitials have a clear way to close, and do not stack several in a row.

Read AdMob's format-specific implementation guidance for banners and interstitials before you design screens around them.

## 4. Be careful where your users come from

Google advises against partnering with low-quality ad networks or app promotion sites that try to boost traffic, and against paying for traffic from unreliable sources. Cheap "install" or "traffic" packages are a classic route to bot activity that you cannot see or control.

If you advertise your app, use reputable platforms and watch what happens afterwards. A campaign that brings lots of installs with very short sessions and unusual click rates deserves a closer look.

## 5. Monitor your reports

You know your app better than anyone, so watch for patterns that do not fit. AdMob Help suggests segmenting reports by **app**, **ad unit** and **country**, and using analytics to see where users come from and which screens they view.

Warning signs include:

- a sudden jump in clicks or click-through rate on one ad unit,
- traffic from a country where you have never had users,
- many impressions from very few users,
- a spike right after you changed a layout or started a promotion.

If you spot something, act quickly. Undo the layout change, pause the campaign, or remove ads from the affected screen while you investigate.

## 6. Watch for problems outside your code

- **Repeated clicks by one person.** Someone may be tapping your ads deliberately to harm you. You cannot fully control this, but monitoring helps you spot it early and explain it if needed.
- **Who sells your inventory.** Setting up [app-ads.txt](/blog/app-ads-txt-setup-guide) publicly lists the sellers you authorise, so ad buyers can check that requests really come from your app.
- **Mediation and multiple networks.** Each network has its own policies. Read them all.

## If your account is limited or suspended

Read the message in AdMob's Policy center carefully and note which cause it gives. Follow the linked guidance, fix anything in your implementation that could cause accidental clicks, and review your traffic sources before you contact AdMob support. For broader context on how similar rules apply to websites, see our guide to [AdSense and misleading navigation](/blog/adsense-misleading-navigation-policy).

## Checklist

- Debug builds use sample ad unit IDs or registered test devices.
- Nobody on your team or test group taps live ads.
- No ads beside buttons, controls or navigation.
- Interstitials appear at natural breaks and close clearly.
- No paid traffic from unknown sources.
- Reports checked by app, ad unit and country after every change.

## Sources

- [Invalid traffic](https://support.google.com/admob/answer/3342054?hl=en) (Google AdMob Help)
- [How you can prevent invalid activity](https://support.google.com/admob/answer/3342099?hl=en) (Google AdMob Help)
- [Ad serving limits](https://support.google.com/admob/answer/9493252) (Google AdMob Help)

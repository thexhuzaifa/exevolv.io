If you opened a **personal** Google Play developer account after **13 November 2023**, you cannot publish straight to production. Google first asks you to run a **closed test with at least 12 testers who stay opted in for 14 days in a row**, and then to apply for production access with a short questionnaire. Until that application is approved, the Production track (and pre-registration) stays locked.

This guide explains who the rule applies to, how to set up the test so the days actually count, and what Google asks when you apply. The numbers here come from Play Console Help; Google changes these requirements from time to time, so check the current page before you plan a launch date.

## Who the requirement applies to

According to Play Console Help, the testing requirement applies to **personal developer accounts created after 13 November 2023**. The help page does not describe it for organisation accounts, so if you publish as a registered business, check what your own Play Console dashboard shows rather than assuming.

The type of account you chose at sign-up matters. A personal account is tied to an individual, while an organisation account needs business details and verification. If you are still deciding, read Google's account-type guidance carefully, because switching later is not a simple toggle.

## The core rules

| Requirement | What Play Console Help says |
|---|---|
| Track | A **closed** test (internal testing does not count) |
| Testers | At least **12** opted-in testers |
| Duration | Opted in **continuously for 14 days** |
| Opt-outs | Testers who leave before 14 days do not count; if someone opts out and back in, the days must be consecutive |
| Then | Apply for production access from the Dashboard |

Two details catch people out:

- **It is about opted-in testers, not invited ones.** Adding 12 email addresses to a list does nothing until each person accepts the invitation and joins the test.
- **The clock is per tester.** If a friend opts out on day 10 and rejoins, their count starts again. It is safer to recruit a few more than 12 so one drop-out does not reset your plan.

![Flow from internal testing to closed testing with 12 testers for 14 days, then applying for production, review of up to about seven days, and production access](/blog/play-console-closed-testing-requirement/closed-testing-path.svg "The path from first upload to production for a new personal account")

## Step by step: setting up the closed test

1. **Finish app setup.** The closed testing track needs your app setup tasks completed first: store listing basics, content rating, target audience, privacy policy, Data safety and so on. Our [Data safety form guide](/blog/google-play-data-safety-form-guide) covers the trickiest one.
2. **Optional: start with internal testing.** Internal testing has no requirements and is the fastest way to check that a build installs and runs. It does not count towards the 14 days.
3. **Create the closed test.** In Play Console, open your app, go to the testing section under **Test and release**, choose **Closed testing**, and create a release with your app bundle. Menu labels can shift between Console updates, so look for the closed testing track if the path differs.
4. **Add testers.** Use an email list or a Google Group. A Google Group is easier to manage if people come and go.
5. **Share the opt-in link.** Each tester must open the link, accept, and then install the app from Google Play.
6. **Track opt-ins.** Watch the number of opted-in testers and note the date your twelfth tester joined. Plan your 14 days from that date, not from when you created the track, because testers only count while they are opted in.

## Make the test genuinely useful

Google's application form asks how testers engaged with your app and what you changed as a result. A test where 12 people install the app and never open it gives you little to write about.

The help page suggests you:

- give testers clear instructions on what to try and how to report bugs,
- provide a feedback channel, such as a group chat,
- remind testers to stay opted in for at least 14 days,
- read feedback under **Monitor and improve > Ratings and reviews > Testing feedback**,
- run **pre-launch reports** to catch crashes on a range of devices.

Ask testers to use the features a real user would, including sign-in, purchases (with test cards or licence testers) and any permissions you request.

## Applying for production access

When the requirement is met, go to the **Dashboard** and select **Apply for production**. The form has three parts:

1. **About your closed test:** how easy it was to recruit testers, how they engaged (did they use all features, and did usage match what you expect in production?), and a summary of the feedback and how you collected it.
2. **About your app or game:** the intended audience, your value proposition, and an estimated first-year install range. Google says these answers are not public and do not affect visibility or eligibility.
3. **About your production readiness:** what you changed because of the test and how you decided the app was ready.

Work through each page and select **Next** or **Apply**. Leaving a page or pressing **Discard** loses what you typed, so drafting your answers in a text file first is sensible.

## What happens after you apply

Google reviews the application and emails the account owner. Play Console Help says this **usually takes seven days or less**, though occasionally longer. If testing was too thin, for example fewer than 12 opted-in testers or little engagement, you may be asked to keep testing and apply again.

Once approved, the **Production** track and **Open testing** become available, and you can roll out as normal. Your app still goes through regular app review when you publish.

## Before you apply: avoid wasting a review

The help page is clear that the production access review is not a troubleshooting service. Before applying, check:

- the app follows the Developer Program Policies, including ads and monetisation rules,
- target age group and content rating answers are accurate,
- the app is stable, with no crashes or empty screens,
- if sign-in is required, you have supplied working test credentials.

Our guide to [common reasons Google Play rejects an app](/blog/common-google-play-policy-rejections) lists the usual problems.

## Checklist

- Personal account created after 13 November 2023? Plan for the closed test.
- App setup complete so the closed track is available.
- At least 12 testers (ideally a few more) who have **opted in**, not just been invited.
- 14 consecutive days with the requirement met, without drop-outs.
- Real feedback collected and at least some changes made.
- Application answers drafted in advance.
- Allow about a week for the review on top of the 14 days.

## Sources

- [App testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) (Play Console Help)
- [Helpful tips to get your app published on Google Play](https://support.google.com/googleplay/android-developer/answer/15191715?hl=en) (Play Console Help)

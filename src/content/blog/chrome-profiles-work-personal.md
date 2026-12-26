If your work tabs, personal email and shopping all sit in one Chrome window, things blur together: the wrong account opens, work bookmarks crowd out your own, and a password saved for one life turns up in the other. **Chrome profiles** fix this. Each profile is a separate copy of Chrome with its own bookmarks, history, saved passwords and settings, and you can switch between them in two clicks.

This guide shows how to set up a work profile and a personal profile, how to tell them apart at a glance, and what profiles do and do not protect.

![Diagram of one Chrome installation split into a work profile and a personal profile, each with its own bookmarks, history, passwords and extensions](/blog/chrome-profiles-work-personal/profiles-split.svg "One Chrome, two separate profiles")

## What a profile keeps separate

According to Google's help page, each profile keeps its own **bookmarks, history, passwords and other settings**. In practice that also means:

- **Signed-in accounts and cookies.** Being signed in to your work Google account in one profile does not sign you in to it in the other.
- **Extensions.** Extensions are installed per profile, so a work tool does not have to run while you browse personally, and the other way round.
- **Sync.** If you sign each profile in to a different Google account, each one syncs to that account only.

Profiles are not the same as Incognito or Guest mode. Incognito uses your existing profile's settings without saving history. Guest mode is a temporary, empty profile that deletes its browsing history, cookies and site data when you close it. A profile is permanent and remembers everything you allow it to.

## How to add a second profile

These steps are for Chrome on a computer (Windows, Mac or Linux). Labels can shift slightly between Chrome versions.

1. Open Chrome and click your **Profile icon** at the top right of the window.
2. Select **Add Chrome profile**.
3. Choose whether to sign in with a Google Account. If you do, the profile takes that account's name. You can also continue without an account.
4. Pick a name, a photo and a colour scheme, then finish.

A new window opens for the new profile. Your original profile stays exactly as it was.

### Make them easy to tell apart

Most mix-ups happen because two windows look identical. Give each profile:

- **A clear name**, such as "Work" and "Personal", rather than two copies of your own name.
- **A different colour.** The colour shows in the window frame and tab strip, so you notice which profile you are in before you type anything.
- **A different photo or avatar**, which appears on the Profile icon.

To change these later, click the Profile icon and choose **Customize profile** for the current profile. For another profile, click the Profile icon, choose **Manage Chrome profiles** under "Other Chrome profiles", then select **More** on that profile and **Edit**.

## Switching between profiles

Click the **Profile icon** and choose the profile you want. Each profile opens in its own window, so you can keep both open side by side.

If you want Chrome to ask which profile to use every time it starts, open **Manage Chrome profiles** and tick **Show on startup** at the bottom of that screen.

On Windows and Linux, `Ctrl + Shift + M` opens the profile and guest switcher; on a Mac it is `⌘ + Shift + M`.

## A sensible setup for work and personal use

A profile is only as tidy as what you put in it. A few habits make the split worth it:

| Keep in the work profile | Keep in the personal profile |
|---|---|
| Work Google or Microsoft account | Personal email and social accounts |
| Work bookmarks and internal tools | Shopping, banking, entertainment |
| Only the extensions your job needs | Your own extensions |
| Work password manager, if your employer provides one | Your personal passwords |

- **Install extensions deliberately.** Because extensions are per profile, you can keep the work profile lean. Fewer extensions also means fewer apps that can read the pages you open. Our guide on [checking extension permissions before installing](/blog/check-chrome-extension-permissions-before-installing) explains what to look for.
- **Do not save personal passwords in a managed work profile.** If your organisation manages your work account, it may apply its own policies to that profile.
- **Use a separate profile for experiments.** A throwaway profile is a good place to test a new extension or a proxy setup without touching your daily browsing.

## Managed work profiles

If you sign in with an account run by your employer or school, Chrome may tell you that the profile is managed. That means the organisation can set policies for that profile, such as which extensions are allowed. Keeping personal browsing in a separate, unmanaged profile is the simplest way to keep the two worlds apart. If you are unsure what your organisation can see, ask your IT team.

## What profiles do not do

Profiles are about organisation, not security from other people on the same computer. Google's help page is direct about this: anyone using your device can switch to any profile on it and see information such as websites you visited. So:

- **Use your operating system's user accounts** if several people share one computer and need privacy from each other.
- **Lock your computer** when you step away.
- **Remember that sites still see you.** A profile does not hide your IP address or stop tracking across the web by itself. For that side of privacy, see the [browser privacy checkup](/blog/browser-privacy-checkup).

## Deleting a profile

When you no longer need a profile, click the Profile icon, choose **Manage Chrome profiles**, select **More** on the profile, then **Delete**, and confirm. This erases that profile's bookmarks, history, passwords and other settings from the computer, so export or move anything you still need first.

## Quick checklist

- Add a second profile from the Profile icon with **Add Chrome profile**.
- Name them clearly and give each a different colour.
- Sign each profile in to the matching account, work or personal.
- Install only the extensions each profile needs.
- Turn on **Show on startup** if you want to choose a profile each time.
- Do not rely on profiles for privacy from other people on the same device.

## Sources

- [Manage Chrome with multiple profiles](https://support.google.com/chrome/answer/2364824?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)
- [Browse Chrome as a guest](https://support.google.com/chrome/answer/6130773?hl=en) (Google Chrome Help)
- [Chrome keyboard shortcuts](https://support.google.com/chrome/answer/157179?hl=en&co=GENIE.Platform%3DDesktop) (Google Chrome Help)

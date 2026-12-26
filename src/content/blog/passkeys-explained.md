A **passkey** lets you sign in with the same thing you use to unlock your phone or computer: your fingerprint, face or screen lock PIN. There is no password to type, remember or leak. Google, Apple, Microsoft and many other services now support them.

The main reason to switch is phishing. A passkey only works on the real website it was created for, so a convincing fake sign-in page cannot capture it. This guide explains how passkeys work, how to start using one, and the situations where you should be careful.

![Diagram of passkey sign-in: the website sends a challenge, your device unlocks with fingerprint or PIN and signs it with the private key, and the website checks the signature with the public key](/blog/passkeys-explained/passkey-sign-in-flow.svg "The private key never leaves your device; the site only holds the public key")

## How a passkey works

Passkeys are built on FIDO standards and use public key cryptography.

1. **When you create a passkey**, your device makes a pair of keys just for that account on that site: a **private key** and a **public key**.
2. **The private key stays with you**, in your device or in your password manager. It is never sent to the website.
3. **The website stores only the public key.** This key can check a signature but cannot be used to sign in, so if the site's database is stolen, there is no secret to crack.
4. **When you sign in**, the website sends a random challenge. You unlock your device with your fingerprint, face or PIN, and the device signs the challenge with the private key. The site checks the signature with the public key, and you are in.

Your fingerprint or face scan is only used to unlock your own device. Google notes that biometric data stays on your device and is never shared with Google.

## Why passkeys resist phishing

With a password, you can be tricked into typing it on a fake page that looks exactly like the real one. A passkey is tied to the website where it was registered. Your device will only offer it to that site, so a look-alike address simply gets nothing.

Google puts it plainly: unlike passwords, passkeys cannot be shared, copied, written down or accidentally given to someone else, which makes them more secure against phishing. That makes them a strong companion to the habits in our guide on [spotting phishing emails](/blog/spot-phishing-emails).

## Where passkeys are stored

There are two broad types:

- **Synced passkeys** are stored in a password manager and copied across your devices that use the same account, for example Google Password Manager, which syncs passkeys between Android devices and Chrome browsers signed in to the same Google account, or iCloud Keychain on Apple devices. If you lose your phone, your passkeys are still available on your other devices.
- **Device-bound passkeys** live on one physical device, usually a hardware security key. They do not sync, so you need that key with you.

Most people will use synced passkeys. Hardware keys are often chosen for high-value accounts.

## What you need

For a Google Account, Google lists these minimum requirements:

- **Computer:** Windows 10 or later, macOS Ventura or later, or ChromeOS 109 or later.
- **Phone:** Android 9 or later, or iOS 16 or later.
- **Browser:** Chrome 109, Safari 16, Edge 109 or Firefox 122, or newer.
- **Screen lock** turned on, and iCloud Keychain turned on if you use Apple devices.

Other services have their own requirements, but these are a good guide.

## How to create your first passkey

The steps differ by service, but the pattern is the same:

1. Sign in to the account normally on your own device.
2. Open its security or sign-in settings and look for **Passkeys**.
3. Choose to create a passkey, then confirm with your fingerprint, face or screen lock.
4. Sign out and sign back in to check it works.

Many services also offer to create a passkey right after you sign in with a password. Accept only on a device that is yours.

## Signing in on someone else's computer

You can use the passkey on your phone to sign in on another computer without saving anything there. For a Google Account, Google describes it like this: on the sign-in page, choose **Try another way**, then **Use your passkey**. A QR code appears. Scan it with your phone, approve on the phone with your fingerprint, face or PIN, and you are signed in. Bluetooth must be on, and Google's developer documentation describes this as working when the phone is near the computer.

## When to be careful

- **Do not create passkeys on shared devices.** Anyone who can unlock that device could sign in as you. If you did so by mistake, remove the passkey from your account.
- **Protect your screen lock.** With passkeys, your phone's PIN effectively becomes the key to your accounts. Use a PIN that others cannot guess and do not share it.
- **Keep a recovery route.** Make sure your account still has up-to-date recovery options, such as a recovery phone or email, in case you lose access to all your devices.
- **Remove passkeys from lost devices.** Sign in from a device you still have and remove the passkey linked to the lost one. For synced passkeys, also secure the password manager account itself.
- **Passwords may still exist.** Some accounts keep your password as a fallback after you add a passkey. Keep it strong and unique, or remove it if the service lets you.

## Passkeys vs passwords at a glance

| | Password | Passkey |
|---|---|---|
| Can be phished on a fake site | Yes | No, it only works on the real site |
| Leaks if the site is breached | A hash that can be cracked | Only a public key, useless on its own |
| Must be remembered | Yes | No |
| Can be reused across sites | Yes, unfortunately | No, one per account |
| Needs your device | No | Yes, or a synced device |

## Summary

- A passkey replaces your password with a key pair, unlocked by your fingerprint, face or PIN.
- It is tied to the real website, so phishing pages cannot capture it.
- Use synced passkeys for convenience; keep your screen lock and recovery options strong.
- Never create one on a shared device, and remove passkeys from lost devices.

## Sources

- [Sign in with a passkey instead of a password](https://support.google.com/accounts/answer/13548313?hl=en) (Google Account Help)
- [How passkeys work](https://www.passkeycentral.org/introduction-to-passkeys/how-passkeys-work) (Passkey Central, FIDO Alliance)
- [Passkeys](https://developers.google.com/identity/passkeys) (Google for Developers)

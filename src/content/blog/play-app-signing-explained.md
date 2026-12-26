With **Play App Signing**, two different keys are involved in getting your app onto users' phones. You keep an **upload key** and sign each app bundle with it before uploading. Google keeps the **app signing key** and uses it to sign the APKs that users actually install. The big benefit: if you lose your upload key, you can ask Google to reset it and keep updating the same app.

This guide explains what each key does, how new and existing apps are enrolled, what to do if you lose a key, and which fingerprint to give services such as Google Sign-In or Firebase.

## The two keys

| | Upload key | App signing key |
|---|---|---|
| Who holds it | You | Google (with Play App Signing) |
| Used for | Signing the bundle you upload | Signing the APKs delivered to devices |
| Stored as | A Java keystore (`.jks` or `.keystore`) | Google's key management service |
| If lost | Can be reset through Play Console | If Google holds it, you do not handle it; a key you manage yourself cannot be reset |
| Minimum strength | RSA 2048-bit | Google-generated keys are RSA 4096-bit; your own key must be at least RSA 2048-bit |

Google checks your upload key's certificate to confirm an upload comes from you, then signs the APKs with the app signing key. Devices only ever see the app signing key, which is why it must stay the same for the app's whole life.

The Android Developers documentation recommends using **different keys** for uploading and app signing where possible.

![Diagram: the developer signs an app bundle with the upload key, Google Play verifies it and re-signs APKs with the app signing key, and users' devices install the APKs](/blog/play-app-signing-explained/two-keys-flow.svg "Your upload key proves who you are; Google's app signing key is what devices see")

## How new apps are enrolled

For a new app you do not need to do much:

1. Create the app in Play Console.
2. Create an upload key (see below).
3. Upload a signed app bundle.

Play Console Help says new apps are enrolled in Play App Signing **by default** when you upload a bundle, using a Google-generated key. Before your first release goes to open testing or production, you can choose a different key instead, such as one shared with another app in your account or your own key. Once users have installed the app, the signing key cannot simply be swapped, so decide early. If this is your first app on a new personal account, also plan for [closed testing](/blog/play-console-closed-testing-requirement) before production.

The current Help page also describes Google's newer *quantum-ready hybrid signing* for new apps, which adds an extra key alongside the classical one. You do not need to manage it yourself, but it affects which fingerprints you register (see below).

## Creating an upload key in Android Studio

1. Choose **Build > Generate Signed Bundle/APK**.
2. Select **Android App Bundle** and select **Next**.
3. Under the key store path, select **Create new**.
4. Choose a location and file name ending in `.jks`, and set a strong keystore password.
5. Enter a key alias and key password, set the validity to **at least 25 years**, and fill in the certificate details.

For Google Play, the Android Developers page says the key's validity must end after **22 October 2033**, which a 25-year validity easily covers.

Keep the keystore safe:

- Back it up securely, separate from your laptop.
- Never commit the keystore or its passwords to source control. Android's documentation suggests putting the passwords in a separate `keystore.properties` file that is excluded from version control and referenced from your Gradle file.
- Do not send the keystore to anyone by chat or email.

## Existing apps that are not enrolled

Older apps signed with a key you manage yourself can opt in. Play Console Help says you go to the Play app signing page, accept the terms, and transfer your existing key securely using Google's PEPK tool. Google also recommends creating a **new upload key** at that point, so the original app signing key no longer needs to sit on your machine.

The page has moved over time; at the time of writing, the Help article reaches it through the **Protected with Play** area of your app in Play Console. If you cannot find it, search Play Console for "app signing".

## If you lose your upload key

This is the situation Play App Signing is designed for. Your app signing key is still safe with Google, so you only need a new upload key.

1. Create a new upload key in Android Studio as described above.
2. Export its certificate to a PEM file with `keytool`:

```text
keytool -export -rfc -keystore your-upload-keystore.jks -alias upload-alias -file output_upload_certificate.pem
```

3. In Play Console, open the Play app signing page and, in the **Upload key certificate** section, select **Request upload key reset**.
4. Give a reason, upload the PEM file and submit the request.

Play Console Help says configuring Play App Signing needs admin permission, so ask the account owner if the option is missing. Neither Google page states a fixed waiting time for a reset, so do not plan an urgent release around one.

## If you manage the app signing key yourself and lose it

Play Console Help is blunt: if you manage your own app signing key and lose it, it **cannot be reset**. You would not be able to publish updates to the same app listing. This is the strongest reason to let Google hold the app signing key.

## Key upgrades

Play Console Help describes an optional **key upgrade**, available once a year, if a key is compromised or you want a stronger one. Older Android versions keep checking the previous key, so read the Help page in full first and update your registered fingerprints afterwards.

## Which fingerprint to give other services

Services such as Google Sign-In, Firebase, the Maps SDK and Android App Links check the certificate of the installed app. That is the **app signing key**, not your upload key. A very common bug is a release build where Google Sign-In fails because only the upload key's SHA-1 was registered.

Copy the **SHA-1** or **SHA-256** fingerprints from the **App signing key** section of the Play app signing page and add them to each service. Where Play Console shows more than one app signing fingerprint (for example with hybrid signing), register each one it lists. If you use App Links, update your `assetlinks.json` file too. Keep your upload key and debug key fingerprints registered as well if you test builds signed with them.

## Checklist

- App enrolled in Play App Signing, with Google holding the app signing key.
- Upload key separate from the app signing key, valid for 25 years or more.
- Keystore backed up securely and never committed to Git.
- App signing key fingerprints registered with Firebase, Sign-In, Maps and App Links.
- You know where the **Request upload key reset** option is before you need it.

## Sources

- [Use Play App Signing](https://support.google.com/googleplay/android-developer/answer/9842756?hl=en) (Play Console Help)
- [Sign your app](https://developer.android.com/studio/publish/app-signing) (Android Developers)

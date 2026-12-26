Password-protecting a PDF means adding a password that must be typed before the file will open. Done properly, that stops anyone who gets hold of the file, through a forwarded email or a lost phone, from reading it. It does not stop the person you send it to from sharing the contents, and the second kind of PDF password, which only "restricts" printing or copying, is much weaker than most people assume.

This guide explains the two types of PDF password, the tools that can add them, and the situations where a password genuinely helps.

## Two different PDF passwords

PDF tools usually offer two separate settings, and mixing them up causes most of the confusion.

| | Open password | Permissions password |
|---|---|---|
| What it does | Required to view the file at all | Limits printing, editing or copying once the file is open |
| Protects against | Strangers who get the file | Casual edits by people who can already read it |
| Strength | Strong when the password is strong | Depends on the reader app respecting it |
| Typical use | Payslips, ID copies, medical letters | Discouraging changes to a final draft |

The permissions setting relies on the PDF reader to enforce it. LibreOffice's own documentation says that not all PDF readers honour some of these settings, and that the restrictions only work in readers that support a certain version of the PDF format. Treat permissions as a polite request, not a lock.

![Comparison diagram: an open password blocks viewing for anyone without it, while a permissions password lets everyone read the file and only asks the reader app to limit printing, editing and copying](/blog/password-protect-pdf/open-vs-permissions.svg "Only the open password actually keeps the contents private")

## How to add an open password

Google's own Android apps do not offer it. The Files by Google and Google Drive help pages cover viewing, annotating, form filling and scanning PDFs, but not adding passwords. These are the practical options.

### On a computer with Microsoft Word

When you save a document as PDF in Word, open **Options** and select the option to encrypt the document with a password. Microsoft describes this as restricting access so that only people with the password can open the PDF. You then type and confirm the password in the **Encrypt PDF Document** box.

### On a computer with LibreOffice

LibreOffice is free. Use **File > Export as PDF**, go to the **Security** tab and choose **Set passwords**. One password is required to view the PDF; an optional second one controls editing and printing.

### In a browser with Adobe Acrobat

Adobe's Acrobat on the web can add a password that users must provide to view the PDF. You type it twice, and a strength meter rates it as you go. This works in a browser, but your file is processed on Adobe's servers, so consider whether that is acceptable for the document.

### On Android with a PDF app

Some PDF apps on Google Play can add an open password on the phone. Choose one that processes files offline, has a clear privacy policy and Data safety section, and does not ask for unrelated permissions such as contacts or location. Test the result by opening the protected file in a different PDF reader.

## When a password actually helps

- **Emailing sensitive documents.** Email can be forwarded, stored on several servers and opened on shared computers. An open password protects the attachment wherever it ends up.
- **Files stored somewhere others can browse**, such as a shared computer, a USB drive or a shared folder.
- **Organisations that require it.** Some employers and banks ask for password-protected attachments; follow their stated method.

## When it does not help much

- **The password is in the same email.** Anyone who gets the email gets both. Send the password another way: a phone call, a text message or a message in a different app.
- **The password is weak.** A short or guessable password, such as a date of birth, defeats the purpose. Use a long passphrase of several unrelated words.
- **You do not trust the recipient.** Anyone who can open the file can take screenshots, retype it or, in many apps, print an unprotected copy. A password controls who can open the file, not what happens afterwards.
- **You only set a permissions password.** As above, many readers can ignore it.

## Alternatives that are often better

**Share a link with specific people.** Uploading the file to Google Drive and sharing it only with the recipient's email address controls access by account, and you can remove access later. There is no password to pass around.

**Use a safe folder on your phone.** For files you simply want to keep private on your own device, Files by Google offers a **Safe folder** protected by a PIN or pattern. Open the PDF, tap **More** and choose **Move to Safe folder**.

**Send less.** If a form needs one page of a document, send that page only. Information you never send cannot leak.

## Keep the password safe

Store the password in a password manager or another secure place. If you lose the open password to a properly encrypted PDF, there is usually no practical way to get the contents back, so keep an unprotected original somewhere secure, such as your own encrypted storage, if you may need it later.

If you protect many files, avoid using the same password for all of them. One leaked password should not unlock everything.

## Quick checklist

- Use an **open password** when the goal is privacy; do not rely on permissions alone.
- Choose a long passphrase, not a date or a name.
- Send the password by a different channel from the file.
- Test the protected file in a second PDF reader before sending.
- Prefer sharing with named people for ongoing access, and a safe folder for files on your own phone.
- Keep the password, and if needed an unprotected original, stored securely.

For related advice on sending documents, see [how to make a PDF smaller for email](/blog/compress-pdf-for-email) and our guide to [spotting phishing emails](/blog/spot-phishing-emails), since an unexpected attachment deserves caution whether it has a password or not.

## Sources

- [PDF Export Security](https://help.libreoffice.org/latest/en-US/text/shared/01/ref_pdf_export_security.html) (LibreOffice Help)
- [Save or convert to PDF in Office desktop apps](https://support.microsoft.com/en-us/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps) (Microsoft Support)
- [Add password security to PDFs in Acrobat on the web](https://helpx.adobe.com/acrobat/web/share-review-and-export/share-documents/protect-pdfs.html) (Adobe Help)
- [Open, manage & edit PDFs in Files by Google](https://support.google.com/files/answer/15949407?hl=en) (Files by Google Help)

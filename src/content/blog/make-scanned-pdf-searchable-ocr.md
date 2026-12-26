A scanned PDF is usually just pictures of pages, so you cannot search it, select text or copy a sentence out of it. **OCR** (optical character recognition) fixes that by recognising the letters in the images and adding real text. On Android, the simplest route is to re-scan with the Google Drive or Files by Google scanner, which Google says save searchable PDFs. For a PDF you already have, Google Drive on a computer can convert it to editable text with Google Docs, and a PDF app with an OCR feature can add a text layer to the file itself.

This guide shows how to tell whether a PDF is searchable, the free ways to add OCR, and how to get accurate results.

## Is your PDF already searchable?

Check before you do anything. Open the PDF and try one of these:

- **Search for a word you can see.** In Files by Google, open the PDF, tap **More** and choose **Find in file**. If a clearly visible word returns no matches, the page is probably an image.
- **Try to select text.** Touch and hold a word. If you can highlight individual words, there is a text layer. If nothing happens, or the whole page is selected as one block, there is not.

Some PDFs are mixed: typed pages are searchable while scanned pages in the middle are not, so test a few pages.

![Before and after diagram: on the left a scanned page that is only an image, where search finds nothing; on the right the same page after OCR with a hidden text layer, where search finds and highlights the word](/blog/make-scanned-pdf-searchable-ocr/ocr-before-after.svg "OCR adds a text layer you can search and copy")

## Option 1: Re-scan with a Google scanner

If you still have the paper, this is usually the quickest fix. Google's help pages describe both of its Android scanners as saving scans as searchable PDFs.

**Google Drive:** tap the **Camera** icon, capture each page (tap **Add** between pages), adjust with **Crop & Rotate** and **Filter**, tap **Done**, choose **.pdf** and **Save**.

**Files by Google:** tap **Scan**, capture the pages, and tap **Done**. The PDF is saved in a **Scanned** folder inside Downloads.

Good scanning habits make a big difference to recognition. Our [phone scanning guide](/blog/scan-documents-with-your-phone) covers light, background and angle.

## Option 2: Convert with Google Drive and Docs

For an existing scanned PDF, Google Drive can run OCR and give you the text as a Google Doc. Google documents this on a computer:

1. Upload the PDF to Google Drive.
2. Right-click the file.
3. Choose **Open with > Google Docs**.

Drive creates a Google Doc containing the recognised text, which you can search, edit, copy or download. Google lists requirements for good results:

| Requirement | Google's guidance |
|---|---|
| File types | PDF, or JPEG, PNG and GIF images |
| File size | 2 MB or smaller |
| Text size | At least 10 pixels high |
| Orientation | Right side up; rotate first if needed |
| Fonts | Common fonts such as Arial or Times New Roman work best |
| Image quality | Sharp, evenly lit, clear contrast |

Basic formatting such as bold, italics, font size and line breaks is likely to be kept. Lists, tables, columns, footnotes and endnotes are not likely to be detected, so expect to tidy those up. Note that this gives you a separate document with the text, not a searchable version of the original PDF. If your file is over 2 MB, split it or reduce its size first; see [how to make a PDF smaller](/blog/compress-pdf-for-email).

## Option 3: Copy text from one page with Google Lens

If you only need a paragraph, such as an address or a reference number, take a photo or screenshot of the page, open it in Google Photos, and use **Google Lens** from the photo's options. Tap and select the words you want to copy, then paste them where you need them. It is quick, but it does not change the PDF.

## Option 4: A PDF app or desktop software with OCR

To make the original PDF itself searchable, with the scanned image kept and an invisible text layer added on top, you need a tool with a specific OCR feature. Many PDF apps for Android and desktop PDF editors offer one, sometimes as a paid extra. When choosing:

- **Check where OCR happens.** Some apps recognise text on the phone; others upload pages to a server. For contracts, medical or financial papers, prefer on-device processing and read the privacy policy.
- **Pick the right language.** OCR works best when it knows the language, and some tools need you to choose it.
- **Look for an option to keep the original image**, sometimes called "searchable image". That way the page looks exactly the same, with text added behind it.

## How to get accurate OCR

OCR is good, but it is not perfect. Most errors come from the input.

- **Straight, flat pages.** Curved book pages and skewed photos confuse recognition. Rotate pages the right way up.
- **Even light, no shadows**, and enough resolution that small text is sharp when you zoom in.
- **Black and white or greyscale** for text documents often recognises better than a busy colour image.
- **Clean scans.** The **Clean** tool in Google's scanners can remove stains and stray marks.
- **Handwriting and decorative fonts** are harder. Expect mistakes and check them.

## Always proofread what matters

OCR can confuse similar characters, such as `0` and `O`, `1` and `l`, or `5` and `S`. That matters for account numbers, amounts, dates, names and addresses. If you copy recognised text into a form or a spreadsheet, check those details against the original image, every time.

## Quick checklist

- Test first: search for a visible word or try selecting text.
- Still have the paper? Re-scan with Drive or Files by Google for a searchable PDF.
- Existing file under 2 MB? Use **Open with > Google Docs** in Drive on a computer.
- Need just a line of text? Use Google Lens on a photo of the page.
- Need the original PDF searchable? Use an OCR tool, on-device for private files.
- Proofread numbers, names and dates after OCR.

## Sources

- [Convert PDF and photo files to text](https://support.google.com/drive/answer/176692?hl=en&co=GENIE.Platform%3DDesktop) (Google Drive Help)
- [Scan documents with Google Drive (Android)](https://support.google.com/drive/answer/3145835?hl=en&co=GENIE.Platform%3DAndroid) (Google Drive Help)
- [How to scan documents with Files by Google](https://support.google.com/files/answer/15598575?hl=en-GB) (Files by Google Help)
- [Get info about your photos & surroundings (Android)](https://support.google.com/photos/answer/7539151?hl=en&co=GENIE.Platform%3DAndroid) (Google Photos Help)

Your Bluetooth headphones are loud on your phone but barely audible on your Windows laptop, even with every slider at the top. This is a common problem, and it is usually a setting, a sound mode or a driver rather than faulty headphones. Work through these fixes in order; the first ones take seconds.

The menu paths below are from Microsoft's support pages for Windows 11 and Windows 10. Some laptops add their own audio app, so you may see extra options.

![Flow of fixes for quiet Bluetooth headphones on Windows, from volume and output checks to sound mode, enhancements, re-pairing and drivers](/blog/bluetooth-headphones-quiet-windows/bluetooth-fix-flow.svg "Work from quick checks to deeper fixes")

## 1. Press the volume buttons on the headphones

Many Bluetooth headphones keep their own volume level as well as the computer's. Press the volume-up button on the headphones themselves, or check their companion app if they have one. Some apps also include a volume limiter or hearing-protection mode that caps the maximum level, so check for that too.

## 2. Make sure Windows is sending sound to the headphones

1. Click the **Sound** icon in the taskbar and select your Bluetooth headphones as the output.
2. Or open **Start**, then **Settings**, then **System**, then **Sound**, and under **Output** confirm your headphones are selected.

If your headphones appear twice in the list, see step 4.

## 3. Check the volume mixer

Windows has a separate volume level for each app.

1. Open **Start**, then **Settings**, then **System**, then **Sound**.
2. Select **Volume mixer**.
3. Make sure the **System** slider and the slider for the app you are using, such as your browser or media player, are turned up and not muted.

If only one website is quiet, the problem may be inside the browser. Our guide on [low volume in Chrome](/blog/laptop-volume-too-low-in-chrome) covers muted sites and player sliders.

## 4. Watch out for the call (hands-free) mode

Many Bluetooth headsets have two ways of connecting: a high-quality stereo mode for music and video, and a call mode that also uses the headset's microphone. In call mode, sound is usually lower quality and can seem quieter or muffled.

Windows may switch to call mode when an app, such as a meeting tool, starts using the headset's microphone. Signs of this include:

- Two entries for the same headphones in the output list, one with a name like "Headset" or "Hands-Free".
- Sound that turns flat and quiet as soon as a call starts.

To fix it, choose the stereo entry for your headphones as the output, and if you do not need the headset's microphone, set your laptop's built-in microphone as the input in the same Sound settings. Microsoft notes that headphones supporting the **A2DP** profile can stream higher-quality audio; your headphones' manual or the maker's website will say whether yours do.

## 5. Turn off audio enhancements

Microsoft notes that audio enhancements can reduce or distort output volume.

1. Go to **Start**, then **Settings**, then **System**, then **Sound**.
2. Under **Output**, select your headphones.
3. Find **Audio enhancements**, turn them off and test the sound.

If it makes no difference, you can turn them back on.

## 6. Try a different audio format

1. With the headphones connected, go to **Start**, then **Settings**, then **Bluetooth & devices**, then **Devices**, and select your headphones.
2. Select **Advanced sound properties**. This only appears while the device is connected.
3. Under the output settings, try a different **Format**. Microsoft suggests **2 channels, 16 bit, 48000 Hz (DVD Quality)** as one to test.

You may find a similar **Default format** option under **System**, then **Sound**, then your device, then **Advanced**.

## 7. Check whether Windows lowers sound during calls

Windows can automatically turn down other sounds when it detects a call. In the older Sound control panel, this is under a **Communications** tab. If music goes quiet whenever a meeting app is open, set that option to do nothing. The control panel layout varies between Windows versions, so skip this step if you cannot find it.

## 8. Remove and pair the headphones again

A fresh pairing clears many stuck settings.

1. Go to **Start**, then **Settings**, then **Bluetooth & devices**.
2. Find your headphones, select **More options** (the three dots), then **Remove device**.
3. Put the headphones in pairing mode, select **Add device** and choose them from the list.

If they do not show up, Microsoft suggests turning Bluetooth off, waiting about ten seconds, and turning it back on. Also make sure the headphones are charged and close to the computer, and keep them away from USB 3.0 ports and unshielded USB devices, which can interfere with the connection.

## 9. Run the Bluetooth troubleshooter

Go to **Settings**, then **System**, then **Troubleshoot**, then **Other troubleshooters**, and select **Run** next to **Bluetooth**. On Windows 11 you can also run it from the **Get Help** app.

## 10. Update drivers and Windows

Out-of-date drivers can cause low or broken audio.

1. Open **Device Manager** from the Start menu.
2. Expand **Bluetooth**, right-click your adapter (its name often includes "radio") and select **Update driver**, then **Search automatically for updated driver software**.
3. Do the same under **Sound, video and game controllers** for your audio device.
4. If Windows finds nothing, download the latest drivers for your exact model from your laptop maker's support site.
5. Check **Start**, then **Settings**, then **Windows Update**, then **Check for updates**.

Restart the computer afterwards, even if you are not asked to.

## If it is still quiet

Test the headphones with another device. If they are quiet everywhere, the problem is the headphones, their settings app or a volume limit. If they are loud elsewhere but quiet on this laptop, the cause is on the Windows side, and contacting your laptop maker's support is the next step.

## A word on volume

Once your headphones work properly, the loudest setting may be louder than you need. The World Health Organization suggests keeping personal audio below about 60% of maximum volume. Our guide on [safe listening](/blog/safe-listening-volume) explains how loud is too loud.

## Checklist

- Raise the volume on the headphones and check any limiter in their app.
- Select the headphones as the output and check the volume mixer.
- Use the stereo connection, not the call (hands-free) one.
- Turn off audio enhancements and try another format.
- Remove and re-pair the headphones.
- Run the Bluetooth troubleshooter and update drivers.

## Sources

- [Fix low or quiet sound in Windows](https://support.microsoft.com/en-us/windows/hardware/audio/fix-low-or-quiet-sound-in-windows) (Microsoft Support)
- [Fix Bluetooth connected but no sound issue on Windows](https://support.microsoft.com/en-us/windows/hardware/bluetooth/fix-bluetooth-connected-but-no-sound-issue-on-windows) (Microsoft Support)
- [Fix Bluetooth problems in Windows](https://support.microsoft.com/en-us/windows/hardware/bluetooth/fix-bluetooth-problems-in-windows) (Microsoft Support)
- [Deafness and hearing loss: safe listening](https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening) (World Health Organization)

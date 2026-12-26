You set up a proxy, open a "what is my IP" site, and it shows the proxy's address. Job done? Not always. A feature called WebRTC can still expose your real IP address to any website that asks for it, even while ordinary page traffic goes through the proxy. This is known as a **WebRTC leak**.

This article explains what WebRTC is, why the leak happens, how to test your own browser in about two minutes, and which fixes work without breaking video calls.

## What WebRTC is

WebRTC (Web Real-Time Communication) is a set of browser technologies that lets web pages make direct audio, video and data connections. It is what powers browser-based video calls, screen sharing and many file-transfer tools. It is built into Chrome, Edge, Firefox and Safari, and it is genuinely useful.

To connect two people directly, each browser needs to know how it can be reached. WebRTC gathers a list of possible addresses, called *ICE candidates*. To find your public address, the browser asks a **STUN server**: "what IP address do you see me coming from?" The answer is your real public IP.

## Why a proxy does not always stop it

A typical browser proxy (HTTP or SOCKS) tells Chrome to send normal web requests through another server. Websites then see the proxy's IP address.

WebRTC traffic is different. It usually uses UDP and is negotiated separately from normal page loads. Unless the browser is told to keep WebRTC on the proxy, the STUN request can leave your computer directly. A script on the page can read the resulting candidates and send your real IP back to the site.

![Diagram: page traffic goes from the browser through the proxy to the website, while a WebRTC request goes straight to a STUN server that sees your real IP, which a page script can read](/blog/what-is-a-webrtc-leak/webrtc-leak-path.svg "The red route is the WebRTC leak that a browser proxy can miss")

A few points that often cause confusion:

- **Local IP addresses are mostly hidden now.** Modern Chrome replaces private addresses such as `192.168.x.x` with random `.local` names (mDNS) on sites that you have not given camera or microphone access. The concern today is mainly your **public** IP.
- **A full VPN is less likely to leak**, because it routes all traffic from your device, including UDP. Leaks can still happen with split tunnelling, a dropped VPN connection or IPv6 traffic that the VPN does not cover.
- **Browser-only proxies are the most exposed**, because they change the browser's routing but not your whole network.

## How to test your browser

You can check for a leak in a couple of minutes.

1. **Without any proxy or VPN**, open a WebRTC test page such as the WebRTC test on BrowserLeaks or the test on ipleak.net. Note the public IP address it shows. This is your real address.
2. **Turn on your proxy or VPN** and reload the same page.
3. Compare the results. Look at the section that lists WebRTC or ICE candidates.

| What you see with the proxy on | What it means |
|---|---|
| Only the proxy's IP address | No leak |
| Your real public IP appears anywhere | WebRTC leak |
| `.local` hostnames only, no real IP | Normal, not a leak |
| No WebRTC data at all | WebRTC is blocked or restricted |

Repeat the test in each browser and profile you use, because settings are separate.

## How to fix a WebRTC leak in Chrome

Chrome does not have a simple on/off switch for WebRTC in its settings. Instead, extensions with the "privacy" permission can set a policy that controls which network routes WebRTC may use. The available policies are:

- **default:** WebRTC may use all network interfaces. Leaks are possible.
- **default public and private interfaces:** uses the default route plus private addresses.
- **default public interface only:** uses only the default public route, which limits exposure on machines with several network adapters.
- **disable non-proxied UDP:** WebRTC traffic must go through the proxy (using TCP), or it is not sent. This is the strongest option when you use a proxy.

The last option is what most privacy and proxy extensions apply. The trade-off is that some video-calling sites may connect more slowly or fail if your proxy does not support the traffic, because direct peer-to-peer connections are no longer allowed.

### Other ways to reduce the risk

- **Use a system-wide VPN** with a kill switch, and check that it covers IPv6 or that IPv6 is disabled on that connection.
- **In Firefox**, advanced users can set `media.peerconnection.enabled` to `false` in `about:config`. This turns WebRTC off completely, so browser video calls will stop working until you switch it back.
- **Keep a separate browser profile** for proxied browsing, with only the extensions you need.

## Should you just disable WebRTC?

For most people, no. WebRTC is how Google Meet, many support chats and browser games work. A better approach is to restrict it only while you are using a proxy, and leave it normal the rest of the time. Retest after every browser update or extension change, because settings can be reset.

## Summary

- WebRTC can reveal your real public IP even when web pages load through a proxy.
- The leak comes from STUN requests that bypass browser-level proxy settings.
- Test by comparing a WebRTC test page with and without the proxy.
- In Chrome, the "disable non-proxied UDP" policy, applied by a privacy or proxy extension, is the most effective fix.
- Recheck after updates, and remember that a full VPN changes the picture.

Privacy tools are only as good as the weakest setting. Spending two minutes on a WebRTC test tells you whether your setup actually does what you think it does.

## Sources

- [chrome.privacy API](https://developer.chrome.com/docs/extensions/reference/api/privacy) (Chrome for Developers)
- [Chrome 47 WebRTC: Media Recording, Secure Origins and Proxy Handling](https://developer.chrome.com/blog/chrome-47-webrtc) (Chrome for Developers)
- [PSA: Private IP addresses exposed by WebRTC changing to mDNS hostnames](https://groups.google.com/a/chromium.org/g/blink-dev/c/z5hSy6Rf_aE/m/amoojRkSAgAJ) (Chromium blink-dev)
- [privacy.network](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/privacy/network) (MDN Web Docs)

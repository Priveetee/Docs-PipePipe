# WebView and YouTube playback

**WebView** is a small browser built into Android. PipePipe uses it, on your device,
to obtain the proof that YouTube asks for before it sends a video. If WebView does
not start, YouTube videos do not either.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/webview-playback.svg-->
</div>

## "Android WebView failed to initialize"

Older versions said "WebView error. Please try again."

1. Tap **Retry**. It is often enough.
2. Close PipePipe completely and open it again.
3. Check that a web page opens on your phone. Without a connection to Google, the
   proof cannot be obtained; see
   [DNS filtering](./youtube-playback#every-youtube-video-fails-check-dns-filtering).
4. Restart the phone.
5. If you are logged in to YouTube, log out and log in again in **Settings >
   Account**.
6. Update WebView, as explained below.

If the message comes back from time to time but **Retry** works, there is nothing to
change on your phone.

If the message is **"Android WebView is required"**, WebView is missing or turned off:
see [which WebView Android uses](#see-which-webview-android-uses).

An older version of PipePipe said **"WebView unavailable. Please make sure your
WebView version is higher than 80"**. This limit no longer exists: update PipePipe
first.

::: tip WebView is not always the cause
A video that stops, a countdown, or a message about your network are different
problems: see [YouTube playback](./youtube-playback).
:::

## Update WebView

1. Open the Play Store and look for **Android System WebView**. If it offers
   **Update**, accept.
2. Do the same for **Google Chrome**: on some phones, Chrome plays the role of
   WebView.
3. Restart the phone.

On a phone without the Play Store, WebView comes with the system updates. Install the
latest one that your phone or your ROM offers.

Do not download a WebView from an unknown site. Android only accepts the ones that
the manufacturer allowed, and a random file changes nothing.

## See which WebView Android uses

1. Open the Android settings and search for **WebView implementation**. If nothing
   appears, first turn on the developer options: in **About phone**, tap **Build
   number** seven times.
2. Check that one line is selected. Write down its name and its full version.
3. If several lines are available, choose another one, then restart PipePipe.

![Android WebView implementation screen](/screenshots/android-webview-provider-api36.png)

*The name and the version are examples; yours will differ.*

If no line is selected, or if the list is empty, WebView is disabled. Open the
Android settings, then **Apps**, show the system apps, and enable **Android System
WebView**.

## Old phones and phones without Google

PipePipe needs Android 7.0 or newer, but not a recent WebView, and no Google service.
We played YouTube videos on clean systems without the Play Store or Chrome, with the
WebView that came with them:

| System | WebView |
| --- | --- |
| Android 7.0 | 52.0.2743.100 |
| Android 8.1 | 61.0.3163.98 |

::: details See the two tests
<div class="screenshot-callout" role="img" aria-label="YouTube playback in PipePipe on Android 7 with the original WebView 52">
  <img src="/screenshots/pipepipe-playback-5.5.0-android7-webview52.png" alt="YouTube playback in PipePipe on Android 7 with WebView 52">
  <svg viewBox="0 0 1080 960" aria-hidden="true">
    <rect class="callout-box" x="12" y="66" width="1056" height="608" rx="28" />
    <path class="callout-arrow" d="M 920 770 L 990 692 M 950 706 L 990 692 L 980 734" />
    <circle class="callout-number" cx="920" cy="770" r="42" /><text x="920" y="770">1</text>
  </svg>
</div>

*Android 7.0 with its original WebView.*

<div class="screenshot-callout" role="img" aria-label="YouTube playback in PipePipe on Android 8.1 with the original WebView 61">
  <img src="/screenshots/pipepipe-playback-5.5.0-android8-webview61.png" alt="YouTube playback in PipePipe on Android 8.1 with WebView 61">
  <svg viewBox="0 0 1080 960" aria-hidden="true">
    <rect class="callout-box" x="12" y="66" width="1056" height="608" rx="28" />
    <path class="callout-arrow" d="M 920 770 L 990 692 M 950 706 L 990 692 L 980 734" />
    <circle class="callout-number" cx="920" cy="770" r="42" /><text x="920" y="770">1</text>
  </svg>
</div>

*Android 8.1 with its original WebView.*
:::

An old WebView no longer receives security fixes. It is good enough for PipePipe, but
avoid browsing the web with it.

A WebView that is too recent for the system can fail: version 138, for example,
installs on Android 8.1 but does not start. Prefer the one your system provides.

## Report a WebView problem

Attach the error report, and add:

```text
PipePipe version:
Android version and device, or the name of the ROM:
Name and full version of the WebView:
Does Retry work? Logged in to YouTube or not?
```

Developers will find the details in [Attestation](/developer-guide/sabr-attestation).

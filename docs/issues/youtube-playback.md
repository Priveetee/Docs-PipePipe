# YouTube playback, network, and sign-in

Find your message in this diagram first. Each case has its own section below.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/playback-help.svg-->
</div>

## First steps

1. **Update PipePipe.** YouTube changes often, and an update fixes most
   failures. Compare your version with
   [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases).
2. Tap **Retry** once. Some failures last only one attempt.
3. Close PipePipe completely and open it again.
4. Try another video. If only one fails, go to
   [One video fails](#one-video-or-a-few-fail-while-other-videos-play).

| What you see | Where to look |
| --- | --- |
| "YouTube is limiting requests from your network" or "flagged requests from your network as unusual" | [YouTube limits your network](#youtube-limits-your-network) |
| "Sign in to confirm you're not a bot", `AntiBotException`, "got HTML, expected JSON" | [YouTube limits your network](#youtube-limits-your-network) |
| **Network error** on every video | [DNS filtering](#every-youtube-video-fails-check-dns-filtering) |
| A countdown before the video | [A countdown appears](#a-countdown-appears-before-the-video) |
| Playback stops around 0:59 | [Playback stops with a 403](#playback-stops-around-1-minute-with-a-403) |
| "Could not get any stream" on every video | [YouTube changed its encryption](#could-not-get-any-stream-on-every-video) |
| "Android WebView failed to initialize" or "Android WebView is required" | [WebView](./webview) |

## YouTube limits your network

YouTube sometimes decides that the requests coming from your connection look like
those of a robot. It can happen to a whole street or to all the users of a VPN. It
is not a defect of PipePipe, and reinstalling the app changes nothing.

<div class="screenshot-callout" role="img" aria-label="Screen saying that YouTube flagged the network, with the Log in, Retry and Report buttons numbered">
  <img src="/screenshots/pipepipe-network-flagged-5.6.2-api36.png" alt="PipePipe message when YouTube flags your network">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="395" y="1170" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1235" r="42" /><text x="740" y="1235">1</text>
    <rect class="callout-box" x="395" y="1313" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1378" r="42" /><text x="740" y="1378">2</text>
    <rect class="callout-box" x="395" y="1456" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1521" r="42" /><text x="740" y="1521">3</text>
  </svg>
</div>

***1** logs you in to YouTube. **2** tries again. **3** opens the error report.*

Try these, in order:

1. Wait a few minutes, then tap **Retry**. The limit is often temporary.
2. **Change network.** Switch from Wi-Fi to mobile data, or the other way round.
   If you use a VPN, choose another server or turn it off.
3. If PipePipe shows **Verify**, tap it and complete the check that YouTube asks
   for.
4. If nothing helps, tap **Log in**. YouTube accepts more requests from an
   account. Read [Do you need an account?](./accounts-and-services#do-you-need-an-account)
   first, because it has drawbacks.

If the message appeared after a video stayed open for hours, restarting PipePipe is
enough.

Older versions showed the same problem as "Sign in to confirm you're not a bot",
`AntiBotException` or "got HTML, expected JSON". Update to get the clear message
and the buttons.

## Every YouTube video fails: check DNS filtering

An ad blocker, a private DNS, a VPN or your router may block an address that
PipePipe needs. Then every YouTube video fails almost immediately, while the other
services work.

### Step 1: check that a filter is the cause

The quick test: turn Wi-Fi off and play the same video with mobile data. If it
plays, the filter is on your Wi-Fi network. Otherwise, look at the error report.

PipePipe hides the report for a network error. Go to the end of **Settings >
Advanced**, turn on **Allow reporting all errors from the error panel**, then open the
video again. On the error screen, tap **Report**:

<div class="screenshot-callout" role="img" aria-label="Report button highlighted on the PipePipe Network error screen">
  <img src="/screenshots/pipepipe-network-error-5.7.1-api36.png" alt="PipePipe Network error screen with Retry and Report buttons">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="400" y="1256" width="280" height="140" rx="28" />
    <path class="callout-arrow" d="M 830 1200 C 790 1230, 750 1270, 700 1305" />
    <circle class="callout-number" cx="850" cy="1180" r="42" /><text x="850" y="1180">1</text>
  </svg>
</div>

On the next page, tap the share icon and copy the text into a note:

<div class="screenshot-callout" role="img" aria-label="Share button highlighted on the PipePipe Error report screen">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="PipePipe Error report screen with the share button">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="940" y="140" width="135" height="145" rx="24" />
    <path class="callout-arrow" d="M 815 600 C 870 480, 940 360, 990 290" />
    <circle class="callout-number" cx="800" cy="640" r="42" /><text x="800" y="640">2</text>
  </svg>
</div>

Search the text for `googleapis.com` and `google.com`. If you see one of these
forms, a filter is blocking the address:

```text
jnn-pa.googleapis.com/0.0.0.0:443
jnn-pa.googleapis.com/127.0.0.1:443
localhost/127.0.0.1:...
```

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/dns-filtering.svg-->
</div>

### Step 2: find which filter is responsible

Check these places one at a time:

1. **Private DNS of Android.** Open the Android settings, then **Network &
   internet > Private DNS**. On Samsung: **Connections > More connection
   settings > Private DNS**.
2. **A VPN, an ad blocker or a firewall** installed on the device. Look at its list
   of blocked requests.
3. **The router**, or a service such as Pi-hole, AdGuard Home or NextDNS. Look at
   its log.
4. **The hosts file**, if your device is rooted.

<div class="screenshot-callout" role="img" aria-label="Private DNS row highlighted in Android Network and internet settings">
  <img src="/screenshots/android-network-private-dns-api36.png" alt="Android Network and internet settings with the Private DNS row">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="35" y="1700" width="1010" height="225" rx="28" />
    <path class="callout-arrow" d="M 970 1640 C 925 1670, 900 1710, 865 1760" />
    <circle class="callout-number" cx="985" cy="1620" r="42" /><text x="985" y="1620">3</text>
  </svg>
</div>

**3.** Open **Private DNS**. This page also shows whether a VPN is active.

<div class="screenshot-callout" role="img" aria-label="Android Private DNS mode dialog highlighted">
  <img src="/screenshots/android-private-dns-api36.png" alt="Android Private DNS mode dialog">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="105" y="805" width="860" height="410" rx="28" />
    <path class="callout-arrow" d="M 965 705 C 920 730, 900 775, 865 835" />
    <circle class="callout-number" cx="980" cy="690" r="42" /><text x="980" y="690">4</text>
  </svg>
</div>

**4.** Choose **Automatic** for the test. If the videos play, the service written in
this window was blocking them.

### Step 3: allow the required addresses

In the filter you found, add these two addresses **and all their subdomains** to
the list of allowed addresses:

- `googleapis.com`
- `google.com`

Some tools expect `*.googleapis.com`. You do not need to turn off the rest of the
filtering. PipePipe uses these addresses to obtain the proof that YouTube asks for
before it sends the video; this does not need the Google Play services.

### Step 4: check that it works

1. Turn airplane mode on and off, so that the old answers are forgotten.
2. Close PipePipe completely, open it again, and play the same video.

The maintainer keeps the list of required addresses in
[#2757](https://github.com/InfinityLoop1308/PipePipe/issues/2757).

### Public Wi-Fi, school or work

Some networks block YouTube entirely. You cannot change their filter: use mobile
data, or a VPN that carries all the traffic of the phone.

### "Unable to resolve host" or a timeout

Your connection dropped for a moment. Check that a web page opens, then tap
**Retry**. If it keeps happening on one network only, restart the router.

## A countdown appears before the video

YouTube sometimes makes PipePipe wait before it sends the video. PipePipe shows the
remaining seconds, and playback then starts by itself. The wait can be a few seconds
or last up to about half a minute.

It depends on your network, your account and the video, so it changes from one day
to the next. There is nothing to repair:

- let the countdown finish: reopening the video can start it again;
- if it is long every time, try another network;
- see also [Choose the extraction endpoint](#choose-the-extraction-endpoint).

In the background, the notification says **Waiting for YouTube**.

## Playback stops around 1 minute with a 403

The video starts well, then stops around 0:59. The error report contains
`Response code: 403` and `Endpoint: visionos`.

YouTube is withdrawing the access that PipePipe calls **VisionOS**, which is used by
default when you are not logged in. Change it:

1. Open **Settings > Advanced > YouTube extraction endpoint**.
2. Choose **MWEB (SABR)**. PipePipe restarts.
3. Open the video again.

The same choice helps when a video stops later, for example after one or two
minutes, with a 403.

If every video fails after the change, look at
[DNS filtering](#every-youtube-video-fails-check-dns-filtering): MWEB needs the
addresses listed there.

## "Could not get any stream" on every video

YouTube changed the way it encrypts its videos, and PipePipe must learn the new one.
This usually affects everyone at the same time.

1. Update PipePipe.
2. If there is no new version yet, try again a few hours later. PipePipe also uses
   an online service that the maintainer can correct without an update.
3. If it only happens from time to time, **Retry** is enough.

## One video (or a few) fail while other videos play

- **It is a live stream that has not started.** PipePipe can show an error page
  instead of the waiting page. Come back when the stream begins.
- **It is reserved for members, has an age limit, or is private.** You need to
  [log in](./accounts-and-services) with an account that can watch it.
- **It is blocked in your country.** Check it in a browser.
- **It stutters or the picture is black.** See
  [Picture, sound, and Android Auto](./android).

Otherwise tap **Retry** once, then try another
[endpoint](#choose-the-extraction-endpoint) with the same video. If it still fails,
report it with its address.

## Choose the extraction endpoint

This setting decides how PipePipe asks YouTube for a video. Open **Settings >
Advanced > YouTube extraction endpoint**. Changing it restarts the app.

<div class="screenshot-callout" role="img" aria-label="YouTube extraction endpoint picker with its three choices highlighted">
  <img src="/screenshots/pipepipe-endpoint-picker-5.5.0-api36.png" alt="YouTube extraction endpoint picker on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="55" y="1005" width="970" height="428" rx="24" />
    <circle class="callout-number" cx="1025" cy="1005" r="42" /><text x="1025" y="1005">1</text>
  </svg>
</div>

***1** shows the three choices. When you are logged in, only MWEB is available.*

| Choice | When to use it |
| --- | --- |
| **VisionOS** | Default when you are not logged in. Starts quickly, but YouTube is withdrawing it: it can stop around 0:59. |
| **MWEB (SABR)** | The most durable choice, and the only one when you are logged in. A countdown can appear before the video. |
| **TV (Samsung)** | Another choice to try when the two others fail. It may stop working one day. |

Change one thing at a time, and test with the same video each time.

## Being logged in

An account can unblock a limited network, but it brings constraints: see
[Accounts and services](./accounts-and-services). If a problem starts right after
you log in, log out and try again.

## Report a playback problem

Use **Report** on the error screen: the generated text already contains the version,
the endpoint and the address of the video. Add what you tried:

```text
Error report:
Does another video play?
Does it work with mobile data, or without the VPN?
Endpoints tried:
When it stops (start, time, after a jump, when coming back to the app):
```

Never publish your IP address, a cookie or an account name.

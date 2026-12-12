# Accounts and services

## Do you need an account?

Usually not. PipePipe works without any account, and your subscriptions stay on
your device. Log in to YouTube only for one of these reasons:

- YouTube blocks your network and asks you to log in;
- you want to watch a video with an age limit;
- you want to watch videos reserved for the members of a channel;
- you want YouTube's automatic translation of subtitles.

Being logged in has drawbacks on YouTube: only AVC video formats, no audio-only
download, no rewinding in a live stream in progress, and playback that is a
little less reliable. If a problem starts right after you log in, log out and try
again.

## Log in, log out

Open **Settings > Account**, choose the service, then **Login** or **Log out**.

<div class="screenshot-callout" role="img" aria-label="Account settings with the service list and the cookie clearing entry highlighted">
  <img src="/screenshots/pipepipe-account-5.6.2-api36.png" alt="Account settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="304" width="1056" height="430" rx="28" />
    <circle class="callout-number" cx="900" cy="304" r="42" /><text x="900" y="304">1</text>
    <rect class="callout-box" x="12" y="888" width="1056" height="212" rx="28" />
    <circle class="callout-number" cx="900" cy="888" r="42" /><text x="900" y="888">2</text>
  </svg>
</div>

***1** opens each service. **2** logs you out everywhere and forgets everything.*

### You were logged out automatically

PipePipe checks your session once a day. If the site closed it, PipePipe shows a
message saying that the login has expired and logs you out. Log in again.

### Change account

Log out, then log in with the other account. If the site logs you straight back
in with the old one:

1. Check that **Settings > Advanced > Keep web session on logout** is off. This
   option keeps the session of the website on purpose, so that logging in again
   is faster.
2. Tap **Settings > Account > Clear WebView cookies and log out**, then log in
   again. This logs you out of **all** services.

### A members-only or age-restricted video refuses to play

1. Check that you are logged in, and that the video plays in a browser with the
   same account.
2. Log out, tap **Clear WebView cookies and log out**, then log in again. An old
   session is the usual cause.

## YouTube asks you to log in or to verify

The messages about your network, and what to do about them, are in
[YouTube playback](./youtube-playback#youtube-limits-your-network).

If you solved a reCAPTCHA and it keeps coming back, open **Settings > History and
cache** and tap **Clear reCAPTCHA cookies**. It does not log you out.

## SoundCloud, Bandcamp, PeerTube or media.ccc.de is missing

These services are now plugins. [Install the plugin](/user-guide/plugins) and the
service comes back with your subscriptions. A SoundCloud track protected by
SoundCloud (DRM) cannot be played, with or without the plugin.

## BiliBili and NicoNico

- **BiliBili: no picture, or an error when the video starts.** Open **Settings >
  Player > Enable advanced formats** and turn off **HEVC**. PipePipe then uses
  AVC, which every device can play.
- **NicoNico: nothing works.** The site itself is sometimes down. Check it in a
  browser before you report a problem.

The YouTube extraction endpoint has no effect on these services.

## Report an account problem

Say which service, whether you are logged in, and the exact message. Never
publish a password, a cookie, an email address or a recording of the login page.

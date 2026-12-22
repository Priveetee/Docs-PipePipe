# Installation and updates

PipePipe is not on Google Play. You install it from one of the sources below,
and the simplest is to keep the same source afterwards for the updates.

::: warning An app from Google Play is not PipePipe
Some apps reuse PipePipe under another name, sometimes with ads. They have no link
with the project. [Is it the real PipePipe?](./official-app) helps you recognise
them, and leave one without losing your subscriptions.
:::

## Before you start

You need **Android 7.0 or newer**. To check, open the Android **Settings** and
look for **About phone**, then **Android version**.

A new version of PipePipe does not install on Android 6. The older versions stay
on the releases page, but they no longer receive fixes, and YouTube changes too
often for them to keep working.

## Which file to download

Each release contains several files ending in `.apk`. They are the same app,
prepared for different processors. You only need one.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/which-apk.svg-->
</div>

- **arm64-v8a** suits almost every phone and tablet. Start with this one.
- **armeabi-v7a** is for very old phones and for many TV boxes and TV sticks.
- **x86_64** and **x86** are for PCs and Android emulators.

Choosing the wrong one breaks nothing: Android refuses to install it, and you
can try another.

## Where to get it

### GitHub Releases

1. Open [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases)
   on your phone.
2. Take the most recent version that is **not** marked **Pre-release**.
3. Under **Assets**, tap the file that matches your device.
4. Open the downloaded file. Android may ask you to allow your browser to
   install apps: tap **Settings**, turn on **Allow from this source**, then confirm.

<div class="screenshot-callout" role="img" aria-label="Assets of a PipePipe release on GitHub, with the arm64-v8a file highlighted">
  <img src="/screenshots/pipepipe-github-assets-5.7.1-api36.png" alt="List of the PipePipe files on GitHub">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="70" y="1530" width="940" height="260" rx="28" />
    <circle class="callout-number" cx="960" cy="1530" r="42" /><text x="960" y="1530">1</text>
  </svg>
</div>

***1**: the file for almost every phone and tablet.*

This is the source that receives new versions first.

### Obtainium

[Obtainium](https://github.com/ImranR98/Obtainium/releases) watches GitHub for
you and installs the updates, without an app store account. Add
`https://github.com/InfinityLoop1308/PipePipe` as a source, and compare the
signing certificate [below](#verify-the-apk) the first time.

### F-Droid and IzzyOnDroid

[F-Droid](https://f-droid.org/packages/InfinityLoop1309.NewPipeEnhanced/) and
[IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/InfinityLoop1309.NewPipeEnhanced)
pick the right file for your device by themselves. They can publish a new
version a little later than GitHub.

## Update

Update from the source you installed from. Your subscriptions, history and
settings stay in place; there is no need to uninstall first.

GitHub, F-Droid and IzzyOnDroid publish PipePipe with the same signature, so you can
also change source without uninstalling. Android only refuses to go back to a version
older than yours: wait until the new source has caught up.

PipePipe can tell you when a new version exists. Open **Settings > Updates**:
the first switch shows a notification when there is one, and **Check for
updates** looks for it right now. It only warns you, it does not install
anything by itself.

**Show pre-releases**, on the same screen, also announces test versions. Leave
it off unless you want to try a specific fix, and make a
[backup](./backup-and-restore) before you do.

## Verify the APK

This optional check confirms that the file really comes from PipePipe. The signature
is the same for all the sources and all the versions.

**With AppVerifier.** Copy these two lines, tap **Verify APK File** and choose the
file, then tap **Verify from clipboard**. The answer must be **SUCCESS**. The page
[Is it the real PipePipe?](./official-app#_4-the-signature) shows it in pictures, and
does the same for an app that is already installed.

```text
InfinityLoop1309.NewPipeEnhanced
DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
```

**With Obtainium.** It accepts the SHA-256 without colons as an allowed signing key:

```text
dec73429ce2563275f5ed19825e44652b32b363a46f38bdff9ad6dcde4842d88
```

The installation is refused? See [Setup, updates, and
backups](/issues/setup#installation-problems).

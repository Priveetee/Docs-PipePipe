# Installation and updates

PipePipe is not on Google Play. You install it from one of the sources below,
and you keep the same source afterwards for the updates.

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
   install apps: accept, then go back and confirm.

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

PipePipe can tell you when a new version exists. Open **Settings > Updates**:
the first switch shows a notification when there is one, and **Check for
updates** looks for it right now. It only warns you, it does not install
anything by itself.

**Show pre-releases**, on the same screen, also announces test versions. Leave
it off unless you want to try a specific fix, and make a
[backup](./backup-and-restore) before you do.

## Verify the APK

This optional check confirms that the file really comes from PipePipe. Obtainium
accepts the first form as an allowed signing key; AppVerifier displays and
compares the second one.

**SHA-256 (hex):**

```
dec73429ce2563275f5ed19825e44652b32b363a46f38bdff9ad6dcde4842d88
```

**SHA-256 (colon-separated):**

```
DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
```

The installation is refused? See [Setup, updates, and
backups](/issues/setup#installation-problems).

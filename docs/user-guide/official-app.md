# Is it the real PipePipe?

Some apps reuse the code of PipePipe and are published under another name, on
Google Play and elsewhere, sometimes with ads added. They have **no link with
PipePipe**: the project does not make them, does not distribute them and cannot
help you with them. The maintainer explains it in the
[official warning](https://github.com/InfinityLoop1308/PipePipe/issues/3293).

This page helps you check the app you have, and move to the official one while
keeping your subscriptions.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/official-app.svg-->
</div>

## The official app

| | The official PipePipe |
| --- | --- |
| Name | **PipePipe** |
| Price | Free, no ads, open source |
| Where it is published | [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases/latest), [F-Droid](https://f-droid.org/packages/InfinityLoop1309.NewPipeEnhanced/), [IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/InfinityLoop1309.NewPipeEnhanced) |
| Google Play | **Not published there** |
| Package name | `InfinityLoop1309.NewPipeEnhanced` |

The **package name** is the technical name that Android gives to an app. The
title and the icon are easy to imitate, so the package name is a better clue.

The GitHub account ends in **1308** and the package name in **1309**: both are
correct. `NewPipeEnhanced` is normal too, because PipePipe comes from NewPipe.

On GitHub, check the address before you download:

<div class="screenshot-callout" role="img" aria-label="GitHub release page with the address and the InfinityLoop1308 / PipePipe project name highlighted">
  <img src="/screenshots/pipepipe-github-release-5.7.1-api36.png" alt="Official PipePipe release page on GitHub">
  <svg viewBox="0 0 1080 1500" aria-hidden="true">
    <rect class="callout-box" x="122" y="150" width="560" height="126" rx="28" />
    <circle class="callout-number" cx="700" cy="150" r="42" /><text x="700" y="150">1</text>
    <rect class="callout-box" x="36" y="470" width="566" height="100" rx="28" />
    <circle class="callout-number" cx="640" cy="520" r="42" /><text x="640" y="520">2</text>
  </svg>
</div>

***1**: the site is github.com. **2**: the project is InfinityLoop1308 / PipePipe.*

::: info "Support the Project" is not an ad
After an update, the official app may show a **Support the Project** message with
a link to Ko-fi, or an **Announcement**. They come from the PipePipe project
itself. You can tap **No** and go on using the app as before.
:::

## Known copies

| Name shown | Package name |
| --- | --- |
| Tube Video Downloader &Mp3, or Video Downloader | `com.video.downloader.ttypldre` |
| SuperVideo | `com.video.downloader.eopiu` |
| TubeDownloader | `com.tubeDownloader.video.dfdoo` |

Compare the package name, not the title: a publisher can change the title at any
time, and it can differ from this table.

The list is not complete: if your app is not in it, that does not prove that it is
official. New names are added to the
[official warning](https://github.com/InfinityLoop1308/PipePipe/issues/3293).

## Check your app

Four checks, from the quickest to the most reliable. Stop as soon as one of them
tells you that it is a copy.

### 1. The name

The official app is called **PipePipe**. With another name, it is another app, even
if its screens look the same.

That does not make every similar app a bad one. NewPipe, for example, looks close
because PipePipe comes from it; it is a separate project, with its own help.

An app called **PipePipe Debug** is a test version. You only have it if you
installed it on purpose, to try a fix.

### 2. Where it came from

1. Keep your finger on the icon of the app, then tap **App info**.
2. Go down to the end of the page, to **App details**.
3. Read the line **App installed from**.

<div class="screenshot-callout" role="img" aria-label="End of the Android App info page with App details, App installed from Chrome highlighted">
  <img src="/screenshots/pipepipe-app-info-5.7.1-api36.png" alt="Android App info page of PipePipe">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="30" y="2010" width="1020" height="172" rx="28" />
    <path class="callout-arrow" d="M 860 1880 C 800 1910, 730 1950, 660 2000" />
    <circle class="callout-number" cx="890" cy="1860" r="42" /><text x="890" y="1860">1</text>
  </svg>
</div>

***1**: this PipePipe was downloaded with Chrome.*

| What you read | What it means |
| --- | --- |
| Google Play Store | This is not PipePipe |
| F-Droid | A good sign, PipePipe is published there |
| Obtainium | Official if the source you added is `https://github.com/InfinityLoop1308/PipePipe` |
| Chrome, another browser, a file manager | It depends on the site: go on to the next check |
| Nothing at all | Android does not know: go on to the next check |

The words can change a little from one brand of phone to another.

### 3. The package name

It must be exactly this one:

```text
InfinityLoop1309.NewPipeEnhanced
```

The settings of Android do not always show it. You can read it here:

- **On a Google Play page.** Look at the address in the browser: the package name
  comes after `id=`. In the Play Store app, share the page and look at the link.
- **In an error report.** Read the line **Package**.
- **In AppVerifier.** It is written above the name of each app; see the
  [next check](#_4-the-signature).

<div class="screenshot-callout" role="img" aria-label="PipePipe error report with the Package line highlighted">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="Error report of the official PipePipe">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="26" y="1159" width="1028" height="54" rx="16" />
    <path class="callout-arrow" d="M 880 1370 C 850 1330, 815 1280, 780 1232" />
    <circle class="callout-number" cx="900" cy="1405" r="42" /><text x="900" y="1405">1</text>
  </svg>
</div>

***1**: the package name of the official app. Slide the line to the left to read the
end of it.*

You do not need to wait for a real error to see this page:

1. Turn on **Settings > Advanced > Allow reporting all errors from the error
   panel**, the last line of the page.
2. Turn off Wi-Fi and mobile data, then open a video.
3. Tap **Report**. Nothing is sent as long as you do not press one of the buttons
   at the bottom of the page.
4. Go back, and turn the Internet on again.

### 4. The signature

This is the most reliable check. A developer signs an app with a secret key, and
nobody else can produce the same signature. A copy can take the name, the icon and
even the package name of PipePipe, but not its signature.

[AppVerifier](https://github.com/soupslurpr/AppVerifier) compares it for you. It is
a free and open source app, works without the Internet, and needs Android 9 or
newer. Install it from
[Accrescent](https://accrescent.app/app/dev.soupslurpr.appverifier) or from
[its GitHub page](https://github.com/soupslurpr/AppVerifier/releases/latest), and
accept its conditions the first time you open it.

1. Copy these two lines, both of them:

   ```text
   InfinityLoop1309.NewPipeEnhanced
   DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
   ```

2. Open AppVerifier, tap **App List**, then look for the app you want to check.
3. Tap its name, then **Verify from clipboard**.
4. Read **Verification Status**, at the bottom.

<div class="screenshot-callout" role="img" aria-label="AppVerifier app list with the package name of PipePipe highlighted">
  <img src="/screenshots/appverifier-list-api36.png" alt="AppVerifier app list with PipePipe Debug and PipePipe">
  <svg viewBox="0 0 1080 800" aria-hidden="true">
    <rect class="callout-box" x="24" y="548" width="1032" height="166" rx="28" />
    <circle class="callout-number" cx="960" cy="548" r="42" /><text x="960" y="548">1</text>
  </svg>
</div>

***1**: the official app, with its package name above. The other one, which ends in
`.debug`, is a test version.*

<div class="screenshot-pair">
<div class="screenshot-callout" role="img" aria-label="AppVerifier result SUCCESS for the official PipePipe">
  <img src="/screenshots/appverifier-success-api36.png" alt="AppVerifier shows SUCCESS for the official PipePipe">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="224" y="1880" width="632" height="168" rx="80" />
    <circle class="callout-number" cx="930" cy="1964" r="48" /><text x="930" y="1964">1</text>
  </svg>
</div>
<div class="screenshot-callout" role="img" aria-label="AppVerifier result FAILURE for an app that is not the official PipePipe">
  <img src="/screenshots/appverifier-failure-api36.png" alt="AppVerifier shows FAILURE for another app">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="248" y="1880" width="584" height="168" rx="80" />
    <circle class="callout-number" cx="906" cy="1964" r="48" /><text x="906" y="1964">2</text>
  </svg>
</div>
</div>

- **1, SUCCESS in green**: this is the official PipePipe.
- **2, FAILURE in red**: it is not the official app; here, we compared the test
  version. Before you decide, make sure that you copied the two lines in full.
- **Internal Database Status: NOT FOUND** is normal. AppVerifier has its own list of
  apps, and PipePipe is not in it. Only the status at the bottom counts.

**Before you install a file**, you can do the same check: tap **Verify APK File** in
AppVerifier, choose the file you downloaded, then tap **Verify from clipboard**.

## You installed a copy

Do not delete it straight away: take your subscriptions first. We have not tried these
copies, so their menus may differ from the ones below.

1. **Save your subscriptions.** In the copy, look for **Settings > Backup > Export
   subscriptions** and keep the file. Leave the full database aside: it can bring
   the settings of the copy into your new app. If this menu does not exist, write down
   the channels you follow.
2. **Log out.** If you logged in to YouTube or to another service inside the copy,
   log out there. Then look at the
   [devices connected to your Google account](https://support.google.com/accounts/answer/3067630)
   and sign out of the sessions you do not recognise.
3. **Check your payments.** PipePipe is free. If you paid for something in the copy,
   the money went to its publisher. Uninstalling an app does not stop a Google Play
   subscription; you have to
   [cancel it yourself](https://support.google.com/googleplay/answer/7018481).
4. **Uninstall the copy.** Installing PipePipe does not replace it: for Android, they
   are two different apps.
5. **Install the official app** from one of the sources on the
   [installation page](./installation#where-to-get-it).
6. **Bring your subscriptions back** with **Settings > Backup > Import subscriptions**.
   Open a few channels to check that everything is there.

The PipePipe project cannot guarantee what these apps do, neither for your security
nor for your privacy.

## Asking for help

- **You use a copy.** Write to its publisher; on Google Play, their address is on
  the page of the app. The copies kept the error report of PipePipe, so they may offer
  to write to the PipePipe project. It is not the right place: the project cannot fix
  an app that it does not publish.
- **You use the official app.** Follow [Reporting a problem](/issues/reporting).

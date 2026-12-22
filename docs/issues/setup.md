# Setup, updates, and backups

## Update first

Many reported problems are already fixed in a newer version. Compare yours with
[GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases), update,
restart PipePipe, then try again.

<div class="screenshot-callout" role="img" aria-label="PipePipe Updates settings with Show pre-releases and Check for updates highlighted">
  <img src="/screenshots/pipepipe-updates-5.5.0-api36.png" alt="PipePipe Updates settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="545" width="1056" height="190" rx="28" />
    <circle class="callout-number" cx="760" cy="545" r="42" /><text x="760" y="545">1</text>
    <rect class="callout-box" x="12" y="790" width="1056" height="175" rx="28" />
    <circle class="callout-number" cx="760" cy="790" r="42" /><text x="760" y="790">2</text>
  </svg>
</div>

***1** also announces test versions. **2** looks for a new version right now.*

If an issue says "fixed in beta" or "fixed in the next version", install exactly
the version it names. Make a [backup](/user-guide/backup-and-restore) first, and
come back to the stable version when it includes the fix.

### The new version is not offered

- You installed from F-Droid or IzzyOnDroid: they can publish a little later
  than GitHub. Wait, or check the date on GitHub Releases.
- You are waiting for a beta: turn on **Settings > Updates > Show
  pre-releases**.
- PipePipe warns you, but does not install the update by itself. Install it from
  the source you used the first time.

## Installation problems

### "App not installed" or "There was a problem parsing the package"

1. Check your Android version. PipePipe needs **Android 7.0 or newer**.
2. Check that you took the right file: `arm64-v8a` for almost every phone,
   `armeabi-v7a` for very old phones and many TV boxes. The
   [installation page](/user-guide/installation#which-file-to-download) helps
   you choose.
3. Download the file again: an interrupted download gives the same message.

### The update conflicts with the installed app

Android only accepts an update signed with the same key as the installed app, and it
refuses a version older than yours. GitHub, F-Droid and IzzyOnDroid all publish
PipePipe with the same signature, so you can go from one to another. A file that
somebody modified is refused.

1. Compare the two version numbers. F-Droid and IzzyOnDroid are sometimes a little
   behind GitHub.
2. Download the file again from [one of the official
   sources](/user-guide/installation#where-to-get-it).
3. Still refused? The PipePipe on your phone may not be the official one: [compare its
   signature](/user-guide/official-app#_4-the-signature).
4. In that case, [export your data](/user-guide/backup-and-restore), and check that the
   file is really there. Then uninstall the app, install the official file, and import
   your data.

::: warning Uninstalling deletes everything
Subscriptions, history and playlists disappear with the app. Never uninstall
before you have an export.
:::

### Two similar apps after the installation

You installed PipePipe and the old app is still there, under another name: it was a
copy. For Android, they are two different apps, and one never updates the other. See
[You installed a copy](/user-guide/official-app#you-installed-a-copy).

### PipePipe closes as soon as it opens

Update PipePipe without uninstalling it. If it still closes, report the problem with the
error report.

## Import problems

An import **replaces** your history, subscriptions and playlists. Export the
current state before you try anything.

- **The import of a NewPipe backup fails or crashes.** Make a fresh export in
  NewPipe and import that one. A file that mixes two databases cannot be
  repaired.
- **Subscriptions are missing.** Look at which service they belong to: SoundCloud,
  Bandcamp, PeerTube and media.ccc.de need a [plugin](/user-guide/plugins).
- **The scheduled backup fails.** Choose its folder again; see
  [Backup and restore](/user-guide/backup-and-restore#scheduled-backup-failed).

There is no synchronisation between two devices. Turn on the scheduled backup,
let an app such as Syncthing copy the folder, and import the file on the other
device when you need it.

## What to report

Never attach a backup to a public issue: it contains your history.

```text
PipePipe version and where it comes from:
Android version and device:
Version installed before:
Exact message:
What you did just before:
```

# Backup and restore

PipePipe keeps everything on your device: subscriptions, history, playlists,
playback positions and settings. There is no PipePipe account to recover them
from, so a backup is the only copy. Make one before you reset the app, change
phone, or try a prerelease.

<div class="screenshot-callout" role="img" aria-label="Backup settings with Import database, Export database and Scheduled backup highlighted">
  <img src="/screenshots/pipepipe-backup-5.6.2-api36.png" alt="PipePipe Backup settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="322" width="1056" height="186" rx="28" />
    <circle class="callout-number" cx="900" cy="322" r="42" /><text x="900" y="322">1</text>
    <rect class="callout-box" x="12" y="566" width="1056" height="140" rx="28" />
    <circle class="callout-number" cx="900" cy="566" r="42" /><text x="900" y="566">2</text>
    <rect class="callout-box" x="12" y="766" width="1056" height="186" rx="28" />
    <circle class="callout-number" cx="900" cy="766" r="42" /><text x="900" y="766">3</text>
  </svg>
</div>

***1** restores a backup and replaces what is in the app. **2** creates one.
**3** creates one regularly, without you having to think about it.*

## Make a backup

1. Open **Settings > Backup**.
2. Tap **Export database**.
3. Choose a folder you can find again, then save the file.
4. If the backup matters to you, copy the file to another device.

::: warning A backup is private
It contains what you watched and who you follow. Do not attach it to a public
issue, and do not send it to someone you do not trust.
:::

## Make backups automatically

1. Open **Settings > Backup** and turn on **Scheduled backup**.
2. Android asks for a folder. Choose one inside **Documents**, for example, and
   confirm the access.
3. Tap **Scheduled backup interval** to choose how often: every 12 hours, every
   day (the default), every 3 days or every 7 days.

![Scheduled backup turned on, with its folder and its interval](/screenshots/pipepipe-backup-scheduled-5.6.2-api36.png)

The first backup is written straight away; check that the file is there. Its
name starts with `PipePipeData-auto-`, followed by the date and the time.
PipePipe waits when the battery is low.

Old backups are never deleted. Open the folder from time to time and remove the
ones you no longer need.

To keep the copies on a second device, let a file synchronisation app such as
Syncthing watch that folder. PipePipe has no synchronisation of its own.

### "Scheduled backup failed"

PipePipe can no longer write to the folder: it was deleted, renamed, or Android
withdrew the access. Open **Settings > Backup > Scheduled backup folder** and
choose the folder again.

## Restore a backup

1. Make an export of the current state first. Importing **replaces** your
   history, subscriptions and playlists; it does not add to them.
2. Open **Settings > Backup > Import database**.
3. Choose the file. PipePipe then asks whether to import the settings too.
4. Restart PipePipe if it asks you to, then check a few subscriptions and one
   playlist.

If the import of a NewPipe backup fails, make a fresh export in NewPipe and use
that new file.

## Only your settings

At the bottom of the same screen, three entries deal with the settings alone.
Your history and your subscriptions are left untouched.

- **Import settings** replaces your settings with those of a file.
- **Export settings** saves them to a file.
- **Reset settings** puts every setting back to its default value.

![Subscriptions and Settings sections of the Backup screen](/screenshots/pipepipe-backup-end-5.6.2-api36.png)

## Move to another app

Another app cannot read a PipePipe database. Take your subscriptions with you
instead:

1. Open **Settings > Backup > Export subscriptions** and save the JSON file.
2. Check in the other app that it can import subscriptions from such a file.
3. Keep the full PipePipe export as your recovery copy until everything is in
   place.

Leaving an app that copies PipePipe? The steps are in
[You installed a copy](./official-app#you-installed-a-copy).

**Clear subscriptions**, just below, removes every channel you follow. There is
no undo, so export first.

Something went wrong during an import? See [Setup, updates, and
backups](/issues/setup#import-problems).

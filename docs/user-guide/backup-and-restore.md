# Backup and restore

PipePipe keeps its database on the device. A backup can contain subscriptions,
history, playlists, playback positions, and settings. Keep an export before a
device reset, migration, or a risky test build.

## Create a backup

1. Open **Settings → Backup**.
2. Select **Export database**.
3. Choose a location you can find again and complete the Android file-picker flow.
4. Copy the resulting file to storage outside the device if the backup matters.

<div class="screenshot-callout" role="img" aria-label="PipePipe Backup screen with Import database and Export database highlighted">
  <img src="/screenshots/pipepipe-backup-5.5.0-api36.png" alt="PipePipe Backup settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="300" width="1056" height="230" rx="28" />
    <circle class="callout-number" cx="760" cy="300" r="42" /><text x="760" y="300">1</text>
    <rect class="callout-box" x="12" y="545" width="1056" height="185" rx="28" />
    <circle class="callout-number" cx="760" cy="545" r="42" /><text x="760" y="545">2</text>
  </svg>
</div>

*Reference capture: Android 16/API 36. **1** imports and can replace local data; **2** creates the recovery export first.*

::: warning A backup can contain personal viewing data
Treat the export like any other private archive. Do not attach it to a public
issue or send it to someone you do not trust.
:::

## Restore a backup

1. Save a current export first: importing can replace existing history,
   subscriptions, playlists, and optionally settings.
2. Open **Settings → Backup → Import database**.
3. Select the backup file and read the import choices before confirming.
4. Restart PipePipe if Android or the app asks you to do so.

## Moving to another app

PipePipe does not export its whole database in another app's format. To take
your subscriptions elsewhere, use **Settings → Backup → Export subscriptions**,
which writes them to a JSON file, then check whether the receiving app can
import that file. Keep the normal PipePipe export as your recovery copy.

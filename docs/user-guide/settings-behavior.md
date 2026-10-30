# Behavior Settings

This page covers what happens when you open content, switch between apps, or
reach the end of a video. Most of these controls are in **Settings > Player**;
the others are in **Settings > Advanced** or **Settings > Gestures**, and each
section gives the exact path.

::: info Where to find these settings
The grouping can change; use Settings search if a label is not where this guide
shows it.
:::

### Preferred 'open' action

**Path:** Settings > Player > Preferred 'open' action

Defines the action used **when PipePipe receives a video link from another Android app** (a browser, a messenger, a share sheet, etc.). It does not change the usual behaviour of tapping a video inside PipePipe: internal taps still open the normal detail/main-player flow.

- **Options:** Show info, Video player, Background player, Popup player, Download, Add to playlist, Always ask.
- **Default:** Always ask

If this option appears to be ignored, test with a shared YouTube link from another app and say which sending app you used. Do not report an ordinary in-app tap as a failure of this setting; it is outside this setting's scope.

![PipePipe Player settings on Android 16](/screenshots/pipepipe-player-5.5.0-api36.png)

*Reference capture: Android 16/API 36. Your settings and Android appearance may differ.*

::: tip My Preference
I set this to **Video player** to immediately start watching content without extra steps.
:::

### Minimize on app switch

**Path:** Settings > Player > Minimize on app switch

Determines what happens to the video when you switch to another app from the main player.

- **Options:** None, Minimize to background player, Minimize to popup player.
- **Default:** Minimize to background player

This only governs leaving the main player for another app. It is separate from the external-link opening action above. If returning to PipePipe restarts or buffers a stream, describe that as a return-to-app/player-lifecycle issue and include the playback mode.

::: tip My Preference
**Minimize to background player** is perfect for listening to content while doing other things on your phone.
:::

### Start main player in fullscreen

**Path:** Settings > Advanced > Start main player in fullscreen

Opens videos directly in fullscreen instead of the mini player, when Android
auto-rotate is locked. You can still reach the mini player by leaving
fullscreen.

- **Default:** Disabled

### Swipe down to minimize

**Path:** Settings > Gestures > Swipe down to minimize

Choose whether swiping down collapses the player into the mini player: turn the
gesture off, use it only outside fullscreen, or use it both inside and outside
fullscreen. See [Playback Gestures](./playback-gestures#swipe-down-to-minimize).

### Autoplay

**Path:** Settings > Player > Autoplay

Controls whether a video starts playing by itself when you open it.

- **Options:** Always, Only on Wi-Fi, Never.
- **Default:** Only on Wi-Fi

**Only on Wi-Fi** means on a network that is not metered: on mobile data, the
video waits until you tap play.

::: tip My Preference
**Always** is great for listening to music playlists without interruption.
:::

### Auto-enqueue next stream

**Path:** Settings > Player > Auto-enqueue next stream

When the end of your queue is reached (and the queue is not on repeat),
PipePipe adds a related video so playback continues.

- **Default:** Disabled

### Don't auto queue long videos

**Path:** Settings > Player > Don't auto queue long videos

Only lets **Auto-enqueue next stream** add videos shorter than 6 minutes.

- **Default:** Enabled

### Music Player Mode

**Path:** Settings > Player > Music Player Mode

Plays content in the background player automatically when you tap an item in a
local playlist.

- **Default:** Disabled

### Random Order

**Path:** Settings > Player > Random Order

Shuffles your local playlists when you play them in the background. It is
available when **Music Player Mode** is enabled.

- **Default:** Disabled

### Exit app confirmation

**Path:** Settings > Advanced > Exit app confirmation

Requires you to press Back twice to leave the app, so a single accidental press
does not close it.

- **Default:** Enabled

### Load full playlist

**Path:** Settings > Advanced > Load full playlist

Loads every item of a playlist at once when you open it, instead of loading them
as you scroll.

- **Default:** Disabled

### Pull to refresh and right swipe in local playlists

Both moved to **Settings > Gestures**: see
[Pull to refresh](./playback-gestures#pull-to-refresh) and
[Right swipe action in local playlists](./playback-gestures#right-swipe-action-in-local-playlists).

::: tip My Preference
**Delete** as the right swipe action is a fast and efficient way to manage and clean up my playlists.
:::

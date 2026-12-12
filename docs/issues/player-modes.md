# Background, popup, fullscreen, and queue

## Add a video to the queue

Long-press the video in a list, then choose **Enqueue**. The entry appears when
something is already playing.

![Menu opened by a long press on a video](/screenshots/pipepipe-item-menu-5.5.0-api36.png)

Long-pressing the **Background** and **Popup** buttons no longer adds to the
queue: this shortcut was removed on purpose.

While you listen in the background, tap the notification, or the queue button of
the small player, to open the queue. The speed, the repeat and the random order
are there too.

## Background playback stops

- **After a while, with the screen off.** Android closes apps to save battery.
  In the Android settings, open **Apps > PipePipe > Battery** and choose
  **Unrestricted**. The name changes with the brand of the phone.
- **When you leave the app.** Check **Settings > Player > Minimize on app
  switch**: it must be set to the background or popup player.
- **A notification says "Waiting for YouTube".** YouTube imposes a delay; the
  playback resumes by itself. See
  [Before a video starts, a countdown appears](./youtube-playback#a-countdown-appears-before-the-video).

## Fullscreen

### A grey bar stays on the side

This happens on some phones and tablets when Android's automatic rotation is off.
Turn the phone, tap the rotation icon that Android shows, then tap the fullscreen
button of PipePipe. Turning automatic rotation on also avoids it.

### The controls become slow or stop responding

Leave fullscreen, then enter it again. If it often happens, open **Settings >
Advanced > ExoPlayer settings** and try **Disable media tunneling**.

### PipePipe crashes when entering fullscreen

Open **Settings > Advanced > ExoPlayer settings**. Turn on **Always use
ExoPlayer's video output surface setting workaround**, then try again. If it still
crashes, also turn on **Disable media tunneling**. This problem depends on the
device.

### The video does not rotate

- **Rotate fullscreen to video orientation** turns the screen to match the video.
- **Automatically switch fullscreen on rotation** only works when Android's
  automatic rotation is on.

Both are in **Settings > Player**.

On a TV, see [PipePipe on a TV](./tv).

## Gestures that do something unexpected

- **A double-tap resets the zoom instead of seeking.** While the picture is
  zoomed, a double-tap goes back to the normal size. Zoom out first, or turn off
  **Settings > Gestures > Pinch to zoom**.
- **The video skips parts by itself.** Tap the speed (**1x**) in the player and
  check that **Fast-forward during silence** is off. Then check
  [SponsorBlock](/user-guide/settings-reference#local-data-and-filtering), which
  skips the parts reported by other users.
- **Going back a few seconds returns to the very beginning.** Turn off **Settings
  > Advanced > Use fast inexact seek**, then try another format or resolution.
  Some devices keep this problem near the start of a video.
- **Swiping does nothing or does too much.** See
  [Playback Gestures](/user-guide/playback-gestures).

## Popup window

While the popup is open, some windows of other apps may not react to your touch,
for example a confirmation message or a list of choices. Moving the popup
does not help: close it, answer the message, then open it again.

On most phones, Android asks for the permission to display over other apps the
first time. Without it, the popup cannot open.

## A link opens in the wrong player

**Settings > Player > Preferred 'open' action** applies to links that come from
**another app**, such as a browser or a messaging app. It changes nothing when you
tap a video inside PipePipe.

If the link opens the YouTube app or the browser instead of PipePipe, open the
Android settings, then **Apps > PipePipe > Open by default**, and allow the
YouTube links. You can also use **Share** and choose PipePipe.

## Report a player problem

Give the address of the video, then the exact steps, one by one: which player you
used, what you pressed, whether the phone was vertical or horizontal, and what
happened. A short recording of the screen helps, if it shows no private
notification.

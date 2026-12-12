# PipePipe on a TV

PipePipe runs on Android TV, on Google TV and on most Android boxes and sticks.
There is no separate version: you install the same app as on a phone.

## Which file to install

Many TV boxes and sticks need the **armeabi-v7a** file, even recent ones, because
their system is 32-bit. If Android refuses `arm64-v8a`, take `armeabi-v7a`. See
[Installation](/user-guide/installation#which-file-to-download).

The TV needs **Android 7.0 or newer**.

## Use the remote

- **Show the controls:** press any direction. The pause button is selected.
- **Move in the video:** press **down** to reach the timeline, then **left** or
  **right**.
- **Enter fullscreen:** press **down** again to select the fullscreen button, at
  the bottom right, then **OK**.
- **Change the quality or the speed:** press **up**, twice if needed, until
  the resolution is framed. Press **right** to reach the speed (**1x**), and
  **OK** to open the choice.
- **Leave fullscreen:** press **Back** once to hide the controls, and again to
  leave.

<div class="screenshot-callout wide" role="img" aria-label="Player on a TV with the fullscreen button selected">
  <img src="/screenshots/pipepipe-tv-fullscreen-button-5.6.2-api36.png" alt="PipePipe player on a TV">
  <svg viewBox="0 0 1200 700" aria-hidden="true">
    <rect class="callout-box" x="1078" y="450" width="100" height="100" rx="16" />
    <circle class="callout-number" cx="1128" cy="420" r="30" /><text x="1128" y="420">1</text>
  </svg>
</div>

***1** is the fullscreen button; the white frame shows what is selected.*

You can also [send a video from your phone](/user-guide/casting), which avoids
typing a search with the remote.

## Black screen in fullscreen

You hear the sound but the picture is black after entering fullscreen.

1. Update PipePipe: an older version had this problem on many TVs.
2. Open **Settings > Advanced** and turn off **Start main player in fullscreen**.
3. If the screen is still black, open **Settings > Advanced > ExoPlayer
   settings** and turn on **Disable media tunneling**.
4. Close the video completely, then open it again.

Some slow devices stay black for a few seconds before the picture appears.

## The video stutters

TV boxes often have a small processor. Try these one at a time, and open the video
again after each change:

1. Lower the quality during playback, for example from 1080p to 720p.
2. Open **Settings > Player > Enable advanced formats** and turn off **AV01**,
   then **HEVC**.
3. Open **Settings > Advanced > ExoPlayer settings** and turn on **Disable media
   tunneling**.

If 720p works well, set it as the
[default resolution](/user-guide/settings-player#default-resolution).

## The small player at the bottom cannot be selected

When you leave a video, it continues in a bar at the bottom of the screen. With a
remote, Android does not always let you move onto that bar. Open the video again
from the **History** instead: it resumes where it was.

## A white rectangle stays on the screen

This display defect is fixed. Update PipePipe.

## Report a TV problem

The model of the device matters a lot here. A short video of the screen, filmed
with a phone, often says more than a long description.

```text
PipePipe version:
TV or box model / Android version:
Resolution and format of the video:
Start main player in fullscreen, Disable media tunneling (on or off):
Buttons pressed, one by one:
```

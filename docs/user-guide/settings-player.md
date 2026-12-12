# Player Settings

Open **Settings > Player** to choose the quality, the formats and the way the
player behaves. A few playback options live on other screens; they are listed
at the end of this page, with their exact path.

![PipePipe Player settings on Android 16](/screenshots/pipepipe-player-5.5.0-api36.png)

*Reference capture: Android 16/API 36. Settings and their order can change; use
Settings search if yours differ.*

## Default resolution

Sets the preferred video quality for videos played in the main player.

- **Options:** Best resolution, 2160p, 1440p, 1080p, 720p, 480p, 360p, 240p, 144p.
- **Default:** 720p

::: tip
Choosing a lower resolution like 720p can help save mobile data and reduce buffering on slow connections.
:::

## Default popup resolution

Sets the preferred video quality for videos played in the popup player.

- **Options:** Same as default resolution.
- **Default:** 480p

::: info
A lower resolution is often sufficient for the small popup window and consumes fewer resources.
:::

## Which resolution you get

PipePipe starts from the setting of the player you use, then looks at what the
video really offers.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/resolution-choice.svg-->
</div>

If you often get less than you asked for, check these points:

- The video may not exist in that quality.
- **Limit resolution when using mobile data** may be active. It applies to every
  connection that Android treats as metered, which includes some Wi-Fi networks
  and phone hotspots.
- 1440p and 2160p on YouTube need **VP9** or **AV01** in
  [Enable advanced formats](#enable-advanced-formats).
- When you are logged in to YouTube, only AVC formats are available, which
  usually stop at 1080p.

### Change the quality while a video plays

1. Tap the video to show the controls.
2. Tap the resolution shown at the top, for example **480p**.
3. Choose another one.

![List of resolutions opened during playback](/screenshots/pipepipe-quality-menu-5.6.2-api36.png)

The player keeps this choice for the next videos, until you close it. Your
default resolution does not change.

## Preferred audio quality

When a video offers several audio tracks of different quality, this decides
which one PipePipe picks.

- **Options:** High (highest bitrate), Medium (~128 kbps), Low (lowest bitrate, saves data).
- **Default:** High (highest bitrate)

When [Limit resolution when using mobile data](#limit-resolution-when-using-mobile-data)
is active, PipePipe always takes the lightest audio track, whatever you chose
here.

## Quality during a live stream

Some live streams offer several video qualities. While one is playing, tap the
quality control and choose a resolution, or choose **Auto** to let PipePipe
adapt. The control appears only when the stream provides multiple choices. It
does not change the default resolution for ordinary videos.

## Enable advanced formats

**Path:** PipePipe side menu > Settings > Player > Enable advanced formats

You do not need to enable every box. If videos already play correctly, keep the
defaults: VP9 and HEVC checked, AV1 and EC-3 unchecked.

- **VP9**: an open video codec with broad Android support.
- **AV1**: a newer, efficient video codec. It can be demanding when Android has
  to decode it in software.
- **HEVC**: a video codec whose Android support varies by device.
- **EC-3**: Dolby Digital Plus audio, useful only when your device supports it.

Each checked box allows PipePipe to use that format. It does not guarantee that
your device will always decode it successfully. At the same resolution,
PipePipe currently chooses AV1 before VP9, HEVC, and AVC. If you check AV1,
PipePipe may therefore select it without asking again.

Either VP9/WebM or AV1 must be enabled for YouTube 2K/4K streams to appear. AV1
alone is not required.

::: tip
If video stutters while audio continues normally, try VP9 first and lower the
resolution. Different codecs use different Android decoders, so changing codec
can help on one device and make playback worse on another. See
[#2085](https://github.com/InfinityLoop1308/PipePipe/issues/2085) and
[#2045](https://github.com/InfinityLoop1308/PipePipe/issues/2045).
:::

::: warning
If an error report contains `video/av01` or
`c2.android.av1-dav1d.decoder`, clear **AV01**, fully reopen the video, and try
VP9 at the same or a lower resolution. If VP9 also fails, clear VP9 and HEVC to
leave AVC available, then try 720p. Follow the complete
[MediaCodec troubleshooting guide](/issues/android#your-video-stops-after-a-while-with-an-av1-error).
:::

## Pin video to top

Keeps the video at the top of the screen while you scroll the comments, the
description or the related items below it.

- **Default:** Enabled

## Sleep timer

Sets how long the sleep timer runs when you start it from the video page or the
player. Playback stops when the time is up.

- **Options:** 5, 10, 15, 20, 30 minutes, 1 hour.
- **Default:** 15 minutes

## Captions

Opens the caption style screen: text size and background. The change applies
after you restart the app. Ordinary caption tracks are supplied by the service
and the video; this screen only changes how they look.

Automatic translation is a separate YouTube feature and requires a YouTube
login. Its two controls are in **Settings > Advanced**: **Show auto-translated
subtitles** and **Auto-translate subtitles to** (English by default). A
greyed-out translation control therefore means that no YouTube login is active,
not that captions are missing.

![Player settings with Captions and Rewind/fast-forward instead of previous/next on Android 16](/screenshots/pipepipe-player-end-5.5.0-api36.png)

When you report a subtitle problem, say which case you have: no normal track is
offered; a normal track does not render; an automatic translation cannot be
selected; or a selected translation is wrong. Include the video URL, source and
target languages, selected track, login state, and app version. Never include
cookies or account credentials.

## Rotation and fullscreen

- **Rotate fullscreen to video orientation** turns the screen to portrait or
  landscape to match the video while you are in fullscreen. **Default:** Enabled
- **Automatically switch fullscreen on rotation** enters fullscreen when you
  turn the phone to landscape and leaves it when you turn back to portrait.
  It only works when Android auto-rotate is on. **Default:** Enabled

## Rewind/fast-forward instead of previous/next

Replaces the previous and next buttons of the playback notification with rewind
and fast-forward (Android 13 and newer), and makes the previous and next keys of
Bluetooth devices and headsets seek instead of skipping to another video.

- **Default:** Disabled

The size of each jump is the **Fast-forward/-rewind seek duration** from
[Playback Gestures](./playback-gestures#fast-forward-rewind-seek-duration).

## Playback options on other screens

These options also change how playback behaves, but they are not on the Player
screen.

### Limit resolution when using mobile data

**Path:** Settings > Advanced > Limit resolution when using mobile data

Caps the video resolution when your connection is metered, and picks the
lightest audio track. Android decides which connections are metered: mobile data,
phone hotspots, and the Wi-Fi networks you marked as metered.

- **Options:** No limit, 2160p, 1440p, 1080p, 720p, 480p, 360p, 240p, 144p.
- **Default:** No limit

### Buffer after starting or seeking

**Path:** Settings > Advanced > ExoPlayer settings > Buffer after starting or
seeking

Decides how much of the video PipePipe loads ahead at the start, and after you
jump to another moment. Once 30 seconds have played in a row, it loads normally
again.

- **Options:** Whole buffer, 10 seconds, 20 seconds, 30 seconds.
- **Default:** Whole buffer

<div class="screenshot-callout" role="img" aria-label="ExoPlayer settings with Buffer after starting or seeking highlighted">
  <img src="/screenshots/pipepipe-exoplayer-5.6.2-api36.png" alt="ExoPlayer settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="612" width="1056" height="330" rx="28" />
    <circle class="callout-number" cx="900" cy="612" r="42" /><text x="900" y="612">1</text>
  </svg>
</div>

Choose a short duration if you often leave videos early or jump around, and want
to use less data. Keep **Whole buffer** if your connection is unstable. Close the
player and open the video again to apply the change.

### Require audio focus

**Path:** Settings > Advanced > Require audio focus

Makes sure that PipePipe is the only app playing audio: other apps, such as a
music player, pause when a PipePipe video starts.

- **Default:** Enabled

### Resume playing

**Path:** Settings > Advanced > Resume playing

Continues playback after an interruption, such as a phone call.

- **Default:** Disabled

::: warning
On some builds, entering fullscreen can resume a video that was paused. If that happens, keep the selected playback mode and the exact sequence (pause, enter fullscreen, rotate, return, etc.) for a report; it is not the same setting as resume after an interruption.
:::

### Resume playback and Always start play from beginning

**Resume playback** (**Settings > History and cache**, enabled by default)
reopens a video you already started at the position where you stopped.
**Always start play from beginning** (**Settings > Advanced**, disabled by
default) ignores that saved position, so every video starts from 00:00.

### Use fast inexact seek

**Path:** Settings > Advanced > Use fast inexact seek

Seeks faster but less precisely. With it enabled, jumps of 5, 15 or 25 seconds
do not land exactly.

- **Default:** Disabled

### Video loading timeout

**Path:** Settings > Advanced > Video loading timeout

How long PipePipe waits for the video information to load. When the time runs
out, loading stops and you see an explicit error instead of an endless spinner.

- **Options:** 5, 10, 15, 20, 25, 30 seconds.
- **Default:** 10 seconds

### Force end on overtime

**Path:** Settings > Advanced > Force end on overtime

Ends playback when the position goes past the video duration, as a workaround
for streams that never stop on their own.

- **Default:** Disabled

### Gestures, chat and danmaku

Swipe gestures, pinch to zoom, the lock button, the seek duration and the
long-press speed are on **Settings > Gestures**: see
[Playback Gestures](./playback-gestures). Live chat and scrolling comments
(danmaku) are on **Settings > Appearance**: see
[Live chat and danmaku](./core-features#live-chat-and-danmaku).

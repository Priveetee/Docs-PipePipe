# Picture, sound, and Android Auto

## The picture stutters, freezes or stays black

The sound often continues normally. Your device has trouble decoding this video,
or drawing it. Try these one at a time, and open the video again after each
change:

1. Update PipePipe. An earlier version played a choppy picture without sound, and
   this is fixed.
2. Lower the [quality during playback](/user-guide/settings-player#change-the-quality-while-a-video-plays),
   for example to 720p.
3. Open **Settings > Player > Enable advanced formats** and turn off **AV01**. If
   it is not enough, turn off **HEVC**, then **VP9**.
4. Open **Settings > Advanced > ExoPlayer settings** and turn on **Disable media
   tunneling**.
5. Restart the phone. Android can block its own video decoder until then.

If one of them changes nothing, put it back as it was before you try the next.

### Only at high speed

Above 2x, with a resolution higher than 720p, some devices cannot keep up. Lower
the resolution, or turn off **AV01** and **VP9** as explained above.

### There is no sound

Check the volume of Android for media, then the mute button in the player.
If only one video is silent, open the menu of the player and look at the audio
track: another language may have been chosen.

On BiliBili, turn off **HEVC** if the video does not start; see [Accounts and
services](./accounts-and-services#bilibili-and-niconico).

On a TV or a TV box, see [PipePipe on a TV](./tv).

## You have an error report

Open the report and look for `MediaCodec`. If the word is there, the problem
comes from the video decoder of your device, not from your connection or from
YouTube. Find in your report one of the texts below, and try only the solution of
that row. On a phone, swipe the table to see the last column.

| Evidence in the report | What it means | First test |
| --- | --- | --- |
| `video/av01` or a codec beginning with `av01` | The selected stream uses AV1. | Disable **AV01** under **Settings > Player > Enable advanced formats**, reopen the video, and try VP9 or AVC. |
| `video/x-vnd.on2.vp9` | The selected stream uses VP9. | Try AVC or a lower resolution. |
| `video/avc` | The selected stream uses H.264/AVC. | Try a lower resolution, then the relevant MediaCodec workaround below if its marker appears in the stack trace. |
| `format_supported=NO_EXCEEDS_CAPABILITIES` | The stream exceeds the capabilities Android reported for that decoder. | Select a lower resolution or a different codec. |
| `format_supported=YES` followed by `MediaCodecVideoDecoderException` | Android advertised support, but the decoder still failed at runtime. | Change codec first; `YES` does not prove stable decoding. |
| `The surface has been released` or `setOutputSurface` | Android lost or changed the video output surface while configuring the decoder. | Enable the output-surface workaround below. |
| `AsynchronousMediaCodecAdapter` or `AsynchronousMediaCodecBufferEnqueuer` | The failure passed through MediaCodec's asynchronous queue. | Test the asynchronous-queueing workaround below. |
| `InvalidResponseCodeException: Response code: 403` | YouTube rejected a media request before it reached the decoder. | Follow [YouTube playback and extraction](./youtube-playback); codec switches do not fix this error. |

### Your video stops after a while with an AV1 error

If your report contains the three lines below, you are in the right place. This
is the exact failure reported in
[#2727](https://github.com/InfinityLoop1308/PipePipe/issues/2727):

```text
video/av01, av01.0.08M.08
format_supported=YES
Decoder failed: c2.android.av1-dav1d.decoder
```

In plain language, PipePipe selected the 1080p AV1 version of the video. Android
started playing it with its software decoder,
`c2.android.av1-dav1d.decoder`, then that decoder stopped during playback. The
simplest fix is to ask PipePipe to use VP9 instead.

Do not worry: turning AV1 off does not delete your videos, subscriptions, or
settings. You can still watch the same videos; PipePipe will only avoid their
AV1 version.

#### Turn AV1 off, step by step

1. On PipePipe's main screen, find the **☰** button in the top-left corner and
   tap it.

<div class="screenshot-callout" role="img" aria-label="PipePipe main screen with the menu button highlighted">
  <img src="/screenshots/pipepipe-home-5.5.0-api36.png" alt="PipePipe main screen showing the menu button in the top-left corner on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="8" y="140" width="146" height="146" rx="24" />
    <path class="callout-arrow" d="M 280 380 L 120 260 M 183 270 L 120 260 L 151 315" />
    <circle class="callout-number" cx="280" cy="380" r="42" /><text x="280" y="380">1</text>
  </svg>
</div>

2. The side menu opens. Tap **Settings** at the bottom of the list.

<div class="screenshot-callout" role="img" aria-label="PipePipe side menu with Settings highlighted">
  <img src="/screenshots/pipepipe-drawer-settings-5.5.0-api36.png" alt="PipePipe side menu showing Settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="30" y="1365" width="710" height="145" rx="28" />
    <path class="callout-arrow" d="M 840 1440 L 750 1437 M 790 1405 L 750 1437 L 792 1470" />
    <circle class="callout-number" cx="840" cy="1440" r="42" /><text x="840" y="1440">2</text>
  </svg>
</div>

3. On the Settings screen, tap **Player**.

<div class="screenshot-callout" role="img" aria-label="PipePipe Settings screen with Player highlighted">
  <img src="/screenshots/pipepipe-settings-5.6.2-api36.png" alt="PipePipe Settings screen showing Player on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="295" width="1056" height="140" rx="28" />
    <path class="callout-arrow" d="M 900 540 L 980 440 M 930 470 L 980 440 L 968 500" />
    <circle class="callout-number" cx="900" cy="540" r="42" /><text x="900" y="540">3</text>
  </svg>
</div>

4. Tap the complete **Enable advanced formats** row. It is a button, even
   though it does not look like a switch.

<div class="screenshot-callout" role="img" aria-label="PipePipe Player settings with Enable advanced formats highlighted">
  <img src="/screenshots/pipepipe-player-5.5.0-api36.png" alt="PipePipe Player settings showing Enable advanced formats on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="895" width="1056" height="470" rx="28" />
    <path class="callout-arrow" d="M 890 1440 L 990 1370 M 932 1385 L 990 1370 L 968 1428" />
    <circle class="callout-number" cx="890" cy="1440" r="42" /><text x="890" y="1440">4</text>
  </svg>
</div>

5. Find **AV01**. A red checked box means AV1 is enabled. Tap **AV01** once so
   that its box becomes empty. Leave **VP9** checked for the first retest.

<div class="screenshot-callout" role="img" aria-label="Advanced formats dialog with AV01 enabled and highlighted">
  <img src="/screenshots/pipepipe-advanced-formats-av01-on-5.5.0-api36.png" alt="PipePipe advanced formats dialog with a red check beside AV01 on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="60" y="1085" width="960" height="142" rx="24" />
    <path class="callout-arrow" d="M 935 1310 L 900 1235 M 889 1283 L 900 1235 L 930 1275" />
    <circle class="callout-number" cx="935" cy="1310" r="42" /><text x="935" y="1310">5</text>
  </svg>
</div>

6. Check that the box beside **AV01** is now empty, then tap **OK**. Do not tap
   **Cancel**, because that discards the change.

<div class="screenshot-callout" role="img" aria-label="Advanced formats dialog with AV01 disabled and OK highlighted">
  <img src="/screenshots/pipepipe-advanced-formats-av01-off-5.5.0-api36.png" alt="PipePipe advanced formats dialog with an empty box beside AV01 and the OK button on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="60" y="1085" width="960" height="142" rx="24" />
    <path class="callout-arrow" d="M 940 1000 L 900 1075 M 940 1040 L 900 1075 L 910 1030" />
    <circle class="callout-number" cx="940" cy="1000" r="42" /><text x="940" y="1000">6</text>
    <rect class="callout-box" x="790" y="1490" width="195" height="162" rx="24" />
    <path class="callout-arrow" d="M 730 1730 L 820 1655 M 768 1670 L 820 1655 L 800 1705" />
    <circle class="callout-number" cx="730" cy="1730" r="42" /><text x="730" y="1730">7</text>
  </svg>
</div>

7. Leave the affected video with the Back button until its player is closed,
   then open that video again. There is no need to clear the cache, delete data,
   or reinstall PipePipe.

Try 1080p or 720p again. If the decoder still fails, return to the same list,
clear VP9 and HEVC too, keep AV01 clear, tap **OK**, and try AVC at 720p. If the
failure remains, attach the new report. Its codec name and format show whether
the failing decoder actually changed.

#### Why this works

AV1 is not enabled by default. If you enable it, PipePipe currently prefers AV1
over VP9, HEVC, and AVC at the same resolution. PipePipe also enables
ExoPlayer's decoder fallback, but that fallback only tries another decoder for the
same format when decoder initialization fails. It does not replace an active
AV1 stream with VP9 or AVC after a runtime decoder crash.

### Two settings for rare cases

In **Settings > Advanced > ExoPlayer settings**, two options work around defects
of certain devices. Turn on one at a time, and only when your report contains the
matching text in the table above.

- **Disable MediaCodec asynchronous queueing** can make playback less smooth.
- **Always use ExoPlayer's video output surface setting workaround** is for
  errors when the picture changes place: fullscreen, rotation, popup.

Close the player and open the video again after each change. Turn the option off
if it did not help.

## Android Auto

Android Auto hides the apps that do not come from Google Play.

1. On your phone, open the Android Auto settings.
2. Tap **Version** several times until the developer mode is offered, and accept.
3. In the **⋮** menu, open **Developer settings** and turn on **Unknown
   sources**.
4. Reconnect the phone to the car.
5. If PipePipe is still missing, check that **Settings > Advanced > Disable
   Android Auto** is off in PipePipe.

## Report a picture problem

Give the model of the device, the Android version, the resolution, and attach the
error report. Say if the same video plays at 480p: it helps a lot.

# Downloads

## Download a video or its sound

1. Open the video and tap **Download**.
2. Choose **Video**, **Audio** or the subtitles, then the quality.
3. Check the file name and confirm.

The progress is in the side menu (**☰**), under **Downloads**.

![PipePipe Download settings](/screenshots/pipepipe-download-5.5.0-api36.png)

*The two folders at the top of **Settings > Download** decide where the finished
files go.*

## Downloads run one after the other

This is on purpose. Several downloads at the same time made YouTube block the
network of many users. The next one starts by itself when the current one ends.

## The download is slow

The speed depends mostly on what YouTube gives to your connection. Try again later,
or on another network. If other apps download the **same video**, at the **same
quality**, on the **same network**, much faster, report it with those three details.

## "Post-processing failed", or it stops at the very end

YouTube and BiliBili send the picture and the sound separately. PipePipe joins them
at the end of the download, and that step needs free space.

1. Free some **internal storage**, at least twice the size of the video, even when
   the files go to an SD card: PipePipe prepares them in the internal storage first.
2. Delete the failed download from the list and start it again.
3. Try another quality, for example 720p instead of 1080p.
4. On BiliBili, some videos keep failing at this step. Watch them in the app, or try
   another quality.

## The download does not start, or the app closes

1. Open **Settings > Download** and choose the video and audio folders again. Android
   can withdraw the access after an update or a change of SD card.
2. Update PipePipe, restart the phone, and try with another video.
3. If it only fails for one video, report it with the error report.

For an SD card, turn on **Use system folder picker (SAF)** on the same screen.

## The video is in the wrong language

Some YouTube videos have several soundtracks, made by an automatic translation.

1. Choose your language in **Settings > Content > Preferred audio language**.
   **Original** keeps the language of the author.
2. If the file is still in another language, tap **Download > Audio**: the list
   names each track, so you can choose the right one.

## There is no audio-only choice

When you are logged in to YouTube, the audio-only downloads are not available. Log
out in **Settings > Account > YouTube**, then open the video again.

## The download stops when you leave home

**Interrupt on metered networks**, in **Settings > Download**, pauses the downloads
when you leave the Wi-Fi. Turn it off to continue with mobile data.

## A live stream that has ended

It can be downloaded once YouTube has published the recording, which can take some
time. Update PipePipe if the download is refused.

## Report a download problem

```text
Service and address of the video:
Video or audio, quality and format:
Destination: internal storage or SD card:
Free space:
When it fails (at the start, in the middle, at the very end):
Does the same video play in the app?
```

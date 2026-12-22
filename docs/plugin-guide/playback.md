# Links, playback and resume

Imagine a listener opens a recording from search, saves it to a local playlist
and opens it again next week. The site may have issued three different media
URLs by then. PipePipe needs one stable link for the recording.

## Which URL should I return?

The **incoming URL** is the link PipePipe receives, for example when a listener
chooses PipePipe in the browser's Share menu. It may be a mobile link, a short
link or a link to a particular moment. The plugin decides what it points to.

Take `https://m.example.org/v/42?share=xyz&t=90`. Here `42` identifies the
concert, `share=xyz` tells the site where the visitor came from and `t=90`
asks to start at the second song. These values have different jobs:

- **Keep the original link for this visit.** Read the start time from it and
  report `90` seconds through `getTimeStamp()` if you support timed links.
- **Return one canonical page URL** such as `https://example.org/watch/42` for
  the recording. Use it in lists and details. A link to the second song and a
  link to the first should refer to the same concert in history.
- **Resolve the media address when opening the recording.** A URL like
  `https://cdn.example.org/file.mp4?expires=…` belongs to the playable source.
  It might have expired by the next visit.

On another site the recording ID might be a query parameter, as in
`/watch?v=42`. Keep the parts that identify the recording before discarding
tracking parameters.

The [stream table](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamEntity.kt)
uses **service ID and URL** as its unique key. Two URLs can produce two records
even when the extractor returns the same ID. Keep recognising links that previous
versions saved. On a service with independent instances, keep the instance in the
identity when two servers can both have a recording numbered `42`.

PipePipe checks stream links before channels and playlists. On a live site where
`/alice` is both the broadcaster's page and the current live room, decide where a
shared link should lead. Give the other destination a distinct, recognisable link.
A replay needs its own permanent link: opening last week's concert should never
start tonight's show.

## Why does resume start at zero? {#resume}

PipePipe saves progress. Before resuming it asks whether the recording has already
finished. The [player](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/player/PlayerHistoryController.kt)
uses the duration on the item it is about to play. The [completion check](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamStateEntity.java)
requires **both** at least three quarters played and at most one minute left.

| Saved position | Reported duration | Decision |
| --- | --- | --- |
| 30 minutes | 2 hours | Resume at 30 minutes. |
| 119 minutes 30 seconds | 2 hours | Treat as finished. |
| 30 minutes | 0 | Both conditions pass. Start over. |

`StreamInfoItemExtractor.getDuration()` supplies the list item. A correct badge
in search tells you nothing about `StreamExtractor.getLength()` on the detail
page. That method defaults to `0`. Supply the recording length in **seconds** in
both places, including for replays and clips. A live broadcast without a fixed
end can legitimately have length zero.

## Which qualities should I expose?

A live broadcast and a recording can both use HLS. Choose the content type from
what the user is playing. Choose the delivery method from how the site serves it.

| What the site offers | What PipePipe needs |
| --- | --- |
| A file with picture and sound | A combined video stream, with its actual format and resolution. |
| Separate picture and sound | Video-only streams plus compatible audio streams. Marking the picture as combined can leave the viewer with silence. |
| Audio in multiple languages | Distinct tracks, with language and track identity when available. Two tracks can have the same bitrate. |
| HLS or DASH | For a recording, a stream whose content is the manifest. For a live broadcast, the manifest URL. See [Files and manifests](#manifests). Check seeking on recordings and the live edge on broadcasts. |

Expose the available choices before adding a plugin setting for resolution. The
[client's quality selector](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/util/VideoStreamSelector.java)
can only choose among the alternatives it receives. If your plugin picks a single
720p file up front, changing the app preference cannot bring back 1080p. An
adaptive manifest may also offer variants internally without exposing a separate
menu entry for each one.

### Files and manifests {#manifests}

With a progressive file the player reads the media directly from a URL. A
separate file for each quality can become a separate choice. With HLS or DASH
the player first reads a manifest describing tracks or segments. Returning the
first media segment as a file would play only a few seconds.

Where the manifest goes depends on what is playing:

| What is playing | Where to put the manifest |
| --- | --- |
| A live broadcast | `getHlsUrl()` for a master HLS playlist, `getDashMpdUrl()` for a DASH manifest. |
| A recording, a replay or a clip | A stream in `getVideoStreams()`, or in `getAudioStreams()` for audio alone. |

For a recording, give the stream the manifest URL and its delivery method:

```java
new VideoStream.Builder()
        .setId("hls")
        .setContent(manifestUrl, true)
        .setDeliveryMethod(DeliveryMethod.HLS)   // or DeliveryMethod.DASH
        .setIsVideoOnly(false)
        .setResolution("")                       // empty when the manifest holds several
        .build();
```

The [player](https://github.com/InfinityLoop1308/PipePipeClient/blob/994c63ddd3596e713557ba0db6caec796c705f24/app/src/main/java/org/schabi/newpipe/player/resolver/MediaSourceBuilder.kt#L121-L133) reads
`getHlsUrl()` and `getDashMpdUrl()` only when the stream type is live. A recording
that supplies nothing else opens its page normally, then stops at once on a black
screen.

### Subtitles

PipePipe reads `getSubtitlesDefault()` for the available subtitle tracks. Supply
each track's language, actual format (for example WebVTT) and source. Mark
machine-generated captions as such. If the site offers English captions and
English auto-captions, keeping them separate lets listeners choose. Text already
burned into the picture cannot be turned off as a subtitle track.

### Chapters

For one long recording, `getStreamSegments()` supplies chapter titles and start
times in **seconds from the beginning**. A set list of *Opening* at `00:00`,
*Overture* at `01:30` and *Encore* at `1:02:00` becomes `0`, `90` and `3720`.
Selecting a chapter seeks within the same recording. Use a playlist instead
when the songs are separate playable items.

## Why does it only work the first time?

The client can reuse extracted information. The service default for
`getInfoCacheExpirationMillis()` is one hour. If media links last ten minutes,
choose a shorter lifetime with room for playback to start. This controls when PipePipe requests fresh details.
`Stream.setCacheable()` controls whether the player can cache the media bytes.

Artwork, manifests and media are separate requests. A site might require a
`Referer` for its images but none for playback. Use `getImageRequestHeaders(url)`
for artwork, `getManifestRequestHeaders()` for manifests and the stream's
request headers for media.

## Downloads {#downloads}

The [download dialogue](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/download/DownloadDialog.java)
builds its choices from the streams and subtitles it can use. A playing manifest
alone does not establish that a downloadable file or audio track is available.

For example, the audio download list excludes HLS audio supplied as inline
playlist text. An HLS audio stream with a URL can appear there. This is why
background playback alone does not guarantee an audio download option.

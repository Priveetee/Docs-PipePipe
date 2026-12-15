# Links, playback and resume

Imagine a listener opens a recording from search, saves it to a local playlist
and opens it again next week. The site may have issued three different media
URLs by then. PipePipe needs one stable link for the recording.

## Which URL should I return?

| Example | Purpose |
| --- | --- |
| `https://m.example.org/v/42?share=xyz&t=90` | Incoming link. Recognise the mobile form and keep the requested start time separately. |
| `https://example.org/watch/42` | Canonical page. Return this from search, channels, playlists and details. |
| `42` | Site identifier. Use it to look up metadata. |
| `https://cdn.example.org/file.mp4?expires=…` | Temporary media location. Obtain it when opening the recording. |

The [stream table](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamEntity.kt)
uses **service ID and URL** as its unique key. Two URLs can produce two records
even when the extractor returns the same ID. Keep recognising links that previous
versions saved. On a service with independent instances, keep the instance in the
identity when two servers can both have a recording numbered `42`.

PipePipe checks stream links before channels and playlists. On a live site where
`/alice` is both the broadcaster's page and the current live room, decide where a
shared link should lead. Give the other destination a distinct, recognisable link.
A replay needs its own permanent link: opening last week's concert should never
start tonight's show. See [link handling](/extractor/link-handling).

**Try it:** use **Share → PipePipe** in a browser, then find the same recording
in the app. Check that history shows one entry and that the author's name opens
the channel, even when the broadcaster is offline.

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

::: tip Reproduce the Twitch case
Enable **History → Resume playback** and disable **Advanced → Always start from
beginning** in Settings. Play several minutes of a long replay, leave and open it
from history. Press Play. If the marker survived but playback starts over, check
the detail duration before adding any storage. If history contains two copies,
check the URLs first. [Original report and diagnosis](https://github.com/InfinityLoop1308/PipePipeExtractor/issues/130#issuecomment-6995695792).
:::

## Which qualities should I expose?

A live broadcast and a recording can both use HLS. Choose the content type from
what the user is playing. Choose the delivery method from how the site serves it.

| What the site offers | What PipePipe needs |
| --- | --- |
| A file with picture and sound | A combined video stream, with its actual format and resolution. |
| Separate picture and sound | Video-only streams plus compatible audio streams. Marking the picture as combined can leave the viewer with silence. |
| Audio in multiple languages | Distinct tracks, with language and track identity when available. Two tracks can have the same bitrate. |
| HLS or DASH | The appropriate manifest or stream representation. Check seeking on recordings and the live edge on broadcasts. |

Expose the available choices before adding a plugin setting for resolution. The
[client's quality selector](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/util/VideoStreamSelector.java)
can only choose among the alternatives it receives. If your plugin picks a single
720p file up front, changing the app preference cannot bring back 1080p. An
adaptive manifest may also offer variants internally without exposing a separate
menu entry for each one.

See [streams and delivery](/extractor/streams-and-delivery) for the representations
and [stream metadata](/extractor/stream-metadata) for subtitles and chapters.

## Why does it only work the first time?

The client can reuse extracted information. The service default for
`getInfoCacheExpirationMillis()` is one hour. If media links last ten minutes,
choose a shorter lifetime with room for playback to start. Reopen the page after
the original link expires. A successful immediate retry does not test this case.

Distinguish the cache of extracted information from caching media bytes.
`Stream.setCacheable()` controls the latter. Also check which operation fails:
loading artwork, opening the manifest and reading media are separate requests.
See the [service hooks](/extractor/plugins#what-a-service-can-declare).

## Downloads {#downloads}

The [download dialogue](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/download/DownloadDialog.java)
builds its choices from the streams and subtitles it can use. A playing manifest
alone does not establish that a downloadable file or audio track is available.

For each format you advertise, download a short recording, go offline and play
it near the end. Check sound as well as picture. For music, test audio download
separately from background playback. For subtitles, select a second language
and verify that the saved file contains that language.

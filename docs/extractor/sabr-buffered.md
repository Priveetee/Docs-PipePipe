# Buffered ranges and seeking

Part of [SABR in the extractor](./sabr). The current PipePipeExtractor does not
own a playback buffer or a `YoutubeSabrStreamState`; those policies live in the
application layer that builds `YoutubeSabrRequest` objects.

## What the extractor provides

`YoutubeSabrRequest.Track` can carry two pieces of caller-owned state:

- a `YoutubeSabrFormatTimeline`, parsed from initialization data, or built from the
  live metadata of an ended livestream;
- `bufferedThrough`, the last contiguous sequence the caller wants to report.

When both are present and `bufferedThrough` has reached the first sequence of the
timeline, `YoutubeSabrRequestHelper` writes a `bufferedRange` from the start of that
first sequence to the end of the last one. For an ordinary video that means time zero
and segment index one; an ended livestream can start later. The timescale is `1000`. If no timeline is available, no
buffered range is emitted for that track.

This is intentionally conservative: a caller must not advertise a range past a
hole. Reporting a later sequence while an earlier segment is missing can make
the server skip the missing media and leave the reader stalled.

## Seeking

For a seek, the application should derive a sequence with
`YoutubeSabrFormatTimeline.getSequenceAt(timeMs)`, discard or retain its own
cached segments as appropriate, and build a new `YoutubeSabrRequest.playback`
with the target player time and honest contiguous ranges. SABR itself does not
provide a client cache API in the extractor.

The timeline lookup returns its first sequence for times before its start, the first entry
whose end is after the requested time, or one past the final indexed sequence if
the time is beyond the index. MP4 and WebM indexes are parsed from the format's
initialization bytes; callers should wait for a valid timeline before claiming
precise seek coverage.

Next: [The session driver](./sabr-session).

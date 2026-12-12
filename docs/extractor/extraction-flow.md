# Extraction flow

Here is one request end to end: a YouTube watch URL turned into a `StreamInfo`. The skeleton is the same for every service and every content type. Only `onFetchPage` and the getters change.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/extraction-flow.svg-->
</div>

## From URL to extractor

`StreamInfo.getInfo(String url)` is the public entry point. It resolves the service, then builds the extractor:

```java
getInfo(url)
  -> getInfo(NewPipe.getServiceByUrl(url), url)
  -> getInfo(service.getStreamExtractor(url));
```

`getStreamExtractor(url)` runs the URL through `getStreamLHFactory().fromUrl(url)`. The factory accepts the URL, extracts the id, and produces a canonical URL. No network yet: the result is just a validated `LinkHandler`, and the extractor it feeds knows its id and URL before it has fetched anything.

## The fetch

`getInfo(extractor)` calls `extractor.fetchPage()` once, which delegates to the concrete `onFetchPage(Downloader)`. This is where the I/O lives.

Take `YoutubeStreamExtractor.onFetchPage` as the concrete case. It first calls `NewPipe.checkWebViewAvailable()`, which stops the extraction straight away when the app cannot create a WebView. Then it reads the `videoId` from `getId()` and fires several InnerTube requests in parallel through the downloader's async API (`CancellableCall`):

- a **web** player response,
- the **next** endpoint for the metadata, which is required,
- the player response of the selected endpoint: **VisionOS** by default when signed out, **MWEB** when the account has cookies, or **TV (Samsung)**,
- an **Android Reel** response, only with VisionOS, used as a fallback for some failures,
- the dislike count, only when the option is on; nothing waits for it.

On a live stream with **TV (Samsung)**, one more MWEB request follows to get the HLS manifest.

The endpoint comes from `NewPipe.getYoutubePlayerClient()`. Which values exist, and why VisionOS is on its way out, is covered in
[Inside the YouTube service](./youtube-service#the-visionos-wind-down) and, for users, in the
[playback guide](/issues/youtube-playback#playback-stops-around-1-minute-with-a-403).

```java
public void onFetchPage(@Nonnull final Downloader downloader) {
    NewPipe.checkWebViewAvailable();
    final String videoId = getId();
    ...
    final CancellableCall webPageCall = YoutubeParsingHelper.getWebPlayerResponse(...);
    final CancellableCall nextDataCall = getJsonPostResponseAsync(NEXT, body, ...);
    final CancellableCall jsonPlayerCall;
    switch (NewPipe.getYoutubePlayerClient()) {
        case "visionos":
        case "tv_samsung":
            jsonPlayerCall = fetchConfiguredJsonPlayer(...);
            break;
        default:
            jsonPlayerCall = fetchMwebJsonPlayer(...);
            break;
    }
    ...
}
```

The parsed JSON lands in fields on the extractor (`nextResponse`, the player responses, and so on). Nothing is returned: `fetchPage()` only primes the object. That is exactly why the getters call `assertPageFetched()` before touching anything.

Why several clients at once: different InnerTube clients expose different stream sets and trip different restrictions. The extractor pulls what it needs from each and merges them.

## Building the model

Once the page is fetched, `getInfo` runs three passes. The first two must succeed; the last one collects its errors on the `StreamInfo`:

```java
streamInfo = extractImportantData(extractor); // url, type, id, name, age limit
extractStreams(streamInfo, extractor);        // audio / video / video-only / subtitles
extractOptionalData(streamInfo, extractor);   // duration, description, uploader, ...
```

- **`extractImportantData`** builds the `StreamInfo` from the fields nothing works without. The YouTube path here also disambiguates age-restricted from country-blocked and throws `ContentNotAvailableException` with the real server message instead of a misleading one.
- **`extractStreams`** pulls the playable formats, and fails when there is none at all. This is what the player ultimately consumes, and where the `DeliveryMethod` (progressive, DASH, HLS, SABR) is decided. That is the subject of [Streams and delivery](./streams-and-delivery).
- **`extractOptionalData`** is best-effort. A missing description or thumbnail degrades one field, it does not fail the video.

SponsorBlock is separate: `getInfo` starts its request in its own thread before `fetchPage()`, and waits at most three more seconds for it at the end. See [SponsorBlock](./sponsorblock).

## The same skeleton everywhere

Lists follow the identical shape with one extra step. Instead of a single `getInfo`, a `ListExtractor` returns `getInitialPage()`, and you walk `getPage(nextPage)` while `hasNextPage()` is true. The fetch, the cached fields, and the error-tolerant collection are all the same. Swap `StreamExtractor` for `ChannelExtractor` or `SearchExtractor` and the only things that really change are `onFetchPage` and how the fields are parsed.

# Inside the YouTube service

YouTube is the largest and most volatile service, and the one most likely to send you into the code. This is the map.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/youtube-service.svg-->
</div>

## InnerTube clients

There is no public YouTube API here. The extractor speaks **InnerTube**, YouTube's
own internal RPC, by sending the context expected by an official client. A
context contains a client name/version, platform or device details, locale, and
the endpoint being called.

The player paths are selected in `YoutubeStreamExtractor`:

```java
fetchConfiguredJsonPlayer(...)     // VisionOS or TV (Samsung), signed out
fetchMwebJsonPlayer(...)           // MWEB: SABR for videos and ended livestreams
fetchMwebHlsManifest(...)          // MWEB live manifest for TV (Samsung)
fetchAndroidReelMuxedFormats(...)  // fallback used only with VisionOS
```

| Endpoint in the app | Internal value | Signed out | Signed in | Ordinary video | Ended livestream | Livestream |
| --- | --- | --- | --- | --- | --- | --- |
| **VisionOS** | `visionos` | Default | No | Direct URLs | HLS | HLS |
| **MWEB (SABR)** | `mweb` | Yes | Only choice | SABR | SABR | HLS |
| **TV (Samsung)** | `tv_samsung` | Yes | No | Direct URLs | HLS | HLS, through MWEB |

### The VisionOS wind-down

**VisionOS** is the anonymous default. The Android client picks it when no
cookies are stored and **MWEB (SABR)** when a session exists
(`App.reconcileYoutubePlayerClient` in PipePipeClient). For a long time it was
the path that worked without an account, and YouTube is now retiring it.

The failing calls are the media requests, not the extraction ones. The player
response still parses and still lists formats; a later media chunk comes back as
HTTP 403. In user reports that appears as `Source error`,
`ERROR_CODE_IO_BAD_HTTP_STATUS`, and usually a stop around 0:59.

The way out is **Settings > Advanced > YouTube extraction endpoint**, set to
**MWEB (SABR)**. MWEB is also the only path that builds SABR streams, so it is
the one that keeps receiving work. It is not a free fix: MWEB needs
`googleapis.com` and `google.com` reachable for the proof-of-origin token, so a
DNS filter breaks it in a different way.

One detail worth knowing in the code: `NewPipe.setYoutubePlayerClient()` accepts
only `mweb`, `visionos`, and `tv_samsung`. Any other value, including a leftover
preference from an older build, falls back to `visionos`.

Client ids and versions live in `ClientsConstants` and the request helpers.
Requests POST to `youtubei/v1/<endpoint>` (`player`, `next`, `browse`, `search`)
through the corresponding JSON helpers. Different clients expose different
stream sets and trip different walls, so a single fetch often queries several
responses and merges them, using the parallel `CancellableCall` fan-out from
[Extraction flow](./extraction-flow).

## Signatures and the `n` parameter

YouTube protects stream URLs two ways: a scrambled **signature**, and a throttling **`n` parameter** that cripples playback speed if it is not transformed. The usual way to solve both is to download the player `base.js` and run its JavaScript.

This fork does it differently, and it is the biggest divergence from upstream.
There is no JavaScript engine in the extractor any more. `YoutubeApiDecoder`
asks a decoder in two steps:

1. **The local decoder registered by the app.** PipePipe registers
   `WebViewJavaScriptDecoder` at startup with `YoutubeApiDecoder.setLocalDecoder()`;
   it runs the player code in Android's WebView. To find the current player, it
   reads a YouTube web page; when YouTube answers that page with a bot check, the
   player metadata comes from the decoding API instead, so a busy address loses
   local decoding but keeps playback.
2. **The PipePipe decoding API**, used when no local decoder is registered or
   when the local one fails. A failing local decoder is dropped and the cache is
   cleared, so later requests go straight to the API:

```java
// fallback request, one value at a time
GET https://api.pipepipe.dev/decoder/decode?player=<playerId>&sig=<value>
GET https://api.pipepipe.dev/decoder/decode?player=<playerId>&n=<value>
```

`YoutubeJavaScriptPlayerManager` is the front door (`getSignatureTimestamp`,
`deobfuscateSignature`, `getUrlWithThrottlingParameterDeobfuscated`,
`deobfuscateBatch`), with results cached. Keep both paths in mind for offline or
self-hosting scenarios: with a working WebView, deciphering stays on the device;
without one, it depends on the API being reachable.

## `ItagItem`: itag to format

YouTube identifies each format by an integer **itag**. `ItagItem` is the lookup table: a static list mapping an itag to its `ItagType` (`AUDIO`, `VIDEO`, `VIDEO_ONLY`), `MediaFormat`, and resolution/fps or bitrate. `getItag(id)` resolves one; the stream extractor uses it to fill in codec, resolution, and the init/index byte ranges a DASH manifest needs.

## DASH manifest creators

Some YouTube formats do not arrive as a ready manifest, so the `dashmanifestcreators` package synthesises one:

- **`YoutubeProgressiveDashManifestCreator`**: wraps a progressive URL as DASH using byte ranges.
- **`YoutubeOtfDashManifestCreator`**: OTF ("on the fly") sequence streams, fetched as `sq=0`, `sq=1`, ...
- **`YoutubePostLiveStreamDvrDashManifestCreator`**: ended livestreams (DVR).

`DeliveryType` (`PROGRESSIVE`, `OTF`, `LIVE`) selects which one applies.

## SABR

The newest delivery path is **SABR**, YouTube's session protocol, and it has its
own package (`services/youtube/sabr`, including `YoutubeSabrSession`,
`YoutubeSabrRequest`, `YoutubeSabrRequestHelper`, `YoutubeSabrResponse`,
`SabrResponseDecoder`, and `UmpReader`). MWEB uses it for
ordinary videos and for ended livestreams, when the player response contains a
SABR streaming URL; a livestream in progress uses HLS.
The stream extractor exposes SABR formats and the session driver returns
completed media segments. The dedicated [SABR Guide](/developer-guide/introduction)
covers that protocol end to end.

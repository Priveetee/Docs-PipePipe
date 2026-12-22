# Errors and exceptions

Extraction failures are checked exceptions. Everything below derives from `ExtractionException` (which extends `Exception`), so the compiler forces callers to handle them, and the type itself carries the meaning.

## The hierarchy

```
ExtractionException
├─ ParsingException
├─ AccessRestrictedException
│  ├─ NeedLoginException
│  ├─ AgeRestrictedContentException
│  ├─ GeographicRestrictionException
│  ├─ PrivateContentException
│  └─ PaidContentException
│     ├─ SoundCloudGoPlusContentException
│     └─ YoutubeMusicPremiumContentException
├─ ContentNotAvailableException
│  ├─ AccountTerminatedException            (carries a Reason)
│  ├─ LiveNotStartException
│  └─ VideoNotReleaseException
├─ AntiBotException                         (carries the service id and the blocked url)
│  ├─ AntiBotLoginRequiredException
│  └─ ReCaptchaException                    (carries the challenge url)
└─ EnvironmentException
   └─ WebViewUnavailableException
```

The branches are siblings: a `catch` for `ParsingException` catches neither a restriction nor missing content. SABR has its own branch, `SabrProtocolException`, described in the [SABR overview](./sabr).

## What to throw when

- **`ParsingException`**: the page loaded but a field is missing or shaped wrong. Wrap IO and JSON failures in it.
- **`AccessRestrictedException`** and its subclasses: the content exists, but this viewer may not have it. The subclass says why, and the app maps it to a specific message:
  - `NeedLoginException`, `AgeRestrictedContentException`, `GeographicRestrictionException`, `PrivateContentException`, and `PaidContentException` with its service-specific cases (`SoundCloudGoPlusContentException`, `YoutubeMusicPremiumContentException`).
- **`ContentNotAvailableException`** and its subclasses: the service says there is nothing to play, not just that a request failed. Use `AccountTerminatedException` (with a `Reason`) for a closed account, and `LiveNotStartException` / `VideoNotReleaseException` for a live that has not started and a premiere.
- **`AntiBotException`** and its subclasses: the service refused the request as automated traffic. Pass the service id and the blocked `url` when you know them; the app uses them to name the site. The type tells the app what can help:
  - `AntiBotException` itself: nothing in the app fixes it reliably, the reader has to wait or change network;
  - `AntiBotLoginRequiredException`: logging in gets past it ("Sign in to confirm you're not a bot");
  - `ReCaptchaException`: a captcha or a Cloudflare page can be solved, at `getChallengeUrl()`.
- **`EnvironmentException`**: something is missing on the device, not on the site. Its subclass `WebViewUnavailableException` means the app could not create a WebView, so a YouTube extraction stops before any request.

A link your service does not handle is a `ParsingException` from the link handler. A field that is simply absent is not an error: return its documented empty value.

## Real throw sites

`YoutubeStreamExtractor` inspects the player error reason and raises the right one:

```java
if (message.contains("private"))      throw new PrivateContentException("This video is private");
if (reason.contains("Premieres in"))  throw new VideoNotReleaseException(reason);
```

`SoundcloudStreamExtractor`, in the SoundCloud plugin, turns a `"SNIP"` policy into `SoundCloudGoPlusContentException`, which stays in the extractor. When none of the playable sources can be read, [`StreamInfo.getInfo`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/3f0e7424adbfa2656668c7055dcbfe7aa81f1b27/extractor/src/main/java/org/schabi/newpipe/extractor/stream/StreamInfo.java#L245-L266) rethrows the first failure as it was, so the reason you give reaches the app (see [Extraction flow](./extraction-flow)).

## What the app does with an error

[`ErrorResolver.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/994c63ddd3596e713557ba0db6caec796c705f24/app/src/main/java/org/schabi/newpipe/error/ErrorResolver.kt) turns the type into a message, and decides whether trying again makes sense:

| Type | What the app does |
| --- | --- |
| `ContentNotAvailableException`, `PrivateContentException` | Says the content is unavailable or private, and offers no retry. |
| Any other `AccessRestrictedException` | Names the restriction and lets the reader retry. For login, paid and age restrictions, it also offers to log in when the service has an account screen. |
| `WebViewUnavailableException` | Explains the WebView problem, and retries by itself only when it can go away. |
| A network failure | Says the network failed, and can retry by itself. |
| `ParsingException` and the rest | Shows a parsing error the reader can report and retry. |

## What the app does with an anti-bot block

An anti-bot error often arrives wrapped in another exception. [`AntiBotHints.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/AntiBotHints.kt) walks the causes, finds the `AntiBotException`, and picks the message: wait, log in, or solve the captcha. When the reader solves a challenge, [`ChallengeCookies.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/ChallengeCookies.kt) keeps its cookies per domain, and sends them back to that domain only.

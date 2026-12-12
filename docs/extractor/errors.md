# Errors and exceptions

Extraction failures are checked exceptions. Everything below derives from `ExtractionException` (which extends `Exception`), so the compiler forces callers to handle them, and the type itself carries the meaning.

## The hierarchy

```
ExtractionException
├─ ParsingException
│  ├─ ContentNotAvailableException
│  │  ├─ GeographicRestrictionException
│  │  ├─ AgeRestrictedContentException
│  │  ├─ PaidContentException
│  │  ├─ PrivateContentException
│  │  ├─ SoundCloudGoPlusContentException
│  │  ├─ YoutubeMusicPremiumContentException
│  │  ├─ AccountTerminatedException        (carries a Reason)
│  │  ├─ LiveNotStartException
│  │  └─ VideoNotReleaseException
│  ├─ ContentNotSupportedException
│  ├─ FoundAdException
│  └─ NeedLoginException
├─ AntiBotException                         (carries the service id and the blocked url)
│  ├─ AntiBotLoginRequiredException
│  └─ ReCaptchaException                    (carries the challenge url)
└─ WebViewUnavailableException
```

## What to throw when

- **`ParsingException`**: the page loaded but a field is missing or shaped wrong. Wrap IO and JSON failures in it.
- **`ContentNotAvailableException`** and its subclasses: the content exists but this client cannot have it. The subclass says why, and the app maps it to a specific message:
  - `GeographicRestrictionException`, `AgeRestrictedContentException`, `PaidContentException`, `PrivateContentException`, `AccountTerminatedException` (with a `Reason`), `LiveNotStartException` / `VideoNotReleaseException` for not-yet-live and premieres, plus service-specific ones (`SoundCloudGoPlusContentException`, `YoutubeMusicPremiumContentException`).
- **`ContentNotSupportedException`**: the extractor does not handle this kind of content, for example a channel with no supported tabs.
- **`FoundAdException`**: the link is an ad URL; thrown straight from the link handler.
- **`AntiBotException`** and its subclasses: the service refused the request as automated traffic. Pass the service id and the blocked `url` when you know them; the app uses them to name the site. The type tells the app what can help:
  - `AntiBotException` itself: nothing in the app fixes it reliably, the reader has to wait or change network;
  - `AntiBotLoginRequiredException`: logging in gets past it ("Sign in to confirm you're not a bot");
  - `ReCaptchaException`: a captcha or a Cloudflare page can be solved, at `getChallengeUrl()`.
- **`WebViewUnavailableException`**: the app could not create a WebView, so a YouTube extraction stops before any request.

## Real throw sites

`YoutubeStreamExtractor` inspects the player error reason and raises the right one:

```java
if (message.contains("private"))      throw new PrivateContentException("This video is private");
if (reason.contains("Premieres in"))  throw new VideoNotReleaseException(reason);
```

`SoundcloudStreamExtractor`, in the SoundCloud plugin, turns a `"SNIP"` policy into `SoundCloudGoPlusContentException`, which stays in the extractor; `YoutubeStreamLinkHandlerFactory` throws `FoundAdException` for doubleclick hosts. This precision is what `StreamInfo.getInfo` relies on when it disambiguates age-restricted from country-blocked (see [Extraction flow](./extraction-flow)).

## What the app does with a block

An anti-bot error often arrives wrapped in another exception. [`AntiBotHints.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/AntiBotHints.kt) walks the causes, finds the `AntiBotException`, and picks the message: wait, log in, or solve the captcha. When the reader solves a challenge, [`ChallengeCookies.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/ChallengeCookies.kt) keeps its cookies per domain, and sends them back to that domain only.

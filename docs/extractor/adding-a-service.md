# Adding a service

A service is one `StreamingService` subclass plus a folder of extractors and link handlers. New services are written as [plugins](./plugins): a separate package the app loads at runtime, built from [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate). Only YouTube, BiliBili, and NicoNico are built into the extractor. The service code is the same either way; here is the full checklist, with the exact methods you are forced to implement.

## 1. Register it

A plugin does not touch `ServiceList`. Its `PipePipePlugin.createService(serviceId, context)` returns the service, and the app registers it with an id from 1000 up. Pass that `serviceId` to the `StreamingService` constructor unchanged:

```java
public final class MyServicePlugin implements PipePipePlugin {
    @Nonnull
    @Override
    public StreamingService createService(final int serviceId,
                                          @Nonnull final PluginContext context) {
        return new MyService(serviceId, context.getPreferences());
    }
}
```

A built-in service goes into the `BUILT_IN` list of `ServiceList` with the next free id below 1000. Ids are persisted in subscriptions, history, and bookmarks, so never reuse or reorder them:

```java
YouTube  = new YoutubeService(0),
BiliBili = new BilibiliService(5),
NicoNico = new NiconicoService(6)
// ids 1 to 4 stay reserved for the former built-in services, now plugins
```

## 2. The `StreamingService`

Subclass `StreamingService(id, name, capabilities)` and implement `getBaseUrl()` plus the two factory families.

LinkHandler factories:

```java
getStreamLHFactory(); getChannelLHFactory(); getChannelTabLHFactory();
getPlaylistLHFactory(); getSearchQHFactory(); getCommentsLHFactory();
```

Extractor factories:

```java
getStreamExtractor(LinkHandler);      getChannelExtractor(ListLinkHandler);
getChannelTabExtractor(ListLinkHandler); getPlaylistExtractor(ListLinkHandler);
getSearchExtractor(SearchQueryHandler);  getCommentsExtractor(ListLinkHandler);
getSuggestionExtractor(); getSubscriptionExtractor(); getKioskList();
```

Declare your `MediaCapability` set (`AUDIO`, `VIDEO`, `LIVE`, `COMMENTS`, ...) so the app only offers what you support. Override `getSupportedLocalizations()` / `getSupportedCountries()` if you do more than `en-GB`.

## 3. Link handlers

For each content type, a factory implementing `getId`, `getUrl`, `onAcceptUrl` (and the filtered `getUrl` for lists). Keep the ID and [canonical URL](/plugin-guide/playback#which-url-should-i-return) stable: the app stores streams by service ID and URL.

## 4. Extractors

Each extends the matching base and does its I/O in `onFetchPage(Downloader)`. The abstract methods you must fill, per base:

- **`StreamExtractor`**: `getName`, `getThumbnailUrl`, `getUploaderUrl`, `getUploaderName`, `getAudioStreams`, `getVideoStreams`, `getVideoOnlyStreams`, `getStreamType`. Supply the [duration for resume](/plugin-guide/playback#resume) on recordings even though `getLength()` has a default.
- **`ChannelExtractor`**: `getAvatarUrl`, `getSubscriberCount`, `getDescription` (plus `getInitialPage` / `getPage` from `ListExtractor`).
- **`PlaylistExtractor`**: `getUploaderUrl`, `getUploaderName`, `getUploaderAvatarUrl`, `isUploaderVerified`, `getStreamCount`.
- **`SearchExtractor`**: `getInitialPageInternal`, `getPageInternal`.
- **`SuggestionExtractor`**: `suggestionList(query)`. **`SubscriptionExtractor`**: `getRelatedUrl`. **`KioskExtractor`**: `getName`.

`getFeedExtractor`, bullet comments, and subscription import are optional: the base returns null or throws `UnsupportedOperationException` until you override.

## 5. Mirror an existing layout

Use a current service as a template, in the extractor or in [PipePipe-builtin-plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins):

```
<name>/
  <Name>Service.java
  extractors/    <Name>StreamExtractor, ChannelExtractor, PlaylistExtractor, SearchExtractor, ...
  linkHandler/   <Name>StreamLinkHandlerFactory, ChannelLinkHandlerFactory, ...
  search/filter/ (only if you expose filters)
```

For a plugin, build and sign the package with the template's Gradle tasks, then install it from a repository; see [Plugins](./plugins#writing-a-plugin). A built-in service builds through the composite build (see [Building the extractor](./building)); the client picks it up immediately, no publish step.

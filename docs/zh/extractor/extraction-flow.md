# 提取流程

这里从头到尾跟踪一次请求：把一个 YouTube 观看链接变成 `StreamInfo`。所有服务和内容类型的骨架都相同，不同的只是 `onFetchPage` 和各个 getter。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/extraction-flow.svg-->
</div>

## 从 URL 到提取器 {#from-url-to-extractor}

`StreamInfo.getInfo(String url)` 是公开的入口。它先找到对应的服务，再构建提取器：

```java
getInfo(url)
  -> getInfo(NewPipe.getServiceByUrl(url), url)
  -> getInfo(service.getStreamExtractor(url));
```

`getStreamExtractor(url)` 把 URL 交给 `getStreamLHFactory().fromUrl(url)`。工厂接受该 URL，提取 id，并生成标准 URL。此时还没有任何网络访问：结果只是一个经过验证的 `LinkHandler`，由它构建的提取器在抓取之前就已经知道自己的 id 和 URL。

## 抓取 {#the-fetch}

`getInfo(extractor)` 调用一次 `extractor.fetchPage()`，后者委托给具体的 `onFetchPage(Downloader)`。所有 I/O 都在这里。

以 `YoutubeStreamExtractor.onFetchPage` 为例。它先调用 `NewPipe.checkWebViewAvailable()`：如果应用无法创建 WebView，提取会立即停止。然后从 `getId()` 读取 `videoId`，并通过下载器的异步 API（`CancellableCall`）并行发出几个 InnerTube 请求：

- **web** 播放器响应；
- 用于获取元数据的 **next** 端点，这是必需的；
- 所选端点的播放器响应：未登录时默认是 **VisionOS**，账户带有 Cookie 时是 **MWEB**，也可以是 **TV (Samsung)**；
- **Android Reel** 响应，仅在使用 VisionOS 时发出，作为某些失败情况的后备；
- 点踩数，仅在开启该选项时请求，没有任何步骤会等待它。

如果是直播并使用 **TV (Samsung)**，之后还会再发出一个 MWEB 请求，以获取 HLS 清单。

端点来自 `NewPipe.getYoutubePlayerClient()`。有哪些可选值，以及为什么 VisionOS 正在被淘汰，请看[深入 YouTube 服务](./youtube-service#the-visionos-wind-down)；面向用户的说明见[播放指南](/zh/issues/youtube-playback#playback-stops-around-1-minute-with-a-403)。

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

解析后的 JSON 保存在提取器的字段中（`nextResponse`、各个播放器响应等）。这里没有返回值：`fetchPage()` 只负责准备好对象。这也正是 getter 在读取之前要先调用 `assertPageFetched()` 的原因。

为什么同时使用多个客户端？不同的 InnerTube 客户端提供的流不同，触发的限制也不同。提取器从每个客户端取得所需内容，再合并起来。

## 构建模型 {#building-the-model}

抓取完成后，`getInfo` 依次执行三个步骤。前两步必须成功；最后一步把错误收集到 `StreamInfo` 中：

```java
streamInfo = extractImportantData(extractor); // url, type, id, name, age limit
extractStreams(streamInfo, extractor);        // audio / video / video-only / subtitles
extractOptionalData(streamInfo, extractor);   // duration, description, uploader, ...
```

- **`extractImportantData`** 用必不可少的字段构建 `StreamInfo`。除 YouTube 之外，任何服务缺少其中一项都会抛出 `ExtractionException`。
- **`extractStreams`** 获取可播放的格式；如果一个都没有，就以过程中遇到的第一个错误失败。播放器最终使用的就是这些内容，`DeliveryMethod`（渐进式、DASH、HLS、SABR）也在这里决定。详见[流与传输](./streams-and-delivery)。
- **`extractOptionalData`** 尽力而为。缺少简介或缩略图只影响一个字段，不会让整个视频失败。

SponsorBlock 是单独处理的：`getInfo` 在 `fetchPage()` 之前就在独立线程中发出它的请求，并在最后至多再等待三秒。请看 [SponsorBlock](./sponsorblock)。

## 处处相同的骨架 {#the-same-skeleton-everywhere}

列表的结构完全一样，只是多了一步。它不是只有一个 `getInfo`，而是由 `ListExtractor` 返回 `getInitialPage()`，然后只要 `hasNextPage()` 为 true，就继续调用 `getPage(nextPage)`。抓取、缓存字段和容忍错误的收集方式都相同。把 `StreamExtractor` 换成 `ChannelExtractor` 或 `SearchExtractor`，真正变化的只有 `onFetchPage` 和字段的解析方式。

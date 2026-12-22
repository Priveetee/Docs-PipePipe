# 添加服务

一个服务由一个 `StreamingService` 子类，加上一组提取器和 link handler 组成。新服务以[插件](./plugins)的形式编写：一个由应用在运行时加载的独立软件包，用 [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate) 构建。只有 YouTube、BiliBili 和 NicoNico 内置在提取器中。两种情况下，服务代码完全相同；下面是完整的清单，列出了必须实现的方法。

## 1. 注册 {#_1-register-it}

插件不会接触 `ServiceList`。它的 `PipePipePlugin.createService(serviceId, context)` 返回服务，由应用用一个不小于 1000 的 id 注册。请把该 `serviceId` 原样传给 `StreamingService` 的构造函数：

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

内置服务则加入 `ServiceList` 的 `BUILT_IN` 列表，使用 1000 以下的下一个可用 id。id 会保存在订阅、历史和收藏中，因此绝不要重复使用或调换顺序：

```java
YouTube  = new YoutubeService(0),
BiliBili = new BilibiliService(5),
NicoNico = new NiconicoService(6)
// ids 1 to 4 stay reserved for the former built-in services, now plugins
```

## 2. `StreamingService` {#_2-the-streamingservice}

继承 `StreamingService(id, name, capabilities)`，实现 `getBaseUrl()` 以及两类工厂方法。

LinkHandler 工厂：

```java
getStreamLHFactory(); getChannelLHFactory(); getChannelTabLHFactory();
getPlaylistLHFactory(); getSearchQHFactory(); getCommentsLHFactory();
```

提取器工厂：

```java
getStreamExtractor(LinkHandler);      getChannelExtractor(ListLinkHandler);
getChannelTabExtractor(ListLinkHandler); getPlaylistExtractor(ListLinkHandler);
getSearchExtractor(SearchQueryHandler);  getCommentsExtractor(ListLinkHandler);
getSuggestionExtractor(); getSubscriptionExtractor(); getKioskList();
```

请声明你的 `MediaCapability` 集合（`AUDIO`、`VIDEO`、`LIVE`、`COMMENTS` 等），让应用只提供你支持的功能。如果支持的不只是 `en-GB`，请重写 `getSupportedLocalizations()` / `getSupportedCountries()`。

## 3. Link handler {#_3-link-handlers}

为每种内容类型提供一个工厂，实现 `getId`、`getUrl`、`onAcceptUrl`（列表还要实现带筛选条件的 `getUrl`）。请保持 id 和[标准 URL](/zh/plugin-guide/playback#which-url-should-i-return) 稳定：应用按服务 id 和 URL 保存流。

## 4. 提取器 {#_4-extractors}

每个提取器都继承对应的基类，并在 `onFetchPage(Downloader)` 中完成 I/O。各基类必须实现的抽象方法如下：

- **`StreamExtractor`**：`getName`、`getThumbnailUrl`、`getUploaderUrl`、`getUploaderName`、`getAudioStreams`、`getVideoStreams`、`getVideoOnlyStreams`、`getStreamType`。对于录像，即使 `getLength()` 有默认值，也请提供[继续播放所需的时长](/zh/plugin-guide/playback#resume)。
- **`ChannelExtractor`**：`getAvatarUrl`、`getSubscriberCount`、`getDescription`（以及来自 `ListExtractor` 的 `getInitialPage` / `getPage`）。
- **`PlaylistExtractor`**：`getUploaderUrl`、`getUploaderName`、`getUploaderAvatarUrl`、`isUploaderVerified`、`getStreamCount`。
- **`SearchExtractor`**：`getInitialPageInternal`、`getPageInternal`。
- **`SuggestionExtractor`**：`suggestionList(query)`。**`SubscriptionExtractor`**：`getRelatedUrl`。**`KioskExtractor`**：`getName`。

`getFeedExtractor`、弹幕和订阅导入都是可选的：在你重写之前，基类会返回 null 或抛出 `UnsupportedOperationException`。

## 5. 参照现有的结构 {#_5-mirror-an-existing-layout}

以现有的服务为模板，可以选提取器中的，也可以选 [PipePipe-builtin-plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins) 中的：

```
<name>/
  <Name>Service.java
  extractors/    <Name>StreamExtractor, ChannelExtractor, PlaylistExtractor, SearchExtractor, ...
  linkHandler/   <Name>StreamLinkHandlerFactory, ChannelLinkHandlerFactory, ...
  search/filter/ (only if you expose filters)
```

对于插件，请用模板的 Gradle 任务构建并签名软件包，再从仓库安装；请看[插件](./plugins#writing-a-plugin)。内置服务通过复合构建进行构建（见[构建提取器](./building)），客户端会立即使用它，不需要发布步骤。

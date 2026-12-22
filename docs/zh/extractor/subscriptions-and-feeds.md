# 订阅与推送

有两项功能稍稍游离于各类内容提取器之外：导入用户的订阅，以及快速的频道推送。

## 订阅 {#subscriptions}

`SubscriptionExtractor` 把用户关注的频道导入为 `SubscriptionItem`（`serviceId`、`url`、`name`）列表。它声明可以从哪里导入：

```java
enum ContentSource { CHANNEL_URL, INPUT_STREAM }
```

并提供以下入口，未重写时会抛出 `UnsupportedOperationException`：

```java
abstract String getRelatedUrl();    // where the user finds their export / following list
List<SubscriptionItem> fromChannelUrl(String channelUrl);
List<SubscriptionItem> fromInputStream(InputStream in);
List<SubscriptionItem> fromInputStream(InputStream in, String contentType);
```

有两个服务实现了它，来源各不相同：

- **YouTube**（`YoutubeSubscriptionExtractor`）：`INPUT_STREAM`。解析 Google Takeout 的导出文件，可以是 JSON、CSV，或包含其中之一的 ZIP。
- **SoundCloud**（`SoundcloudSubscriptionExtractor`，位于 SoundCloud 插件中）：`CHANNEL_URL`。从用户的个人资料 URL 读取关注列表。

应用根据声明的 `ContentSource` 选择流程：`INPUT_STREAM` 使用文件选择器，`CHANNEL_URL` 使用 URL 输入框。

## 推送：频道的快速通道 {#feeds-the-channel-fast-path}

加载完整的频道开销很大：头像、横幅、标签页、各种计数、第一页内容。如果只想知道“有什么新内容”，有些服务提供更轻量的 feed。`FeedExtractor` 是一个 `ListExtractor<StreamInfoItem>`，没有额外的必需方法；`FeedInfo.getInfo(service, url)` 驱动它，如果服务没有提供则抛出异常。

`StreamingService.getFeedExtractor(url)` 默认返回 null。YouTube 重写了它（`YoutubeFeedExtractor`），读取频道的 **RSS feed**，开销远低于完整的频道提取。当用户开启[快速模式](/zh/issues/library-and-feeds#fast-mode-or-normal-mode)时，应用用它来刷新订阅推送。

```java
@Override
public FeedExtractor getFeedExtractor(String channelUrl) throws ExtractionException {
    return new YoutubeFeedExtractor(this, getChannelLHFactory().fromUrl(channelUrl));
}
```

BiliBili 的“推荐”列表看起来相似，但它们是 kiosk，而不是 `FeedExtractor`。因此在构建应用的推送时，有 `getFeedExtractor` 就优先使用它，否则退回到频道提取器。

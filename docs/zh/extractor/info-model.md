# InfoItem 模型

提取会产生两种形式的数据：你打开的那一项内容的完整 `Info`，以及其他所有内容的 `InfoItem` 卡片列表。两者都以同样能容忍错误的方式构建。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/info-model.svg-->
</div>

## `Info`：重量级对象 {#info-the-heavy-object}

`Info` 是各种详细对象（`StreamInfo`、`ChannelInfo`、`PlaylistInfo`、`CommentsInfo`）的基类。它包含标识信息和一个可容忍的错误列表：

```java
int getServiceId();  String getId();  String getUrl();  String getOriginalUrl();  String getName();
List<Throwable> getErrors();  void addError(Throwable t);
```

正是这个错误列表，让部分损坏的页面仍能返回内容：每个可选的提取步骤会把错误追加到列表中，而不是抛出异常。

## `InfoItem`：轻量级卡片 {#infoitem-the-lightweight-card}

`InfoItem` 是列表条目的基类，刻意保持精简，只够显示一行：

```java
enum InfoType { STREAM, PLAYLIST, CHANNEL, STAFF, COMMENT, BULLET_COMMENT }
InfoType getInfoType();  int getServiceId();  String getUrl();  String getName();  String getThumbnailUrl();
```

具体的子类会增加自己的字段：

- **`StreamInfoItem`**：`streamType`、`duration`、`uploaderName`、`viewCount`、`textualUploadDate` + `DateWrapper`、`uploaderVerified`、`shortFormContent` 等。
- **`ChannelInfoItem`**：`description`、`subscriberCount`、`streamCount`、`verified`。
- **`PlaylistInfoItem`**：`uploaderName`、`streamCount`、`playlistType`。
- **`CommentsInfoItem`**：`commentText`、`likeCount`、`pinned`、`replyCount`，以及指向回复的 `Page`（见[评论](./comments)）。

## `InfoItemExtractor`：按需读取一张卡片 {#infoitemextractor-one-card-lazily}

你不需要用原始 JSON 手动构建 `InfoItem`。你要写的是 `InfoItemExtractor`，一个按需读取单张卡片字段的小对象：

```java
interface InfoItemExtractor { String getName();  String getUrl();  String getThumbnailUrl(); }
```

带类型的子接口（`StreamInfoItemExtractor`、`ChannelInfoItemExtractor` 等）会增加 `getDuration`、`getViewCount` 等方法。其中大多数是 `default` 方法，返回安全的空值，因此服务只需重写自己确实拥有的内容。

## 收集器：输入提取器，输出条目 {#collectors-extractor-in-item-out}

收集器以容忍错误的方式把提取器变成条目：

```java
collector.commit(extractor);   // extract(): addItem() on success, addError() on ParsingException
List<I> getItems();  List<Throwable> getErrors();
```

每种类型都有一个收集器（`StreamInfoItemsCollector`、`ChannelInfoItemsCollector`、`PlaylistInfoItemsCollector`、`CommentsInfoItemsCollector`）。`extract()` 会逐个字段组装出带类型的条目，每个可选字段都单独处理，因此缺少一个值不会丢掉整行。

`MultiInfoItemsCollector` 处理混合列表（一次搜索会同时返回流、频道和播放列表）：它为每种类型持有一个收集器，并根据接口把提取器交给对应的收集器。收集器还可以带有 `Comparator` 以保持条目有序，并支持内容屏蔽（`applyBlocking`），按关键词、频道、短视频或付费标记去除条目。

## 图片 {#images}

缩略图和头像正在从单纯的 URL 字符串，过渡到信息更丰富的 `Image`：

```java
class Image { String getUrl();  int getHeight();  int getWidth();  ResolutionLevel getEstimatedResolutionLevel(); }
enum ResolutionLevel { HIGH, MEDIUM, LOW, UNKNOWN }   // bucketed by pixel height
```

`ImageSuffix` 是对应的模板形式（路径后缀加目标尺寸），供那些以多种分辨率提供同一张基础图片的服务使用。`InfoItem` 仍保留 `getThumbnailUrl()`，用于简单的情况。

## `StreamType` {#streamtype}

每个流和流条目都带有一个 `StreamType` 标记：

```java
VIDEO_STREAM, AUDIO_STREAM, LIVE_STREAM, AUDIO_LIVE_STREAM,
POST_LIVE_STREAM, POST_LIVE_AUDIO_STREAM, NONE
```

播放器据此选择不同的处理方式（直播或点播、纯音频或视频），应用也据此决定显示哪些控件。

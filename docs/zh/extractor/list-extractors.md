# 频道、播放列表与 kiosk

大多数提取器都返回列表，它们共用同一个基类 `ListExtractor` 和同一种结果形式 `ListInfo`。本页介绍搜索和评论之外的列表类型。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/list-extractors.svg-->
</div>

## `ListInfo`：列表结果 {#listinfo-the-list-result}

每个列表类 `*Info` 都继承 `ListInfo<T extends InfoItem>`（后者继承 `Info`）。在 `Info` 的标识信息和错误列表之外，它还增加了：

```java
List<T> getRelatedItems();        // the items of the first page
boolean hasNextPage();  Page getNextPage();
List<FilterItem> getContentFilters();  List<FilterItem> getSortFilter();
```

构建过程总是同一套步骤：`getInfo(extractor)` 调用 `fetchPage()`，读取 `getInitialPage()`，把条目和 `nextPage` 复制到 `ListInfo` 中，再填充该类型特有的字段。因此在这一层，`ChannelInfo`、`PlaylistInfo`、`KioskInfo`、`ChannelTabInfo`、`FeedInfo` 和 `CommentsInfo` 完全相同。

## 频道和标签页 {#channels-and-tabs}

`ChannelExtractor` 是一个 `ListExtractor<StreamInfoItem>`。它的必需字段有 `getAvatarUrl`、`getSubscriberCount`（或 `UNKNOWN_SUBSCRIBER_COUNT`）和 `getDescription`；其余字段（横幅、上级频道、认证标记、标签）默认为空。

频道并不是一个扁平的列表。`getTabs()` 返回 `List<ListLinkHandler>`，每个标签页对应一项，而每个标签页又是一个独立的 `ChannelTabExtractor`（即 `ListExtractor<InfoItem>`）。标签页名称是 handler 的第一个内容筛选项，取自 `ChannelTabs` 常量：

```java
VIDEOS, TRACKS, SHORTS, LIVESTREAMS, CHANNELS, PLAYLISTS, PODCASTS, COURSES, ALBUMS, SEARCH
```

所以，“这个频道的视频”和“这个频道的播放列表”是由两个 handler 构建的两个 `ChannelTabExtractor`，分别抓取。

## 播放列表 {#playlists}

`PlaylistExtractor` 是一个 `ListExtractor<StreamInfoItem>`，带有 `getUploaderUrl` / `getUploaderName` / `getUploaderAvatarUrl`、`isUploaderVerified` 和 `getStreamCount`。它的 `getPlaylistType()` 标明列表的种类：

```java
enum PlaylistType { NORMAL, MIX_STREAM, MIX_MUSIC, MIX_CHANNEL, MIX_GENRE }
```

`MIX_*` 是自动生成的无尽播放列表（电台或合辑），应用对它的处理方式与 `NORMAL` 不同：它会随着播放不断追加内容。确实需要全部内容时，`PlaylistInfo.getInfoWithFullItems` 会遍历所有页面。

## Kiosk {#kiosks}

kiosk 是有名称但没有 id 的列表：热门、排行榜、会议、服务的首页内容等。`KioskExtractor<T>` 继承 `ListExtractor<T>`，并带有一个 kiosk id。

服务在 `getKioskList()` 中把自己的 kiosk 注册到 `KioskList`：

```java
kioskList.addKioskEntry(extractorFactory, listLinkHandlerFactory, id);
kioskList.setDefaultKiosk(id);
```

每一项都由一个 `KioskExtractorFactory`（根据 URL 和 kiosk id 构建提取器）和一个 link handler 工厂组成。YouTube 的推荐直播、BiliBili 的推荐和 Top 100，以及 PeerTube 和 media.ccc.de 插件的 Trending / Recent / Local 和会议，都是通过统一的 `getKioskList()` 提供的。

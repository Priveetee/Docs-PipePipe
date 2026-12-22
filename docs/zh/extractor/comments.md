# 评论与弹幕

两套评论系统并存：普通的分层评论，以及弹幕，也就是随播放进度从视频上方滚过的文字。

## 普通评论 {#ordinary-comments}

`CommentsExtractor` 是一个 `ListExtractor<CommentsInfoItem>`；`CommentsInfo.getInfo(url)` 像处理其他列表一样驱动它，并用 `getMoreItems` 分页。它可以通过 `isCommentsDisabled()` 表明整个评论区已关闭。

能够对评论排序的服务，用 `getSortOrders()` 按显示顺序返回可选项，并通过 `setSortOrder(int)` 接收用户所选项的索引。该列表默认为空，此时应用不显示排序按钮。

`CommentsInfoItem` 的内容很丰富：

```java
String getCommentText();  String getUploaderName();  String getUploaderAvatarUrl();
int getLikeCount();  String getTextualLikeCount();
boolean isPinned();  boolean isHeartedByUploader();  boolean isUploaderVerified();
int getStreamPosition();        // timestamp the comment points at, or NO_STREAM_POSITION
int getReplyCount();  Page getReplies();   // replies are their own page
Collection<Image> getPictures();
```

回复不是内联的：每个条目带有一个 `replies` 的 `Page`，用户展开评论串时，通过同样的 `getMoreItems` 机制获取。

## 弹幕 {#bullet-comments-danmaku}

弹幕则完全不同，它是为画面叠加层而不是列表设计的。`BulletCommentsExtractor`（同样是 `ListExtractor`）增加了与直播相关的控制：

```java
boolean isLive();  boolean isDisabled();
List<BulletCommentsInfoItem> getLiveMessages();   // poll new ones on a live stream
void setCurrentPlayPosition(long ms);             // align the overlay to playback
void disconnect();  void reconnect();  void clearMappingState();
```

`BulletCommentsInfoItem` 描述如何以及何时绘制一条弹幕：

```java
String getCommentText();
Duration getDuration();      // when in the video it appears (required)
int getArgbColor();          // ARGB32, e.g. white = 0xFFFFFFFF
Position getPosition();       // REGULAR, BOTTOM, TOP, SUPERCHAT
double getRelativeFontSize();
int getLastingTime();        // how long it stays on screen
boolean isLive();
```

条目按时间戳实现了 `Comparable`，因此叠加层可以按顺序播放它们。

## 哪些服务支持 {#who-has-them}

实现弹幕的有 BiliBili（`BilibiliBulletCommentsExtractor`）、NicoNico（`NiconicoBulletCommentsExtractor`）和 YouTube 实时聊天（`YoutubeBulletCommentsExtractor`）。服务通过重写 `getBulletCommentsLHFactory()` / `getBulletCommentsExtractor()`（默认为 null）并声明 `BULLET_COMMENTS` 能力来启用弹幕。没有弹幕的服务不提供它即可。

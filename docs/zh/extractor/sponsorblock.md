# SponsorBlock

SponsorBlock 片段（赞助、片头、片尾等）会与流一起提取，让播放器能够跳过或标记它们。它是服务可以选择启用的能力，而不是流提取的核心部分。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/sponsorblock.svg-->
</div>

## 模型 {#the-model}

`SponsorBlockSegment` 是一个带有类别和动作的时间范围：

```java
class SponsorBlockSegment {
    String uuid;  double startTime;  double endTime;   // milliseconds
    SponsorBlockCategory category;  SponsorBlockAction action;  int serviceId;
}
enum SponsorBlockCategory {
    SPONSOR, INTRO, OUTRO, INTERACTION, HIGHLIGHT, SELF_PROMO, NON_MUSIC, PREVIEW, FILLER, PENDING
}   // each maps to an API name, e.g. NON_MUSIC = "music_offtopic", HIGHLIGHT = "poi_highlight"
enum SponsorBlockAction { SKIP, POI }
```

`HIGHLIGHT` 是一个兴趣点（单一时刻），因此提取器会给它一秒的长度，让它在进度条上可见。

## 启用 {#opting-in}

服务通过设置 `SponsorBlockApiSettings` 并声明 `SPONSORBLOCK` 能力来启用 SponsorBlock：

```java
service.setSponsorBlockApiSettings(settings);   // apiUrl + per-category include flags
service.getSponsorBlockApiSettings();
```

这些设置包含用户想要的类别（`includeSponsorCategory`、`includeIntroCategory` 等）。只有 YouTube 有对应的 API：`sponsor.ajay.app`。

## 如何获取片段 {#how-segments-are-fetched}

SponsorBlock 采用 **k-匿名**：客户端从不发送完整的视频 id。`SponsorBlockExtractorHelper.getSegments` 会：

1. 用 SHA-256 对视频 id 求哈希（`Utils.toSha256`）；
2. 只发送前 4 个十六进制字符作为前缀：`GET {apiUrl}/skipSegments/{prefix}?categories=[...]&actionTypes=[skip,poi]`；
3. 收到共享该前缀的*所有*视频的片段，只保留完整哈希匹配的那些。

返回的时间以秒为单位，会被换算成毫秒。

## 何时执行 {#when-it-runs}

提取一开始，`StreamInfo.getInfo` 就在另一个线程中发出请求，并在返回之前最多等待约三秒，因此缓慢的 SponsorBlock 服务器不会拖住整个提取过程。结果保存在 `StreamInfo` 中：

```java
SponsorBlockSegment[] getSponsorBlockSegments();
void setSponsorBlockSegments(SponsorBlockSegment[] segments);
```

所以片段只是尽力提供：如果 API 很慢或已宕机，视频照常播放，只是不会自动跳过。

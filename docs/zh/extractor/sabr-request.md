# 请求

属于[提取器中的 SABR](./sabr)。`YoutubeSabrRequestHelper` 把不可变的 `YoutubeSabrRequest` 编码为二进制的 `VideoPlaybackAbrRequest`，发送给 YouTube。下面列出的是当前编码器实际写入的字段。

## 请求的生命周期 {#request-lifecycle}

有两个公开的请求工厂方法：

- `YoutubeSabrRequest.preparation(playerTimeMs, preferredFormats)` 请求初始化数据和格式时间线，但不声明活动轨道；
- `YoutubeSabrRequest.playback(playerTimeMs, playbackRate, tracks)` 声明活动的音频轨和视频轨，以及它们在时间线上的已缓冲位置。

两者都接受额外的 `bufferByteBudget`。它是对服务器预读量的提示，按轨道计算：值越小，每批数据越小，但更频繁。它不是对响应的硬性限制，`0` 表示不改变服务器自己的策略。PipePipe 发送 `1`，这样到达的是接下来的几个分段，而不是占用内存的几分钟媒体（见 [`SabrMediaBridge.java`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/player/datasource/SabrMediaBridge.java)）。

每个请求必须至少包含一条轨道。它不能包含两条音频轨或两条视频轨，也不能把同一个 itag 同时用作音频和视频。轨道可以附带 `YoutubeSabrFormatTimeline` 和最后缓冲的序号。

`YoutubeSabrRequestHelper` 会更新 HTTP URL，加上 `alr=yes`、会话的 CPN 和 `rn=<requestNumber>`。`rn` 从零开始，每次请求都会替换。正文以 `application/x-protobuf` 发送，响应必须是 `application/vnd.yt-ump`。

## 顶层字段 {#top-level-fields}

| # | 传输类型 | 内容 | 何时写入 |
| --- | --- | --- | --- |
| 1 | message | `clientAbrState` | 每个请求 |
| 2 | message | 所选的 `formatId` | 包含播放状态时 |
| 3 | message | `bufferedRange` | 轨道有时间线和已缓冲序号时 |
| 4 | varint | 顶层的 `playerTimeMs` | 包含播放状态时 |
| 5 | bytes | 解码后的 `videoPlaybackUstreamerConfig` | 每个请求 |
| 16 | message | 首选音频 `formatId` | 存在音频格式时 |
| 17 | message | 首选视频 `formatId` | 存在视频格式时 |
| 19 | message | `streamerContext` | 每个请求 |

后续请求、播放位置不为零的请求，或带有已缓冲范围的请求，都会包含播放状态。因此，时间为零的准备请求就是最小的冷启动，它仍会带上 ustreamer 配置和首选格式。

`formatId` 是所选格式和首选格式共用的嵌套消息：字段 `1` 是 itag；字段 `2` 是 `lastModified`，为正数时写入；字段 `3` 是 `xtags`，非空时写入。

## `clientAbrState` {#clientabrstate}

当前编码器写入以下字段：

| # | 含义 |
| --- | --- |
| 18 / 19 | 视频宽度/高度，仅在包含播放状态时写入 |
| 21 | 视频分辨率；存在视频格式时至少为 360 |
| 23 | 后续请求中的带宽估计值，或根据当前比特率得出的估计值 |
| 28 | `playerTimeMs` |
| 34 | 可见性（`1`） |
| 35 | 播放速度，默认为 `1.0` |
| 40 | 启用的轨道模式（`1` 仅音频，`2` 仅视频，`0` 两者都有且省略不写） |
| 46 | 所选音频格式为 DRC 时，启用 DRC |
| 69 | 所选音轨的 id（如果有） |
| 74 | 音频预读提示，`bufferByteBudget` 为正数时写入 |
| 75 | 视频预读提示，`bufferByteBudget` 为正数时写入 |

`streamerContext` 中嵌套的客户端信息标明 MWEB（客户端 id `2`）、客户端版本，以及辅助类使用的 `en-US`/`US` 本地化设置。

## 已缓冲范围 {#buffered-ranges}

对于带有时间线的轨道，一旦 `bufferedThrough` 达到该时间线的第一个序号，辅助类就会写入一个范围，其中包含：

| 字段 | 值 |
| --- | --- |
| `formatId` | itag、last-modified 值和 xtags |
| `startTimeMs` | 第一个序号的开始时间，普通视频为 `0` |
| `durationMs` | 最后一个已缓冲序号的结束时间，减去上述开始时间 |
| `startSegmentIndex` / `endSegmentIndex` | 时间线的第一个序号（普通视频为 `1`）/ 限定范围内的已缓冲序号 |
| 时间范围的 timescale | `1000` |

`YoutubeSabrFormatTimeline` 由 MP4 或 WebM 分段索引解析器根据初始化字节构建。它把序号映射到开始和结束时间，也能把请求的时间映射回第一个结束时间晚于它的分段。

已结束的直播没有这样的索引。它的时间线来自直播元数据，可以从任意序号开始，见[媒体、分段与索引](./sabr-media#ended-livestreams)。它的播放时间会被提高到至少 1 毫秒，因为时间为零的请求看起来像冷启动，不会选择任何轨道。

## `streamerContext` {#streamercontext}

上下文包含客户端信息，并可能包含：

- 当前的 PO 令牌（字段 `2`）；
- 来自 `NEXT_REQUEST_POLICY` 的播放 Cookie（字段 `3`）；
- 有效的不透明 SABR 上下文值（字段 `5`）；
- 当前未发送的上下文类型（字段 `6`）。

诊断摘要从不输出令牌和 Cookie 的内容。

## 传输格式 {#wire-format}

`SabrProto` 是请求和响应共用的小型 protobuf 读写器。它支持 varint、fixed32、fixed64 和带长度前缀的字段。嵌套消息是带长度前缀的字节数组；字段标签为 `(fieldNumber << 3) | wireType`。无效的字段编号、不支持的传输类型、截断的输入和过大的长度都会抛出 `SabrProtocolException`。

下一页：[UMP 与解码](./sabr-decoding)。

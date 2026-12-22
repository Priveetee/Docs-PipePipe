# 媒体、分段与索引

属于[提取器中的 SABR](./sabr)。SABR 响应以独立的 UMP 部分承载媒体。提取器用一个字节的头部 id 把它们关联起来，验证长度，必要时解压，然后提供完整的 `SabrMediaSegment` 对象。

## 媒体部分 {#media-parts}

- **`MEDIA_HEADER`（20）** 携带 `SabrMediaHeader`，并开启一个分段。
- **`MEDIA`（21）** 以头部 id 字节开头，其余字节追加到该分段。
- **`MEDIA_END`（22）** 以头部 id 字节开头，并关闭该分段。

音频和视频可以自由交错，因为每个已开启的头部都有自己的累加器。

### `SabrMediaHeader` {#sabrmediaheader}

当前解码器读取以下字段：

| # | 字段 |
| ---: | --- |
| 1 | 头部 id |
| 2 | 视频 id |
| 3–5 | itag、last-modified 值、xtags |
| 6 | 起始字节位置 |
| 7 | 压缩方式（`0` 无，`1` gzip，`2` brotli） |
| 8 | 初始化分段标记 |
| 9 | 序号 |
| 10 | 比特率，单位为比特每秒 |
| 11–12 | 开始时间和时长，单位为毫秒 |
| 13 | 嵌套的后备 `FormatId` |
| 14 | 预期的传输内容长度 |
| 15 | 嵌套的时间范围（刻度和 timescale） |
| 16 | 序号的 last-modified 值 |

缺少毫秒值，而嵌套时间范围的 timescale 为正数时，解码器按 `ticks * 1000 / timescale` 计算。

## 组装与解压 {#assembly-and-decompression}

`SabrMediaSegmentCollector.collect(response)` 重放已缓存的响应。流式路径使用 `Incremental`，它在各部分到达时接收它们，并在 `onMediaEnd` 时输出分段。头部未知或已关闭的媒体会被丢弃；没有 `MEDIA_END` 的头部不会输出分段。

解压之前，收集器会把 `contentLength` 与实际传输收到的字节数进行比对，然后根据头部使用 gzip 或 brotli。不支持的算法、溢出、内容截断和解压失败，都会报告为协议错误或可恢复的错误。

`SabrMediaSegment` 可以把解压后的字节保存在内存中，也可以使用临时文件。对于较大的未压缩分段，增量收集器可以提供一个以文件为后端、可逐步读取的分段；调用方应使用 `openStream()`，而不是用 `getData()` 把它复制回内存。

## 初始化与分段时间线 {#initialization-and-segment-timelines}

`FORMAT_INITIALIZATION_METADATA`（部分 42）描述某个格式的初始化范围和索引范围。客户端用 `YoutubeSabrRequestHelper.fetchInitializationData(...)` 获取初始化范围，再用 `YoutubeSabrFormatTimeline.parse(...)` 解析这些字节：

- `SabrMp4SegmentIndexParser` 读取 ISO-BMFF 的 `sidx` box，并把每个子分段的时长换算成毫秒；
- `SabrWebmSegmentIndexParser` 读取 Matroska/EBML 的 `Cues`，并根据下一个 cue 或格式的总时长推算每个分段的时长。

`SabrSegmentIndex` 是一个从 1 开始编号的条目列表，每个条目包含序号、开始时间、时长和计算得出的结束时间。`YoutubeSabrFormatTimeline` 把序号映射到它的时间范围，并把请求的时间映射到第一个结束时间晚于它的分段。

### 已结束的直播 {#ended-livestreams}

已结束的直播既没有 `sidx` box，也没有 `Cues`。时间线由 `YoutubeSabrFormatTimeline.fromLiveMetadata(session, format)` 构建；在会话得知可跳转的窗口之前，它返回 `null`。时间线从 `getStartSequence()` 开始，这个值很少是 `1`，并且每个序号的时长都相同。

它也没有单独的初始化分段：每个分段都以自己的 `ftyp` 和 `moov` box 开头。`SabrSelfInitializingSegment.initializationEnd(data)` 会找出它们的结束位置，让客户端只保留一次作为初始化数据，并从之后的分段中去掉。

当前的提取器不再包含以前的 `SabrSegmentRequest` 和 `YoutubeSabrStreamState` 类。选择分段和已缓冲范围策略，由构建 `YoutubeSabrRequest` 的调用方负责。

下一页：[会话驱动](./sabr-session)。

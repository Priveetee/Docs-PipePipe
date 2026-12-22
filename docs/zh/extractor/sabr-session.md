# 会话驱动

属于[提取器中的 SABR](./sabr)。`YoutubeSabrSession` 掌管一连串 SABR 事务的状态。它不实现客户端缓冲区，也不实现解码器；它发送请求，处理协议控制信息，并把完整的 `SabrMediaSegment` 对象交给调用方。

## 一个事务 {#one-transaction}

`requestOnce(request, consumer)` 执行一次请求，除非上一个响应要求调用方等待。需要等待时，它返回一个被推迟的 `RequestResult`，不发送任何 HTTP 请求。否则，它会：

1. 记录一条有长度上限的诊断事件，并通过 `YoutubeSabrRequestHelper` 发送编码后的请求。
2. 通过 `SabrStreamingResponseReader` 以流的方式读取 UMP 正文；完整的分段在 `MEDIA_END` 时交给 `consumer`。
3. 要求响应类型为 `application/vnd.yt-ump`，记录响应耗时和字节计数，并在读取响应之后增加请求编号。
4. 处理策略、上下文更新、直播元数据和重定向。
5. 返回完整分段的数量、服务器要求的退避时间，以及响应的保护状态（`getProtectionStatus()`，响应未携带时为 `-1`）。

请求编号从零开始。只有使用 HTTPS，并且仍在 `googlevideo.com` 或其子域名上的重定向才会被接受。带有媒体的响应会重置重定向计数器。

当无法连接当前的 `googlevideo.com` 主机时（DNS 失败、连接被拒绝），会话会先尝试 URL 的 `mn` 参数中列出的其他节点，然后才放弃。由于没有收到响应，请求编号保持不变。

## 有次数限制的恢复 {#bounded-recovery}

目前的实现有意把这些限制放在会话中：

| 限制 | 值 | 效果 |
| --- | ---: | --- |
| 单个会话中的重定向 | 3 | 拒绝第四次重定向。 |
| 连续的不完整媒体响应 | 3 | 长度不符或缺少媒体结束部分时先重试，然后失败。 |
| 连续的“等待认证且没有媒体”的响应 | 3 | 认证一直处于等待状态时，以 `SabrAttestationException` 失败。 |
| 期间没有收到媒体的播放器重新加载 | 2 | 再次收到 `RELOAD_PLAYER_RESPONSE` 时，以 `SabrReloadException` 失败。 |
| 服务器要求的退避时间 | 30,000 毫秒 | 拒绝 `NEXT_REQUEST_POLICY` 中更长的退避时间。 |

`SabrRecoverableException` 用于可以重试的情况：流式媒体不完整和临时文件的 I/O 错误。协议错误、无效的重定向、明确的 SABR 错误和认证要求，都不会被悄悄忽略。

控制部分 `RELOAD_PLAYER_RESPONSE` 表示流 URL、ustreamer 配置和 PO 令牌都已失效。会话会向通过 `setInfoReloader()` 设置的 [`SabrInfoReloader`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/60fbf00ea3e4bad4570b1788195008f73d46d0e6/extractor/src/main/java/org/schabi/newpipe/extractor/services/youtube/sabr/SabrInfoReloader.java) 请求新的 `YoutubeSabrInfo`，替换旧的，并从同一位置继续。在应用中，播放和下载都由 [`SabrPlayerReloader.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/youtube/SabrPlayerReloader.kt) 完成这项工作。如果没有设置 reloader，或者它失败了，调用方会收到 `SabrReloadException`。

## Cookie、上下文与保护 {#cookies-contexts-and-protection}

`NEXT_REQUEST_POLICY` 可以携带播放 Cookie 和延迟时间。会话会保留该 Cookie，并把它放入后续的 `streamerContext` 消息。SABR 上下文更新按类型保存；上下文发送策略会启用、停止或丢弃某些类型，因此只回传有效的值。

当服务器报告流保护状态 `2`（等待认证）时，会话会记录它，并容忍有限次数的无媒体响应。状态 `3` 会作为“需要认证”的错误提供给调用方。调用方可以用 `setPoToken` 提供绑定到内容的 PO 令牌；会话保存一份副本，由请求辅助类放入 streamer context。令牌的生成始终在提取器之外进行。

`resetProtocolState()` 会丢弃播放 Cookie、上下文和重定向后的主机，但保留播放位置和令牌。之后的请求看起来就像新会话的第一个请求，这正是令牌被拒绝之后调用方所需要的。

## 直播元数据与诊断 {#live-metadata-and-diagnostics}

`LIVE_METADATA` 会更新 `isLive`、直播最新位置的序号和时间戳，以及直播结束后的 DVR 标记。这些值可以通过 `isLive()`、`getLiveHeadSequenceNumber()`、`getLiveHeadTimeMs()` 和 `isPostLiveDvr()` 读取。

它还携带观众可以跳转的窗口（`getLiveSeekableStartTimeMs()`、`getLiveSeekableEndTimeMs()`）。结合格式元数据，会话会把该窗口换算成某个格式的序号：`getLiveStartSegmentNumber(format)`、`getLiveEndSegmentNumber(format)` 和 `getLiveSegmentDurationMs(format)`。

诊断信息有大小上限，详细的跟踪需要主动开启。`getDiagnosticTrace()` 返回最近事件的字符串；`getMemoryDiagnosticSummary()` 和 `getTraceSnapshot()` 提供响应、UMP 部分、媒体和分段的计数，不会输出令牌或 Cookie 的字节。

下一页：[控制部分参考](./sabr-control-parts)。

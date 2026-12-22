# 启动会话

属于[提取器中的 SABR](./sabr)。目前的 PipePipeExtractor 把播放器响应的解析与媒体会话的驱动分开处理。当前源码中没有独立的 `YoutubeSabrProbe`，也没有客户端配置枚举。

## 从播放器响应到 `YoutubeSabrInfo` {#from-the-player-response-to-youtubesabrinfo}

获取所选的 **MWEB** 播放器响应之后，入口是 `YoutubeStreamExtractor.buildSabrInfoFromPlayerResponse(...)`。它构建不可变的 `YoutubeSabrInfo` 对象，供 `YoutubeSabrSession` 使用：

1. 读取 `streamingData`。缺少它的响应会作为 SABR 协议错误被拒绝。
2. 读取 `serverAbrStreamingUrl`、`videoPlaybackUstreamerConfig`、访客数据和 `adaptiveFormats`。
3. 从自适应格式的 URL 和 SABR 端点中收集签名和 `n` 参数。只要存在，`YoutubeJavaScriptPlayerManager` 就会执行一次批量反混淆，并把得到的值放回 URL 中。
4. 把自适应格式转换为 `YoutubeSabrInfo.Format`，并在调用方提供时保留可选的播放器 PO 令牌。

`YoutubeSabrInfo` 包含视频 id、CPN、客户端版本、访客数据、处理后的 SABR 端点、ustreamer 配置、可选的 PO 令牌和格式列表，并通过 `isPostLive()` 说明视频是否为已结束的直播。每个格式保留解析后的 `ItagItem`、MIME 类型、编解码器相关的元数据、音轨标识、DRC 标记、初始化 URL 或范围，以及大致时长。这个类刻意不暴露任何 HTTP 或解码器状态。

## 创建请求 {#creating-requests}

这样创建会话：

```java
YoutubeSabrSession session = new YoutubeSabrSession(info);
```

可以指定一个临时目录，让较大的未压缩媒体分段在磁盘上组装。调用方用 `YoutubeSabrRequest` 创建不可变的请求：

```java
YoutubeSabrRequest preparation = YoutubeSabrRequest.preparation(
    playerTimeMs, preferredFormats);
YoutubeSabrRequest playback = YoutubeSabrRequest.playback(
    playerTimeMs, playbackRate, tracks);
```

`preparation` 请求格式的时间线，但不声明所选轨道。`playback` 声明一条音频轨、一条视频轨，或只声明其中之一，并可以为每条轨道附带 `YoutubeSabrFormatTimeline` 和最后缓冲的序号。一个请求不能包含两条音频轨或两条视频轨，也不能把同一个 itag 同时用作音频和视频。

## 发送请求 {#sending-a-request}

`YoutubeSabrSession.requestOnce(request, consumer)` 最多执行一次 HTTP 事务。它返回完成的媒体分段数量、服务器要求的退避时间，以及这次调用是否因为之前的退避仍在生效而被推迟。只有在读取响应之后，会话才会增加请求编号。接下来，`YoutubeSabrRequestHelper` 会：

- 在 SABR 端点上添加 `alr=yes`、`cpn` 和从零开始的请求编号；
- 把请求编码为 `VideoPlaybackAbrRequest`；
- 发送 MWEB 的 User-Agent 和本地化设置；
- 要求响应类型为 `application/vnd.yt-ump`；
- 通过 `SabrStreamingResponseReader` 以流的方式读取 UMP 部分，因此较大的媒体数据不需要缓存整个 HTTP 正文；
- 返回 `YoutubeSabrResponse`，其中包含控制信息摘要、媒体统计和完整的 `SabrMediaSegment` 对象。

一旦 `MEDIA_END` 部分让某个分段完整，consumer 就会立即收到它。使用临时目录时，可以通过 `SabrMediaSegment.openStream()` 从文件读取较大的分段（也可以在文件仍在写入时逐步读取）。

## 保留哪些状态 {#what-state-is-carried-forward}

`YoutubeSabrSession` 在多次调用之间只保留协议状态：请求编号、当前重定向后的 SABR URL、播放 Cookie、有效的 SABR 上下文、PO 令牌、带宽估计、直播元数据，以及有上限的诊断计数器。`NEXT_REQUEST_POLICY` 可以更新 Cookie 和退避时间。上下文更新和上下文发送策略决定后续请求中要回传哪些不透明的上下文值。

会话在接受重定向之前会先验证：必须使用 HTTPS，并且仍在 `googlevideo.com` 或其子域名上。带有媒体的响应会重置重定向计数器，格式错误或不完整的媒体则会被归类，以便进行有次数限制的恢复。

下一页：[请求](./sabr-request)。

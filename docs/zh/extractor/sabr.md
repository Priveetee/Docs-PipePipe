# 提取器中的 SABR

SABR 是 YouTube 基于会话的传输协议。协议本身、它的由来、UMP、BotGuard 和认证，都在 [SABR 指南](/zh/developer-guide/introduction)中介绍。本页梳理 PipePipeExtractor 中当前的 `services/youtube/sabr` 包，并说明提取、请求、解码和媒体组装之间的边界。

## 它处在什么位置 {#where-it-sits}

SABR 流只在 **MWEB** 路径上构建。当所选端点是 `mweb`、内容不是正在进行的直播，并且播放器响应带有 SABR 流 URL 时，`ensureStreamsAreCached()` 会调用 `buildSabrStreams()`。因此，已结束的直播也使用 SABR：会话承载整段录像，而不需要一份包含数千个分段的清单。其他所有组合都提取直接格式，所以把端点切换到 VisionOS 并不是在解决 SABR 问题：它只是离开 SABR 路径，改走 YouTube 正在淘汰的旧传输方式。

满足这些条件时，`YoutubeStreamExtractor.buildSabrStreams()` 会以 `DeliveryMethod.SABR` 提供这些格式。各个格式没有自己的媒体 URL。流以共同的 `serverAbrStreamingUrl` 作为参照，由客户端选择格式，并用 `YoutubeSabrRequest` 驱动会话。

目前的分工如下：

- `YoutubeStreamExtractor` 解析 `streamingData`，一次性批量处理 JavaScript 的 `n` 和签名参数，并创建 `YoutubeSabrInfo` 和 SABR 流元数据；
- `YoutubeSabrSession` 和 `YoutubeSabrRequestHelper` 编码并发送每个事务，处理重定向和策略，跟踪 Cookie、上下文和直播元数据，并执行有次数限制的恢复；
- `SabrStreamingResponseReader` 和 `SabrMediaSegmentCollector` 解码 UMP 封装，组装完整的媒体分段；对于较大的未压缩分段，可以选择使用临时文件；
- 应用层使用完整的分段，并在 YouTube 要求时提供 PO 令牌。提取器不生成该令牌，也不渲染媒体。

在 PipePipeClient 中，`SabrSessionHelper` 验证提取器的元数据并创建会话，`SabrMediaBridge` 把 ExoPlayer 对分段的需求转换为准备请求或播放请求，`SabrRequestCoordinator` 则依次处理重试、退避和认证恢复。下载由 `SabrDownloader` 使用同一个提取器会话完成，然后把收集到的音频和视频文件重新混流。本地 DOM 提供者负责提供 PO 令牌，它并不是另一套 SABR 实现。

## 建议的阅读顺序 {#read-in-this-order}

1. **[启动会话](./sabr-probe)**：解析播放器响应、`YoutubeSabrInfo`、创建请求，以及在多次调用之间保留的状态。
2. **[请求](./sabr-request)**：`VideoPlaybackAbrRequest`、首选格式和所选格式、已缓冲范围，以及 protobuf 传输格式。
3. **[UMP 与解码](./sabr-decoding)**：分帧、部分的标识符，以及解码器生成的 `YoutubeSabrResponse`。
4. **[媒体、分段与索引](./sabr-media)**：头部、压缩的数据、分段组装和初始化时间线。
5. **[会话驱动](./sabr-session)**：单个事务的语义、重定向、退避、认证和恢复次数限制。
6. **[控制部分参考](./sabr-control-parts)**：`SabrResponseDecoder` 目前能识别的传输层控制部分。

## 当前的类 {#current-class-map}

| 领域 | 当前的类 |
| --- | --- |
| 播放器响应 | `YoutubeStreamExtractor`、`YoutubeSabrInfo`、`YoutubeSabrInfo.Format` |
| 会话和请求 | `YoutubeSabrSession`、`YoutubeSabrRequest`、`YoutubeSabrRequest.Track`、`YoutubeSabrRequestHelper`、`SabrInfoReloader` |
| 响应和 UMP | `YoutubeSabrResponse`、`SabrResponseDecoder`、`SabrStreamingResponseReader`、`UmpReader`、`SabrProto` |
| 媒体组装 | `SabrMediaSegment`、`SabrSelfInitializingSegment`、`SabrMediaSegmentCollector`、`SabrMediaHeader`、`SabrFormatInitializationMetadata` |
| 时间线 | `YoutubeSabrFormatTimeline`、`SabrSegmentIndex`、`SabrMp4SegmentIndexParser`、`SabrWebmSegmentIndexParser` |
| 诊断 | `YoutubeSabrSessionDiagnostics`、`YoutubeSabrSession.TraceSnapshot` |
| 错误 | `SabrProtocolException`、`SabrRecoverableException`、`SabrAttestationException`、`SabrReloadException` |

这里特意只列出当前 PipePipeExtractor 源码中存在的类。旧文档提到的 probe、profile 和流状态类已不在这个包中。

## 边界 {#the-boundary}

提取器知道如何描述和驱动 SABR 事务，但不会把响应变成解码后的音频或视频。关于协议的请求和响应结构、BotGuard 和认证，请继续阅读 [SABR 指南](/zh/developer-guide/introduction)。

# 控制部分参考

属于[提取器中的 SABR](./sabr)。服务器可以在媒体部分之间插入控制部分。`SabrResponseDecoder` 识别它们的数字 id，并保存 `YoutubeSabrSession` 所需的字段，或一份有大小上限的结构摘要。当前源码没有为每种控制部分定义单独的 Java 类。

## 节奏与保护 {#pacing-and-protection}

### `NEXT_REQUEST_POLICY`，id 35 {#next-request-policy-—-id-35}

解码器保留原始策略，并把字段 `4` 读取为要求的退避时间（毫秒）。`YoutubeSabrSession` 还会把字段 `7` 读取为播放 Cookie。超过 30,000 毫秒的退避时间会被拒绝；有效的延迟会推迟下一次 `requestOnce` 调用，期间不发送 HTTP 请求。

### `STREAM_PROTECTION_STATUS`，id 58 {#stream-protection-status-—-id-58}

| # | 字段 |
| --- | --- |
| 1 | 原始的保护状态 |
| 2 | 服务器提供的最大重试次数 |

状态刻意保留为原始整数。状态 `2` 表示等待认证，状态 `3` 表示需要认证。调用方可以用 `YoutubeSabrSession.setPoToken(...)` 设置绑定到内容的 PO 令牌。

## 导航与播放器状态 {#navigation-and-player-state}

### `SABR_REDIRECT`，id 43 {#sabr-redirect-—-id-43}

字段 `1` 是替换用的流 URL。会话只接受 `googlevideo.com` 或其子域名上的 HTTPS URL，并把每个会话的重定向次数限制为三次。

### `SABR_SEEK`，id 45 {#sabr-seek-—-id-45}

该部分以结构摘要的形式保留。当前的提取器不会自行执行由服务器发起的跳转，由应用决定如何重新构建 `YoutubeSabrRequest`。

### `RELOAD_PLAYER_RESPONSE`，id 46 {#reload-player-response-—-id-46}

解码器会设置 `reloadRequested`，并保留重新加载令牌。`YoutubeSabrSession` 把该令牌交给已设置的 `SabrInfoReloader`，并用新的 `YoutubeSabrInfo` 继续，否则抛出 `SabrReloadException`；请看[会话驱动](./sabr-session#bounded-recovery)。

### `PLAYBACK_START_POLICY`，id 47 {#playback-start-policy-—-id-47}

以结构摘要的形式保留。它不会直接改变提取器 `requestOnce` 的结果。

## 上下文与直播元数据 {#context-and-live-metadata}

### `SABR_CONTEXT_UPDATE`，id 57 {#sabr-context-update-—-id-57}

会话解析它需要的字段：

| # | 字段 |
| --- | --- |
| 1 | 上下文类型 |
| 3 | 不透明的值（字节） |
| 4 | 默认发送 |
| 5 | 写入策略 |

这些值按类型保存。`SABR_CONTEXT_SENDING_POLICY`（id 59）通过字段 `1`、`2` 和 `3` 添加、移除或丢弃类型；有效的值会在之后的 `streamerContext` 消息中回传。

### `LIVE_METADATA`，id 31 {#live-metadata-—-id-31}

会话目前使用：

| # | 含义 |
| --- | --- |
| 3 | 直播最新位置的序号 |
| 4 | 直播最新位置的时间，单位为毫秒 |
| 8 | 直播结束后的 DVR 标记 |
| 12 / 13 | 可跳转窗口的起点，刻度 / timescale |
| 14 / 15 | 可跳转窗口的终点，刻度 / timescale |

收到该部分后，会话就被标记为直播。这些值可以通过 `isLive()`、`getLiveHeadSequenceNumber()`、`getLiveHeadTimeMs()`、`isPostLiveDvr()`、`getLiveSeekableStartTimeMs()` 和 `getLiveSeekableEndTimeMs()` 读取。

## 格式与媒体控制 {#format-and-media-controls}

- `FORMAT_INITIALIZATION_METADATA`（id 42）会解码为 `SabrFormatInitializationMetadata`，并提供初始化范围和索引范围；
- `MEDIA_HEADER`、`MEDIA` 和 `MEDIA_END`（id 20–22）由 `SabrMediaSegmentCollector` 组装，见[媒体、分段与索引](./sabr-media)；
- `FORMAT_SELECTION_CONFIG`（37）、`SELECTABLE_FORMATS`（51）、onesie 部分（10–12）、请求控制（52–56）、缓存和带宽提示（48–50、60–66），以及 `SNACKBAR_MESSAGE`（67），目前只生成用于诊断的摘要。

### `SABR_ERROR`，id 44 {#sabr-error-—-id-44}

字段 `1`（字符串类型）和 `2`（数字代码）会写入响应摘要，并使会话抛出协议错误。

未知或格式错误的部分会作为有上限的诊断信息保留。这样，同一响应中的有效媒体仍能继续进行完整性检查。

返回[概览](./sabr)。

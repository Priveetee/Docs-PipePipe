# UMP 与解码

属于[提取器中的 SABR](./sabr)。YouTube 用 UMP（Ultra-Minimal Playback）封装 SABR 响应。UMP 帧不是 protobuf；大多数控制部分的内容是 protobuf，由 `SabrResponseDecoder` 解码或生成摘要。

## UMP 分帧 {#ump-framing}

`UmpReader` 读取一连串的部分：

```text
[type: UMP-varint][size: UMP-varint][payload: size bytes] ...
```

`readPayloadsUntil(InputStream, consumer)` 每次从网络读取一个部分。`readAll(byte[])` 解析已缓存的正文，适合较小的响应和测试。在部分的边界处正常遇到 EOF，表示流已结束；头部或内容被截断则会抛出 `SabrProtocolException`。

UMP 的 varint 由第一个字节的高位决定长度：

| 第一个字节 | 总字节数 | 值 |
| --- | ---: | --- |
| `0x00–0x7F` | 1 | 字节本身的值 |
| `0x80–0xBF` | 2 | `(b0 & 0x3f) + 64·b1` |
| `0xC0–0xDF` | 3 | `(b0 & 0x1f) + 32·(b1 + 256·b2)` |
| `0xE0–0xEF` | 4 | `(b0 & 0x0f) + 16·(b1 + 256·(b2 + 256·b3))` |
| `0xF0–0xFF` | 5 | 后面四个字节，小端序 |

`UmpReader.UmpPart` 提供类型、大小和内容。公开的数据访问会返回副本；流式解码器在内部直接使用原始数组，以避免复制较大的媒体部分。

## 部分的标识符 {#part-identifiers}

`SabrResponseDecoder` 能识别以下标识符。复杂的控制消息以摘要或原始字节的形式保存在 `YoutubeSabrResponse` 中，并没有为每种部分建立单独的 Java 类。

| ID | 常量 | 目前的处理 |
| ---: | --- | --- |
| 10–12 | `ONESIE_*` | 通用摘要 |
| 20 | `MEDIA_HEADER` | 解码为 `SabrMediaHeader` |
| 21 | `MEDIA` | 按头部 id 统计字节数 |
| 22 | `MEDIA_END` | 关闭一个头部 id |
| 30–34 | 配置和直播提示 | 通用摘要 |
| 35 | `NEXT_REQUEST_POLICY` | 保留原始策略，并读取字段 4 中的退避时间 |
| 36–38 | ustreamer 元数据 | 通用摘要 |
| 42 | `FORMAT_INITIALIZATION_METADATA` | 解码生成的元数据 |
| 43 | `SABR_REDIRECT` | 保留重定向 URL |
| 44 | `SABR_ERROR` | 解码类型和代码的摘要 |
| 45 | `SABR_SEEK` | 通用摘要 |
| 46 | `RELOAD_PLAYER_RESPONSE` | 设置 `reloadRequested` |
| 47–51 | 播放和格式控制 | 通用摘要 |
| 52–56 | 请求控制 | 通用摘要 |
| 57 | `SABR_CONTEXT_UPDATE` | 保留原始的上下文更新 |
| 58 | `STREAM_PROTECTION_STATUS` | 解码状态和最大重试次数 |
| 59–65 | 上下文、缓存和连接控制 | 保留摘要；65 是预热 |
| 66–67 | 调试和 snackbar | 通用摘要 |

未知的标识符会记录在有上限的诊断摘要中。格式错误的控制部分会作为有上限的诊断信息保留，因此同一响应中的有效媒体不会被丢弃。

## 解码路径 {#the-decode-paths}

`SabrResponseDecoder.decode(byte[])` 先解析所有部分，再逐一分发。应用的正常路径使用 `SabrStreamingResponseReader.read(InputStream, consumer, startConsumer, spool)`：它把控制部分留在内存中，并把 `MEDIA_HEADER`、`MEDIA` 和 `MEDIA_END` 直接交给 `SabrMediaSegmentCollector.Incremental`。完整的分段在 `MEDIA_END` 到达时立即交付，因此较大的 4K 正文不必一直留在堆内存中。

两条路径都按头部 id 统计媒体字节数。随后，`YoutubeSabrResponse.getIntegrityIssues()` 会检查重复的头部、缺失的媒体、长度不符、缺少结束标记、没有头部的媒体，以及没有头部的结束标记。会话只对被归类为媒体不完整的情况重试，并且有次数限制。

## 解码后的响应 {#the-decoded-response}

`YoutubeSabrResponse` 提供 HTTP 响应代码和内容类型、UMP 部分、完整的分段、初始化元数据、直播元数据、上下文更新、重定向/错误/重新加载标记、保护状态、退避时间、字节计数器，以及有上限的摘要。`summarizeForDiagnostics()` 只报告结构和大小，不包含 PO 令牌或 Cookie 的内容。

下一页：[媒体、分段与索引](./sabr-media)。

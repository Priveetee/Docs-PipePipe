# 流与传输

`extractStreams` 生成播放器所使用的格式。结果不是一个列表，而是三个；每一项都既说明媒体*是什么*，也说明*如何*获取它。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/streams-and-delivery.svg-->
</div>

## 三个列表，而不是一个 {#three-lists-not-one}

`StreamInfo` 把可播放的媒体放在三个独立的列表中，另外还有字幕：

```java
List<VideoStream>     videoStreams;      // muxed: video + audio together
List<AudioStream>     audioStreams;      // audio only
List<VideoStream>     videoOnlyStreams;  // video with no audio track
List<SubtitlesStream> subtitles;
```

这种拆分正是关键所在。渐进式格式只有一条混流轨，即 `videoStreams`。自适应播放则把 `videoOnlyStreams` 中的一个流与 `audioStreams` 中的一个流配对，让播放器根据带宽分别选择。提取器把三者都提供出来，由播放器自行组合，而不是替它做决定。

## `Stream` 是什么 {#what-a-stream-is}

三者都继承 `Stream`（它是 `Serializable`）。一个 `Stream` 回答两个问题。

**媒体是什么：**

- `getFormat()` 返回 `MediaFormat`（容器和编解码器，附带 MIME 类型和文件后缀）；`getFormatId()` 返回原始 id。
- `AudioStream` 增加了 `averageBitrate`、音轨的 id / 名称 / 语言，以及底层的 itag（`ItagItem`）。
- `VideoStream` 增加了 `resolution`、`fps`、宽度和高度，以及 `isVideoOnly`。

**如何获取它：**

- `getDeliveryMethod()` 返回 `DeliveryMethod`。
- `getContent()` 配合 `isUrl()`：根据传输方式，内容要么是直接的 URL（`isUrl == true`），要么是内联的清单文本（`isUrl == false`）；通过 URL 提供清单的情况由 `getManifestUrl()` 负责。

流的比较依据是传输方式和 id，而不是 URL（`equalStats` / `equals`）。媒体 URL 有效期很短且带有签名，不适合作为标识。

## `DeliveryMethod` {#deliverymethod}

```java
enum DeliveryMethod { PROGRESSIVE_HTTP, DASH, HLS, SS, TORRENT, SABR }
```

- **`PROGRESSIVE_HTTP`**：普通的媒体 URL，通过字节范围 GET 请求获取，是最简单的情况。
- **`DASH` / `HLS` / `SS`**：自适应清单（URL 或内联文本），由播放器据此选择分段。
- **`SABR`**：YouTube 的会话协议。没有普通 URL，也没有静态清单：客户端打开一个会话，并在整个播放期间持续与服务器通信。
- **`TORRENT`** 只是为了完整性而存在，YouTube 的路径不使用它。

## 与 SABR 的衔接 {#where-this-meets-sabr}

除 SABR 之外，所有传输方式最终都会给播放器一个 URL 或一份清单，之后由 ExoPlayer 接手。SABR 是例外。SABR 流不是一次下载就结束的东西，而是一场需要维持的对话：请求、UMP 响应、分段、后续请求，其中受保护的媒体还需要通过认证。

`SABR` 只出现在 MWEB 端点上，用于普通视频和已结束的直播，因此高级设置中所选的端点决定了这种传输方式是否可用。正在进行的直播在所有端点上都使用 HLS。确切条件见[提取器中的 SABR](./sabr)。

提取器提供 `SABR` 流的元数据，也提供 `YoutubeSabrSession` 驱动，用来把请求变成完整的分段。ExoPlayer 桥接层、缓冲策略和令牌提供者仍由应用负责；完整的协议说明见 [SABR 指南](/zh/developer-guide/introduction)。

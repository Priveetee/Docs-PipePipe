# 深入 YouTube 服务

YouTube 是规模最大、变化最频繁的服务，也是最可能让你需要阅读代码的服务。这里是它的地图。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/youtube-service.svg-->
</div>

## InnerTube 客户端 {#innertube-clients}

这里没有使用公开的 YouTube API。提取器使用 **InnerTube**，即 YouTube 自己的内部 RPC，并发送官方客户端应有的上下文。上下文包含客户端名称和版本、平台或设备信息、语言地区，以及所调用的端点。

播放器路径在 `YoutubeStreamExtractor` 中选择：

```java
fetchConfiguredJsonPlayer(...)     // VisionOS or TV (Samsung), signed out
fetchMwebJsonPlayer(...)           // MWEB: SABR for videos and ended livestreams
fetchMwebHlsManifest(...)          // MWEB live manifest for TV (Samsung)
fetchAndroidReelMuxedFormats(...)  // fallback used only with VisionOS
```

| 应用中的端点 | 内部值 | 未登录 | 已登录 | 普通视频 | 已结束的直播 | 直播 |
| --- | --- | --- | --- | --- | --- | --- |
| **VisionOS** | `visionos` | 默认 | 否 | 直接 URL | HLS | HLS |
| **MWEB (SABR)** | `mweb` | 是 | 唯一选项 | SABR | SABR | HLS |
| **TV (Samsung)** | `tv_samsung` | 是 | 否 | 直接 URL | HLS | HLS，通过 MWEB |

### VisionOS 正在被淘汰 {#the-visionos-wind-down}

**VisionOS** 是未登录时的默认选项。没有保存 Cookie 时，Android 客户端选择它；存在会话时，则选择 **MWEB (SABR)**（PipePipeClient 中的 `App.reconcileYoutubePlayerClient`）。很长一段时间里，它都是无需账户即可使用的路径，而 YouTube 现在正在淘汰它。

失败的是媒体请求，而不是提取请求。播放器响应仍能解析，也仍会列出格式，但后面的某个媒体块会返回 HTTP 403。在用户报告中，它表现为 `Source error`、`ERROR_CODE_IO_BAD_HTTP_STATUS`，播放通常在 0:59 左右停止。

解决办法是把**设置 > 高级 > YouTube提取端点**设为 **MWEB (SABR)**。MWEB 也是唯一会构建 SABR 流的路径，因此持续得到维护的正是它。但它并非没有代价：MWEB 需要能够访问 `googleapis.com` 和 `google.com` 来获取来源证明令牌，所以 DNS 过滤会以另一种方式让它失效。

代码中有一个值得注意的细节：`NewPipe.setYoutubePlayerClient()` 只接受 `mweb`、`visionos` 和 `tv_samsung`。任何其他值，包括旧版本遗留的偏好设置，都会退回到 `visionos`。

客户端的 id 和版本位于 `ClientsConstants` 和请求辅助类中。请求通过相应的 JSON 辅助方法 POST 到 `youtubei/v1/<endpoint>`（`player`、`next`、`browse`、`search`）。不同的客户端提供的流不同，遇到的障碍也不同，因此一次抓取往往会查询多个响应，再加以合并，使用的就是[提取流程](./extraction-flow)中介绍的并行 `CancellableCall`。

## 签名与 `n` 参数 {#signatures-and-the-n-parameter}

YouTube 用两种方式保护流的 URL：打乱的**签名**，以及用于限速的 **`n` 参数**，如果不对后者进行转换，播放速度就会受到严重限制。通常的解决办法是下载播放器的 `base.js`，并运行其中的 JavaScript。

这个分支的做法不同，这也是它与上游最大的差别。提取器中已经没有 JavaScript 引擎。`YoutubeApiDecoder` 分两步请求解码器：

1. **应用注册的本地解码器。** PipePipe 在启动时通过 `YoutubeApiDecoder.setLocalDecoder()` 注册 `WebViewJavaScriptDecoder`，它在 Android 的 WebView 中运行播放器代码。为了找到当前的播放器，它会读取一个 YouTube 网页；如果 YouTube 对该网页返回机器人检查，则改从解码 API 获取播放器元数据。因此，请求繁忙的 IP 地址会失去本地解码，但仍能播放。
2. **PipePipe 解码 API**，在没有注册本地解码器或本地解码器失败时使用。失败的本地解码器会被移除，缓存也会清空，之后的请求直接使用该 API：

```java
// fallback request, one value at a time
GET https://api.pipepipe.dev/decoder/decode?player=<playerId>&sig=<value>
GET https://api.pipepipe.dev/decoder/decode?player=<playerId>&n=<value>
```

`YoutubeJavaScriptPlayerManager` 是统一的入口（`getSignatureTimestamp`、`deobfuscateSignature`、`getUrlWithThrottlingParameterDeobfuscated`、`deobfuscateBatch`），并会缓存结果。考虑离线或自托管的场景时，请记住这两条路径：WebView 正常时，解密在设备上完成；否则就取决于能否访问该 API。

## `ItagItem`：从 itag 到格式 {#itagitem-itag-to-format}

YouTube 用一个整数 **itag** 标识每种格式。`ItagItem` 是对照表：一个静态列表，把 itag 映射到它的 `ItagType`（`AUDIO`、`VIDEO`、`VIDEO_ONLY`）、`MediaFormat`，以及分辨率/fps 或比特率。`getItag(id)` 用来查找某一项；流提取器用它填充编解码器、分辨率，以及 DASH 清单所需的初始化和索引字节范围。

## DASH 清单生成器 {#dash-manifest-creators}

有些 YouTube 格式并不附带现成的清单，因此 `dashmanifestcreators` 包会合成一份：

- **`YoutubeProgressiveDashManifestCreator`**：利用字节范围，把渐进式 URL 包装成 DASH。
- **`YoutubeOtfDashManifestCreator`**：OTF（“on the fly”）序列流，按 `sq=0`、`sq=1` 依次获取。
- **`YoutubePostLiveStreamDvrDashManifestCreator`**：已结束的直播（DVR）。

`DeliveryType`（`PROGRESSIVE`、`OTF`、`LIVE`）决定使用哪一种。

## SABR {#sabr}

最新的传输方式是 **SABR**，即 YouTube 的会话协议，它有自己的包（`services/youtube/sabr`，包括 `YoutubeSabrSession`、`YoutubeSabrRequest`、`YoutubeSabrRequestHelper`、`YoutubeSabrResponse`、`SabrResponseDecoder` 和 `UmpReader`）。当播放器响应中包含 SABR 流 URL 时，MWEB 对普通视频和已结束的直播使用它；正在进行的直播使用 HLS。流提取器提供 SABR 格式，会话驱动返回完整的媒体分段。专门的 [SABR 指南](/zh/developer-guide/introduction)从头到尾介绍了这个协议。

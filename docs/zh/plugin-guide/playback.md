# 链接、播放与继续播放

想象有人从搜索结果中打开一段录像，把它存入本地播放列表，一周后再次打开。这期间，网站可能已经给出过三个不同的媒体 URL。PipePipe 需要用一个稳定的链接来表示这段录像。

## 应该返回哪个 URL？ {#which-url-should-i-return}

**传入的 URL** 是 PipePipe 收到的链接，例如有人在浏览器的分享菜单中选择了 PipePipe。它可能是移动版链接、短链接，或指向某个时间点的链接。由插件判断它指的是什么。

以 `https://m.example.org/v/42?share=xyz&t=90` 为例。其中 `42` 标识这场演出，`share=xyz` 告诉网站访问来自哪里，`t=90` 要求从第二首歌开始。这几个值的作用各不相同：

- **为这次访问保留原始链接。** 如果支持带时间戳的链接，请从中读取开始时间，并通过 `getTimeStamp()` 返回 `90` 秒。
- **为录像返回唯一的标准页面 URL**，例如 `https://example.org/watch/42`，并在列表和详情中都使用它。指向第二首歌的链接和指向第一首歌的链接，在历史中应该是同一场演出。
- **在打开录像时才获取媒体地址。** 像 `https://cdn.example.org/file.mp4?expires=…` 这样的 URL 属于可播放的来源，下次访问时可能已经过期。

在其他网站上，录像 id 可能是查询参数，例如 `/watch?v=42`。在去除跟踪参数之前，请先保留标识录像的部分。

[流数据表](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamEntity.kt)以**服务 id 和 URL** 作为唯一键。即使提取器返回相同的 id，两个 URL 也可能产生两条记录。请继续识别旧版本保存的链接。如果服务由相互独立的实例组成，而两个服务器可能都有编号为 `42` 的录像，请把实例也作为标识的一部分。

PipePipe 会先检查流链接，然后才检查频道和播放列表。在直播网站上，如果 `/alice` 既是主播的页面，又是正在直播的房间，请决定分享链接应该打开哪一个，并给另一个目标一个不同且可识别的链接。回放需要自己的永久链接：打开上周的演出时，绝不能播放今晚的直播。

## 为什么继续播放会从头开始？ {#resume}

PipePipe 会保存播放进度。在继续播放之前，它会先检查这段录像是否已经看完。[播放器](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/player/PlayerHistoryController.kt)使用的是即将播放的条目的时长。[看完判定](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamStateEntity.java)要求**同时满足两个条件**：至少播放了四分之三，并且剩余时间不超过一分钟。

| 保存的位置 | 报告的时长 | 结果 |
| --- | --- | --- |
| 30 分钟 | 2 小时 | 从第 30 分钟继续。 |
| 119 分 30 秒 | 2 小时 | 视为已看完。 |
| 30 分钟 | 0 | 两个条件都成立，从头开始播放。 |

`StreamInfoItemExtractor.getDuration()` 提供列表条目的时长。搜索结果中的时长正确，并不代表详情页的 `StreamExtractor.getLength()` 也正确：该方法默认返回 `0`。请在两处都以**秒**为单位提供录像时长，回放和剪辑也不例外。没有预定结束时间的直播，时长为零是正常的。

## 应该提供哪些画质？ {#which-qualities-should-i-expose}

直播和录像都可能使用 HLS。内容类型取决于播放的是什么，传输方式取决于网站如何提供它。

| 网站提供的内容 | PipePipe 需要的内容 |
| --- | --- |
| 同时包含画面和声音的单个文件 | 一个完整的视频流，附上真实的格式和分辨率。 |
| 画面和声音分开 | 纯视频流以及兼容的音频流。如果把画面标记为完整的视频流，播放时可能没有声音。 |
| 多种语言的音频 | 相互独立的音轨，并在已知时附上语言和标识。两条音轨的比特率可能相同。 |
| HLS 或 DASH | 录像使用以清单为内容的流，直播使用清单 URL。请看[文件与清单](#manifests)。请检查录像能否跳转，以及直播能否跟上最新进度。 |

在为插件添加分辨率设置之前，请先把可用的选择都提供出来。应用的[画质选择器](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/util/VideoStreamSelector.java)只能从它收到的内容中选择。如果插件预先选定了一个 720p 文件，更改应用设置也无法找回 1080p。自适应清单中也可能包含多个版本，但不会在菜单中逐一列出。

### 文件与清单 {#manifests}

对于渐进式文件，播放器直接从一个 URL 读取媒体；每种画质一个文件，就可以对应每种画质一个选项。对于 HLS 或 DASH，播放器会先读取一份描述音视频轨或分段的清单。如果把第一个分段当作文件返回，就只能播放几秒钟。

清单放在哪里，取决于播放的是什么：

| 播放的内容 | 清单放在哪里 |
| --- | --- |
| 直播 | HLS 主播放列表用 `getHlsUrl()`，DASH 清单用 `getDashMpdUrl()`。 |
| 录像、回放或剪辑 | `getVideoStreams()` 中的一个流；如果只有音频，则放在 `getAudioStreams()` 中。 |

对于录像，请把清单 URL 和传输方式交给这个流：

```java
new VideoStream.Builder()
        .setId("hls")
        .setContent(manifestUrl, true)
        .setDeliveryMethod(DeliveryMethod.HLS)   // 或 DeliveryMethod.DASH
        .setIsVideoOnly(false)
        .setResolution("")                       // 清单包含多种分辨率时留空
        .build();
```

只有当流类型是直播时，[播放器](https://github.com/InfinityLoop1308/PipePipeClient/blob/994c63ddd3596e713557ba0db6caec796c705f24/app/src/main/java/org/schabi/newpipe/player/resolver/MediaSourceBuilder.kt#L121-L133)才会读取 `getHlsUrl()` 和 `getDashMpdUrl()`。如果录像没有提供其他内容，页面会正常打开，但播放会立即停止，只剩黑屏。

### 字幕 {#subtitles}

PipePipe 从 `getSubtitlesDefault()` 读取可用的字幕。请为每条字幕提供语言、真实格式（例如 WebVTT）和来源，并标明哪些是自动生成的。如果网站同时提供英语字幕和自动生成的英语字幕，把两者分开，人们才能选择。已经烧录在画面中的文字，无法像字幕那样关闭。

### 章节 {#chapters}

对于较长的录像，`getStreamSegments()` 可以提供每个章节的标题和开始时间，单位是**从头开始计算的秒数**。如果曲目单中 *Opening* 在 `00:00`、*Overture* 在 `01:30`、*Encore* 在 `1:02:00`，对应的值就是 `0`、`90` 和 `3720`。选择章节会在同一段录像中跳转。如果每首歌是独立的内容，请改用播放列表。

## 为什么只有第一次能播放？ {#why-does-it-only-work-the-first-time}

应用可能会重复使用已提取的信息。`getInfoCacheExpirationMillis()` 默认为一小时。如果媒体链接的有效期只有十分钟，请选择更短的时间，并为开始播放留出余量。它决定 PipePipe 何时重新请求详情；`Stream.setCacheable()` 则决定播放器能否缓存媒体数据。

图片、清单和媒体是各自独立的请求。网站可能要求图片带有 `Referer`，播放却不需要。图片请使用 `getImageRequestHeaders(url)`，清单请使用 `getManifestRequestHeaders()`，媒体请使用流自身的请求头。

## 下载 {#downloads}

[下载对话框](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/download/DownloadDialog.java)根据它能使用的流和字幕生成选项。清单能够播放，并不能证明存在可下载的文件或音轨。

例如，音频下载列表会排除以播放列表文本形式提供的 HLS 音频，而带有 URL 的 HLS 音频流则可以出现。因此，后台播放正常并不保证音频可以下载。

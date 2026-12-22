# 各服务一览

提取器内置三个服务：YouTube（有[单独的页面](./youtube-service)）、BiliBili 和 NicoNico。SoundCloud、PeerTube、Bandcamp 和 media.ccc.de 现在位于 [PipePipe-builtin-plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins)，以[插件](./plugins)的形式进入应用，并保留原来的 id。它们都实现同一个 `StreamingService` 契约，不同之处在于抓取方式和支持的内容。每个服务都有一些特点，值得在打开代码之前先了解。

## BiliBili（id 5） {#bilibili-id-5}

视频、评论和弹幕，是最复杂的服务。流的 URL 来自 `api.bilibili.com` 的 JSON，但大多数调用都必须进行 **WBI 签名**：先从 `/x/web-interface/nav` 获取会轮换的置换表，构建 mixin key，再为请求加上 `w_rid` 和 `wts`。它还会生成一组 Cookie 和票据（`buvid3/4`、`b_lsid`、`bili_ticket` 等）。弹幕有两种来源：点播使用 zlib 压缩的二进制数据，直播使用 WebSocket 的 `DANMU_MSG` 流。付费内容使用单独的 PGC 端点。自适应（DASH）流为每个流携带字节范围（初始化和索引），从 `SegmentBase` 的 `Initialization` / `indexRange` 解析到音频轨和视频轨上，因此每一条都作为独立的 DASH 表示播放。上传者的合集和系列会作为普通播放列表打开，属于某个合集的视频会在相关内容中列出该合集。签名和置换表的部分需要不时维护。

## NicoNico（id 6） {#niconico-id-6}

视频和弹幕（普通评论已停用）。采用混合方式：先从观看页面抓取 `script#embedded-data` 中的 JSON，再带上 `X-Frontend-Id` 请求头调用 `nvapi.nicovideo.jp`。播放是一次协商：把想要的分辨率和音频 POST 到 `.../access-rights/hls`，换回一个加密的 HLS URL（响应经过 gzip 压缩）。有几类内容必须登录才能观看。

## 官方插件 {#built-in-plugins}

这四个服务已离开提取器，但保留了代码和 id。它们的源码在插件仓库中，每个服务对应一个 Gradle 模块。

### SoundCloud（id 1） {#soundcloud-id-1}

音频和评论。使用 `api-v2.soundcloud.com` 的 REST API。难点在于没有固定的 API 密钥：`client_id` 是在运行时从 SoundCloud 自己的前端 JavaScript 中抓取的（在 `sndcdn.com` 的脚本里匹配 `,client_id:"..."`），并附加到每次调用中。排行榜是一个 kiosk；此外还支持搜索建议和订阅导入。没有视频。

### PeerTube（id 3） {#peertube-id-3}

视频和评论，是唯一的联邦式服务。它没有单一的后端：服务绑定到一个**实例**（默认是 `framatube.org`，用户可通过 `ServiceInstances` 更改），而实例 URL *就是* API 的基础地址（`/api/v1/...`）。使用普通 JSON，没有签名。Trending / Most-liked / Recent / Local 都是 kiosk；频道提供 `CHANNELS` 和 `PLAYLISTS` 标签页。

### Bandcamp（id 4） {#bandcamp-id-4}

音频和评论。以 HTML 抓取为主：专辑和曲目数据来自页面上的 `data-tralbum` JSON 属性。有两个 kiosk：Featured 和每周一期的 Radio 节目，后者使用专门的 `bcweekly` API 和单独的电台流提取器（根据 URL 选择）。

### media.ccc.de（id 2） {#media-ccc-de-id-2}

音频和视频，没有评论。使用清晰的公开 JSON API（`api.media.ccc.de/public/events/{id}`）。内容围绕**会议**组织：一个会议就是一个频道，kiosk 分别是会议、最近和直播。抓取分两步：先取活动的元数据，再通过活动中的 URL 取所属的会议。

## 速查表 {#quick-reference}

| 服务 | id | 位置 | 媒体 | 抓取方式 | 注意事项 |
|---|---|---|---|---|---|
| YouTube | 0 | 提取器 | 音频、视频、直播、评论、实时聊天、SponsorBlock | InnerTube + SABR | 见 [YouTube](./youtube-service) |
| SoundCloud | 1 | 插件 | 音频、评论 | api-v2 REST | 从 JS 动态获取 `client_id` |
| media.ccc.de | 2 | 插件 | 音频、视频 | 公开 JSON API | 以会议为中心，没有评论 |
| PeerTube | 3 | 插件 | 视频、评论 | 各实例的 JSON | 联邦式，实例即 API 基础地址 |
| Bandcamp | 4 | 插件 | 音频、评论 | HTML 抓取 + JSON | `data-tralbum` 数据、Radio 节目 |
| BiliBili | 5 | 提取器 | 视频、评论、弹幕 | api.bilibili.com JSON | WBI 签名 + Cookie/票据 |
| NicoNico | 6 | 提取器 | 视频、弹幕 | HTML + nvapi | 需要登录、HLS access-rights POST |

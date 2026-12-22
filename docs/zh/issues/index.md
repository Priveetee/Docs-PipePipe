# 故障排查

从你在屏幕上看到的内容开始。每一页都会简短说明原因，再给出在应用中的操作步骤。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/issue-triage.svg-->
</div>

## 首先尝试 {#first-steps}

1. 确认你用的是官方版 PipePipe。它免费、没有广告，也不在 Google Play 上架；如有疑问，请[检查你的应用](/zh/user-guide/official-app#check-your-app)。
2. 更新 PipePipe。把你的版本与 [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases) 对照：已修复的问题只需要更新即可。
3. 完全关闭 PipePipe，重新打开后再试。
4. 在下面的列表中找到你的问题。

## 找到你的问题 {#find-your-problem}

| 你看到的情况 | 查看哪里 |
| --- | --- |
| “YouTube 正在限制来自您网络的请求”、“Sign in to confirm you're not a bot”、“got HTML, expected JSON” | [YouTube 限制了你的网络](./youtube-playback#youtube-limits-your-network) |
| 每个 YouTube 视频都显示**网络错误** | [DNS 过滤](./youtube-playback#every-youtube-video-fails-check-dns-filtering) |
| 视频开始前出现倒计时 | [出现倒计时](./youtube-playback#a-countdown-appears-before-the-video) |
| 视频在 0:59 左右停止 | [播放因 403 停止](./youtube-playback#playback-stops-around-1-minute-with-a-403) |
| 到处都是 “Could not get any stream” | [YouTube 更改了加密方式](./youtube-playback#could-not-get-any-stream-on-every-video) |
| 只有一个视频失败 | [某个视频失败](./youtube-playback#one-video-or-a-few-fail-while-other-videos-play) |
| “Android WebView 初始化失败”、“需要 Android WebView”、“WebView error” | [WebView](./webview) |
| 画面卡顿、定格或黑屏 | [画面、声音与 Android Auto](./android) |
| 画质低于预期 | [你会得到哪种分辨率](/zh/user-guide/settings-player#which-resolution-you-get) |
| 电视或电视盒子上的问题 | [在电视上使用 PipePipe](./tv) |
| 后台、悬浮窗、全屏、队列、手势 | [后台、悬浮窗、全屏与队列](./player-modes) |
| 下载失败、很慢或语言不对 | [下载](./downloads) |
| “最近更新”不刷新，频道为空 | [播放列表、历史和订阅](./library-and-feeds) |
| SoundCloud、Bandcamp、PeerTube 或 media.ccc.de 消失了 | [插件](/zh/user-guide/plugins) |
| 登录、退出登录、年龄限制、会员专享视频 | [账户与服务](./accounts-and-services) |
| 过滤器或屏蔽频道不起作用，没有字幕 | [过滤器、评论和字幕](./content-controls) |
| 标题是其他语言，缺少某个按钮 | [界面与语言](./interface-and-language) |
| 搜索结果错误或为空 | [搜索](./search) |
| 提示“未安装应用”，更新或导入失败 | [安装、更新与备份](./setup) |
| 应用里有广告、名称不是 PipePipe、应用来自 Google Play | [这是官方版 PipePipe 吗？](/zh/user-guide/official-app) |

## 没有找到 {#you-did-not-find-it}

用提示消息的原文搜索[现有的 issue](https://github.com/InfinityLoop1308/PipePipe/issues)，包括已打开和已关闭的。如果没有人报告过，请看[报告问题](./reporting)。

::: tip 找不到某个设置？
点按**设置**顶部的放大镜，输入设置名称中的一个词。
:::

![PipePipe 设置，搜索按钮在右上角](/screenshots/pipepipe-settings-5.6.2-api36.png)

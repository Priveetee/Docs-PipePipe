# WebView 与 YouTube 播放

**WebView** 是 Android 内置的小型浏览器。PipePipe 在你的设备上用它来获取 YouTube 在发送视频之前要求的证明。如果 WebView 无法启动，YouTube 视频也无法播放。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/webview-playback.svg-->
</div>

## “Android WebView 初始化失败” {#android-webview-failed-to-initialize}

旧版本显示的是 “WebView error. Please try again.”。

1. 点按**重试**。这样往往就够了。
2. 完全关闭 PipePipe，再重新打开。
3. 确认手机能打开网页。无法连接 Google 时，就无法获取证明；请看 [DNS 过滤](./youtube-playback#every-youtube-video-fails-check-dns-filtering)。
4. 重启手机。
5. 如果你已登录 YouTube，请在**设置 > 账户**中退出登录，然后重新登录。
6. 按照下文的说明更新 WebView。

如果提示偶尔出现，但**重试**有效，就不需要在手机上做任何更改。

如果提示是“**需要 Android WebView**”，说明 WebView 不存在或已被停用：请看 [Android 使用的是哪个 WebView](#see-which-webview-android-uses)。

旧版本的 PipePipe 会显示 **“WebView unavailable. Please make sure your WebView version is higher than 80”**。这个限制已不存在：请先更新 PipePipe。

::: tip 原因不一定是 WebView
视频中途停止、出现倒计时或网络限制提示都是不同的问题：请看 [YouTube 播放](./youtube-playback)。
:::

## 更新 WebView {#update-webview}

1. 打开 Play 商店，搜索 **Android System WebView**。如果显示**更新**，请接受。
2. 对 **Google Chrome** 也做同样的操作：在某些手机上，Chrome 充当 WebView。
3. 重启手机。

在没有 Play 商店的手机上，WebView 会随系统更新一起提供。请安装手机或 ROM 提供的最新系统更新。

不要从来历不明的网站下载 WebView。Android 只接受制造商允许的版本，随便找一个文件安装不会有任何作用。

## 查看 Android 使用的是哪个 WebView {#see-which-webview-android-uses}

1. 打开 Android 设置，搜索 **WebView 实现**（WebView implementation）。如果没有结果，请先开启开发者选项：在**关于手机**中连续点按**版本号** 7 次。
2. 确认其中一行已被选中，并记下它的名称和完整版本号。
3. 如果有多行可选，请选择另一行，然后重启 PipePipe。

![Android 的 WebView 实现页面](/screenshots/android-webview-provider-api36.png)

*名称和版本仅为示例，你的会有所不同。*

如果没有选中任何一行，或者列表为空，说明 WebView 已被停用。打开 Android 设置，进入**应用**，显示系统应用，然后启用 **Android System WebView**。

## 旧手机和没有 Google 的手机 {#old-phones-and-phones-without-google}

PipePipe 需要 Android 7.0 或更高版本，但不需要新版 WebView，也不需要任何 Google 服务。我们在没有 Play 商店和 Chrome 的纯净系统上，用系统自带的 WebView 播放了 YouTube 视频：

| 系统 | WebView |
| --- | --- |
| Android 7.0 | 52.0.2743.100 |
| Android 8.1 | 61.0.3163.98 |

::: details 查看这两项测试
<div class="screenshot-callout" role="img" aria-label="在 Android 7 上使用原装 WebView 52 的 PipePipe 播放 YouTube">
  <img src="/screenshots/pipepipe-playback-5.5.0-android7-webview52.png" alt="在 Android 7 上使用 WebView 52 的 PipePipe 播放 YouTube">
  <svg viewBox="0 0 1080 960" aria-hidden="true">
    <rect class="callout-box" x="12" y="66" width="1056" height="608" rx="28" />
    <path class="callout-arrow" d="M 920 770 L 990 692 M 950 706 L 990 692 L 980 734" />
    <circle class="callout-number" cx="920" cy="770" r="42" /><text x="920" y="770">1</text>
  </svg>
</div>

*Android 7.0 及其原装 WebView。*

<div class="screenshot-callout" role="img" aria-label="在 Android 8.1 上使用原装 WebView 61 的 PipePipe 播放 YouTube">
  <img src="/screenshots/pipepipe-playback-5.5.0-android8-webview61.png" alt="在 Android 8.1 上使用 WebView 61 的 PipePipe 播放 YouTube">
  <svg viewBox="0 0 1080 960" aria-hidden="true">
    <rect class="callout-box" x="12" y="66" width="1056" height="608" rx="28" />
    <path class="callout-arrow" d="M 920 770 L 990 692 M 950 706 L 990 692 L 980 734" />
    <circle class="callout-number" cx="920" cy="770" r="42" /><text x="920" y="770">1</text>
  </svg>
</div>

*Android 8.1 及其原装 WebView。*
:::

旧版 WebView 不再获得安全修复。它足以满足 PipePipe 的需要，但请避免用它浏览网页。

对系统来说过新的 WebView 也可能失败：例如 138 版可以安装在 Android 8.1 上，却无法启动。请优先使用系统提供的版本。

## 报告 WebView 问题 {#report-a-webview-problem}

请附上错误报告，并补充：

```text
PipePipe 版本：
Android 版本和设备，或 ROM 名称：
WebView 的名称和完整版本号：
“重试”有效吗？是否登录了 YouTube？
```

开发者可以在[认证](/zh/developer-guide/sabr-attestation)中找到详细信息。

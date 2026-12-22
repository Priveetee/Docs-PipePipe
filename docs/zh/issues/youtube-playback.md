# YouTube 播放、网络与登录

先在这张图中找到你看到的提示。每种情况在下文都有单独的一节。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/playback-help.svg-->
</div>

## 首先尝试 {#first-steps}

1. **更新 PipePipe。** YouTube 经常变化，更新能解决大多数故障。请把你的版本与 [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases) 对照。
2. 点按一次**重试**。有些失败只是偶尔出现一次。
3. 完全关闭 PipePipe，再重新打开。
4. 换一个视频试试。如果只有一个失败，请看[某个视频失败](#one-video-or-a-few-fail-while-other-videos-play)。

| 你看到的情况 | 查看哪里 |
| --- | --- |
| “YouTube 正在限制来自您网络的请求”或“将来自您网络的请求标记为异常” | [YouTube 限制了你的网络](#youtube-limits-your-network) |
| “Sign in to confirm you're not a bot”、`AntiBotException`、“got HTML, expected JSON” | [YouTube 限制了你的网络](#youtube-limits-your-network) |
| 每个视频都显示**网络错误** | [DNS 过滤](#every-youtube-video-fails-check-dns-filtering) |
| 视频开始前出现倒计时 | [出现倒计时](#a-countdown-appears-before-the-video) |
| 播放在 0:59 左右停止 | [播放因 403 停止](#playback-stops-around-1-minute-with-a-403) |
| 每个视频都显示 “Could not get any stream” | [YouTube 更改了加密方式](#could-not-get-any-stream-on-every-video) |
| “Android WebView 初始化失败”或“需要 Android WebView” | [WebView](./webview) |

## YouTube 限制了你的网络 {#youtube-limits-your-network}

YouTube 有时会认为来自你网络连接的请求像是机器人发出的。这可能影响整条街的用户，或某个 VPN 的所有用户。这不是 PipePipe 的缺陷，重新安装应用也没有用。

<div class="screenshot-callout" role="img" aria-label="提示 YouTube 已标记该网络的页面，“登录”“重试”和“报告”按钮带有编号">
  <img src="/screenshots/pipepipe-network-flagged-5.6.2-api36.png" alt="YouTube 标记你的网络时 PipePipe 显示的提示">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="395" y="1170" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1235" r="42" /><text x="740" y="1235">1</text>
    <rect class="callout-box" x="395" y="1313" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1378" r="42" /><text x="740" y="1378">2</text>
    <rect class="callout-box" x="395" y="1456" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1521" r="42" /><text x="740" y="1521">3</text>
  </svg>
</div>

***1** 登录 YouTube。**2** 重试。**3** 打开错误报告。*

请按顺序尝试：

1. 等几分钟，再点按**重试**。限制往往是暂时的。
2. **更换网络。** 从 Wi-Fi 切换到移动数据，或者反过来。如果使用 VPN，请换一个服务器或将其关闭。
3. 如果 PipePipe 显示**验证**，请点按它，并完成 YouTube 要求的检查。
4. 如果都不管用，请点按**登录**。YouTube 允许已登录的账户发出更多请求。请先阅读[你需要账户吗？](./accounts-and-services#do-you-need-an-account)，因为登录也有缺点。

如果提示是在某个视频打开了几个小时之后才出现的，重启 PipePipe 即可。

旧版本把同样的问题显示为 “Sign in to confirm you're not a bot”、`AntiBotException` 或 “got HTML, expected JSON”。更新之后，就会看到清楚的提示和相应的按钮。

## 所有 YouTube 视频都失败：检查 DNS 过滤 {#every-youtube-video-fails-check-dns-filtering}

广告拦截器、私人 DNS、VPN 或路由器可能屏蔽了 PipePipe 需要的地址。这时，所有 YouTube 视频几乎都会立刻失败，而其他服务一切正常。

### 第 1 步：确认原因是过滤 {#step-1-check-that-a-filter-is-the-cause}

最快的测试：关闭 Wi-Fi，用移动数据播放同一个视频。如果能播放，说明过滤发生在你的 Wi-Fi 网络上。否则，请查看错误报告。

遇到网络错误时，PipePipe 会隐藏报告。打开**设置 > 高级**，拉到最底部，开启**允许在错误面板中报告所有类型的错误**，然后再次打开视频。在错误页面上，点按**报告**：

<div class="screenshot-callout" role="img" aria-label="PipePipe 网络错误页面，突出显示“报告”按钮">
  <img src="/screenshots/pipepipe-network-error-5.7.1-api36.png" alt="带有“重试”和“报告”按钮的 PipePipe 网络错误页面">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="400" y="1256" width="280" height="140" rx="28" />
    <path class="callout-arrow" d="M 830 1200 C 790 1230, 750 1270, 700 1305" />
    <circle class="callout-number" cx="850" cy="1180" r="42" /><text x="850" y="1180">1</text>
  </svg>
</div>

在下一页点按分享图标，把文本复制到笔记中：

<div class="screenshot-callout" role="img" aria-label="PipePipe 错误报告页面，突出显示分享按钮">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="带有分享按钮的 PipePipe 错误报告页面">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="940" y="140" width="135" height="145" rx="24" />
    <path class="callout-arrow" d="M 815 600 C 870 480, 940 360, 990 290" />
    <circle class="callout-number" cx="800" cy="640" r="42" /><text x="800" y="640">2</text>
  </svg>
</div>

在文本中搜索 `googleapis.com` 和 `google.com`。如果看到下面任何一种形式，说明过滤器屏蔽了该地址：

```text
jnn-pa.googleapis.com/0.0.0.0:443
jnn-pa.googleapis.com/127.0.0.1:443
localhost/127.0.0.1:...
```

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/dns-filtering.svg-->
</div>

### 第 2 步：找出是哪个过滤器 {#step-2-find-which-filter-is-responsible}

请逐一检查这些地方：

1. **Android 的私人 DNS。** 打开 Android 设置，进入**网络和互联网 > 私人 DNS**。三星手机上是**连接 > 更多连接设置 > 私人 DNS**。
2. 设备上安装的 **VPN、广告拦截器或防火墙**。查看它的已屏蔽请求列表。
3. **路由器**，或 Pi-hole、AdGuard Home、NextDNS 之类的服务。查看它的日志。
4. **hosts 文件**，如果你的设备已 root。

<div class="screenshot-callout" role="img" aria-label="Android“网络和互联网”设置，突出显示“私人 DNS”一行">
  <img src="/screenshots/android-network-private-dns-api36.png" alt="Android 的“网络和互联网”设置，其中有“私人 DNS”一行">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="35" y="1700" width="1010" height="225" rx="28" />
    <path class="callout-arrow" d="M 970 1640 C 925 1670, 900 1710, 865 1760" />
    <circle class="callout-number" cx="985" cy="1620" r="42" /><text x="985" y="1620">3</text>
  </svg>
</div>

**3.** 打开**私人 DNS**。这个页面还会显示 VPN 是否处于活动状态。

<div class="screenshot-callout" role="img" aria-label="Android 私人 DNS 模式对话框">
  <img src="/screenshots/android-private-dns-api36.png" alt="Android 私人 DNS 模式对话框">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="105" y="805" width="860" height="410" rx="28" />
    <path class="callout-arrow" d="M 965 705 C 920 730, 900 775, 865 835" />
    <circle class="callout-number" cx="980" cy="690" r="42" /><text x="980" y="690">4</text>
  </svg>
</div>

**4.** 测试时请选择**自动**。如果视频能播放了，说明是这个窗口中填写的服务屏蔽了它们。

### 第 3 步：允许所需的地址 {#step-3-allow-the-required-addresses}

在找到的过滤器中，把下面两个地址**及其所有子域名**加入允许列表：

- `googleapis.com`
- `google.com`

有些工具要求写成 `*.googleapis.com`。其余的过滤不需要关闭。PipePipe 用这些地址获取 YouTube 在发送视频之前要求的证明，这不需要 Google Play 服务。

### 第 4 步：确认已经恢复 {#step-4-check-that-it-works}

1. 开启再关闭飞行模式，以清除旧的解析结果。
2. 完全关闭 PipePipe，重新打开，再播放同一个视频。

维护者在 [#2757](https://github.com/InfinityLoop1308/PipePipe/issues/2757) 中维护所需地址的列表。

### 公共 Wi-Fi、学校或公司 {#public-wi-fi-school-or-work}

有些网络会完全屏蔽 YouTube。你无法更改它们的过滤规则：请使用移动数据，或使用能承载手机全部流量的 VPN。

### “Unable to resolve host” 或超时 {#unable-to-resolve-host-or-a-timeout}

你的连接短暂中断了。确认能打开网页，然后点按**重试**。如果只在某一个网络上反复出现，请重启路由器。

## 视频开始前出现倒计时 {#a-countdown-appears-before-the-video}

YouTube 有时会让 PipePipe 等待一段时间，然后才发送视频。PipePipe 会显示剩余秒数，之后播放自动开始。等待时间可能只有几秒，也可能长达约半分钟。

它取决于你的网络、账户和视频，所以每天都可能不同。没有什么需要修复的：

- 让倒计时走完：重新打开视频可能会让它重新开始；
- 如果每次都很长，请换一个网络；
- 另请参阅[选择提取端点](#choose-the-extraction-endpoint)。

在后台播放时，通知会显示**正在等待 YouTube**。

## 播放在 1 分钟左右因 403 停止 {#playback-stops-around-1-minute-with-a-403}

视频正常开始，然后在 0:59 左右停止。错误报告中包含 `Response code: 403` 和 `Endpoint: visionos`。

YouTube 正在收回 PipePipe 称为 **VisionOS** 的访问方式，而未登录时默认使用的就是它。请更换：

1. 打开**设置 > 高级 > YouTube提取端点**。
2. 选择 **MWEB (SABR)**。PipePipe 会重启。
3. 重新打开视频。

如果视频在更晚的时候停止，例如一两分钟后出现 403，同样的选择也有帮助。

如果更换之后所有视频都失败，请查看 [DNS 过滤](#every-youtube-video-fails-check-dns-filtering)：MWEB 需要那里列出的地址。

## 每个视频都显示 “Could not get any stream” {#could-not-get-any-stream-on-every-video}

YouTube 更改了视频的加密方式，PipePipe 必须适应新的方式。这通常会同时影响所有人。

1. 更新 PipePipe。
2. 如果还没有新版本，请过几个小时再试。PipePipe 还使用一个在线服务，维护者无需发布更新就能修正它。
3. 如果只是偶尔发生，点按**重试**即可。

## 某个（或少数）视频失败，而其他视频正常 {#one-video-or-a-few-fail-while-other-videos-play}

- **这是尚未开始的直播。** PipePipe 可能会显示错误页面，而不是等待页面。请等直播开始后再来。
- **它仅限会员、有年龄限制或是私享视频。** 你需要用有权观看的账户[登录](./accounts-and-services)。
- **它在你所在的国家被屏蔽。** 请在浏览器中确认。
- **它卡顿或黑屏。** 请看[画面、声音与 Android Auto](./android)。

否则，请点按一次**重试**，再用同一个视频尝试其他[端点](#choose-the-extraction-endpoint)。如果仍然失败，请附上视频地址来报告。

## 选择提取端点 {#choose-the-extraction-endpoint}

这个设置决定 PipePipe 向 YouTube 请求视频的方式。打开**设置 > 高级 > YouTube提取端点**。更改后应用会重启。

<div class="screenshot-callout" role="img" aria-label="YouTube 提取端点选择框，突出显示三个选项">
  <img src="/screenshots/pipepipe-endpoint-picker-5.5.0-api36.png" alt="Android 16 上的 YouTube 提取端点选择框">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="55" y="1005" width="970" height="428" rx="24" />
    <circle class="callout-number" cx="1025" cy="1005" r="42" /><text x="1025" y="1005">1</text>
  </svg>
</div>

***1** 是三个选项。登录后只能使用 MWEB。*

| 选项 | 何时使用 |
| --- | --- |
| **VisionOS** | 未登录时的默认选项。启动很快，但 YouTube 正在收回它：可能会在 0:59 左右停止。 |
| **MWEB (SABR)** | 最持久的选择，也是登录后唯一可用的选项。视频开始前可能会出现倒计时。 |
| **TV (Samsung)** | 当另外两个都失败时，可以再试这一个。它将来可能会失效。 |

一次只更改一项，并且每次都用同一个视频测试。

## 登录状态 {#being-logged-in}

账户可以解除对受限网络的限制，但也会带来一些约束：请看[账户与服务](./accounts-and-services)。如果登录后立刻出现问题，请退出登录再试。

## 报告播放问题 {#report-a-playback-problem}

请使用错误页面上的**报告**：生成的文本已经包含版本、端点和视频地址。再补充你试过的办法：

```text
错误报告：
其他视频能播放吗？
使用移动数据或不使用 VPN 时正常吗？
试过的端点：
何时停止（开始时、具体时间、跳转之后、返回应用时）：
```

切勿公开你的 IP 地址、Cookie 或账户名称。

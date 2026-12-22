# 账户与服务

## 你需要账户吗？ {#do-you-need-an-account}

通常不需要。PipePipe 不用任何账户就能工作，你的订阅保存在设备上。只有在以下情况才需要登录 YouTube：

- YouTube 限制了你的网络，并要求登录；
- 你想观看有年龄限制的视频；
- 你想观看频道会员专享的视频；
- 你想使用 YouTube 的字幕自动翻译。

登录 YouTube 也有缺点：只能使用 AVC 视频格式，不能只下载音频，正在进行的直播不能回退，播放的稳定性也稍差。如果登录后立刻出现问题，请退出登录再试。

## 登录与退出登录 {#log-in-log-out}

打开**设置 > 账户**，选择服务，然后点按**登录**或**退出登录**。

<div class="screenshot-callout" role="img" aria-label="账户设置，突出显示服务列表和清除 Cookie 的选项">
  <img src="/screenshots/pipepipe-account-5.6.2-api36.png" alt="Android 16 上的账户设置">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="304" width="1056" height="430" rx="28" />
    <circle class="callout-number" cx="900" cy="304" r="42" /><text x="900" y="304">1</text>
    <rect class="callout-box" x="12" y="888" width="1056" height="212" rx="28" />
    <circle class="callout-number" cx="900" cy="888" r="42" /><text x="900" y="888">2</text>
  </svg>
</div>

***1** 打开各个服务。**2** 退出所有服务的登录，并清除所有登录信息。*

### 你被自动退出登录 {#you-were-logged-out-automatically}

PipePipe 每天检查一次你的会话。如果网站已将其关闭，PipePipe 会提示登录已过期，并退出登录。请重新登录。

### 更换账户 {#change-account}

先退出登录，再用另一个账户登录。如果网站直接又用旧账户登录：

1. 确认**设置 > 高级 > 退出登录时保留网页会话**已关闭。这个选项会特意保留网站的会话，以便更快地重新登录。
2. 点按**设置 > 账户 > 清除 WebView Cookie 并退出登录**，然后重新登录。这会退出**所有**服务的登录。

### 会员专享或有年龄限制的视频无法播放 {#a-members-only-or-age-restricted-video-refuses-to-play}

1. 确认你已登录，并且在浏览器中用同一个账户可以播放该视频。
2. 退出登录，点按**清除 WebView Cookie 并退出登录**，然后重新登录。原因通常是会话过旧。

## YouTube 要求登录或验证 {#youtube-asks-you-to-log-in-or-to-verify}

有关网络限制的提示以及处理办法，请看 [YouTube 播放](./youtube-playback#youtube-limits-your-network)。

如果完成 reCAPTCHA 验证后它仍反复出现，请打开**设置 > 历史和缓存**，点按**清除 reCAPTCHA cookies**。这不会让你退出登录。

## 缺少 SoundCloud、Bandcamp、PeerTube 或 media.ccc.de {#soundcloud-bandcamp-peertube-or-media-ccc-de-is-missing}

这些服务现在是插件。[安装插件](/zh/user-guide/plugins)之后，服务和你的订阅都会回来。受 SoundCloud 保护（DRM）的曲目，无论有没有插件都无法播放。

## BiliBili 和 NicoNico {#bilibili-and-niconico}

- **BiliBili：没有画面，或视频开始时报错。** 打开**设置 > 播放器 > 启用高级格式**，关闭 **HEVC**。PipePipe 会改用所有设备都能播放的 AVC。
- **NicoNico：什么都打不开。** 网站本身有时会出故障。报告问题之前，请先在浏览器中确认。

YouTube 提取端点对这些服务没有影响。

## 报告账户问题 {#report-an-account-problem}

请说明是哪个服务、是否已登录，以及提示消息的原文。切勿公开密码、Cookie、电子邮件地址或登录页面的录屏。

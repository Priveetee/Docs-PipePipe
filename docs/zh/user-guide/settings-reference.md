# 设置参考

这份图文参考是[播放器](./settings-player)、[行为](./settings-behavior)和[播放手势](./playback-gestures)等专题页面的补充。截图只是示例，并不保证你的界面完全相同。选项的位置可能会变；如果与你的不同，请使用设置中的搜索。

## 播放器和手势 {#player-and-gestures}

“播放器”页面集中了画质、格式、打开操作、切换应用、自动播放和队列的选项。“手势设置”页面单独控制与播放器的交互。

<div class="screenshot-callout" role="img" aria-label="播放器设置，突出显示首选打开操作和切换应用时最小化">
  <img src="/screenshots/pipepipe-player-5.5.0-api36.png" alt="Android 16 上的播放器设置">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="1615" width="1056" height="195" rx="28" />
    <circle class="callout-number" cx="760" cy="1615" r="42" /><text x="760" y="1615">1</text>
    <rect class="callout-box" x="12" y="1820" width="1056" height="240" rx="28" />
    <circle class="callout-number" cx="760" cy="1820" r="42" /><text x="760" y="1820">2</text>
  </svg>
</div>

*参考截图：Android 16/API 36。**1** 用于交给 PipePipe 的外部链接；**2** 控制从主播放器切换到其他应用时的行为。*

![手势设置](/screenshots/pipepipe-gestures-5.5.0-api36.png)

## 外观、内容和推送 {#appearance-content-and-feed}

**外观**用来更改主题、网格和标签页。这些设置只改变你看到的样子，不能修复无法播放的视频。

![外观设置](/screenshots/pipepipe-appearance-5.5.0-api36.png)

在页面靠下的位置：

- **频道选项卡**选择频道页面上显示的标签页：Shorts、直播、播放列表、专辑、播客、课程等。只有频道中有相应内容时，标签页才会出现。
- **列表页面上的播放按钮**选择哪些页面在列表上方显示“后台”“播放全部”和“悬浮窗”按钮。默认全部启用；更改后请重启应用。
- **将实时聊天和弹幕显示为聊天**和**弹幕设置**的说明见[实时聊天和弹幕](./core-features#live-chat-and-danmaku)。

![外观设置的下半部分，包括列表页面上的播放按钮、实时聊天和弹幕](/screenshots/pipepipe-appearance-end-5.5.0-api36.png)

**内容**用来更改应用语言、内容国家和首选音频语言。安装 [PeerTube 插件](./plugins#use-another-peertube-site)后，PeerTube 实例列表也在这里。

![内容设置](/screenshots/pipepipe-content-5.6.2-api36.png)

**推送**控制“最近更新”的刷新方式；请看[播放列表、历史和订阅](/zh/issues/library-and-feeds#what-s-new-does-not-update)。

![推送设置](/screenshots/pipepipe-feed-5.7.1-api36.png)

## 本地数据和过滤 {#local-data-and-filtering}

历史和缓存、过滤器以及 SponsorBlock 分别影响不同的数据或界面。排查意外结果时，请一次只更改一类设置。

![历史和缓存设置](/screenshots/pipepipe-history-cache-5.5.0-api36.png)

### 内容过滤器 {#content-filter}

**设置 > 内容过滤器**分为两部分。**视频过滤**隐藏视频、播放列表和频道；**评论过滤**隐藏评论。

![内容过滤器设置，视频过滤](/screenshots/pipepipe-content-filter-5.5.0-api36.png)

- **屏蔽的关键词**隐藏标题中包含任一关键词的项目，匹配时不区分大小写。用斜杠包住一个条目，即可使用正则表达式：`/trailer|teaser/` 会隐藏所有包含 “trailer” 或 “teaser” 的标题。
- **屏蔽的频道**按名称隐藏来自这些频道的项目；**已屏蔽的频道 ID** 的作用相同，但使用频道 ID，格式为 `Service:ID`，例如 `YouTube:UCxxxxxxxxxxxxxxxxxxxxxx`、`BiliBili:12345` 或 `NicoNico:12345`。从视频的长按菜单中选择**将频道添加到屏蔽列表**时，如果服务提供频道 ID，PipePipe 就保存 ID，否则保存名称。
- **筛选短视频**（仅限 YouTube）和**过滤付费内容**默认关闭；**过滤即将推出的项目**（首播和其他预定内容）默认开启。
- **将过滤器应用于**选择视频过滤的生效范围：搜索结果、推荐视频、相关项目、频道视频和播放列表。默认全部选中。

![把正则表达式 /trailer|teaser/ 添加为屏蔽的关键词](/screenshots/pipepipe-filter-add-regex-5.5.0-api36.png)

在**评论过滤**下，**屏蔽的关键词**（同样支持 `/…/` 语法）、**已屏蔽的用户名**和**已屏蔽的频道 ID** 会隐藏匹配的评论。**最低点赞数**只显示点赞数不低于该值的评论；设为 `0` 即关闭此功能，置顶评论始终显示。

![内容过滤器设置，评论过滤](/screenshots/pipepipe-content-filter-end-5.5.0-api36.png)

![SponsorBlock 设置](/screenshots/pipepipe-sponsorblock-5.5.0-api36.png)

## 高级 {#advanced}

“高级”页面包含兼容性选项以及与播放器相关的选项。不要同时更改好几项：先记下初始值，只改一个选项，再用同一个视频测试。解码器和视频表面方面的变通办法，请看 [Android 播放与集成](/zh/issues/android)。

![Android 16 上的高级设置](/screenshots/pipepipe-advanced-5.5.0-api36.png)

### DeArrow {#dearrow}

**设置 > 高级 > DeArrow** 会把 YouTube 的标题党标题和缩略图替换为 DeArrow 社区提交的版本。默认关闭；开启**启用 DeArrow** 后，你可以选择是否替换标题、是否替换缩略图、在无人提交缩略图时使用视频中的一帧、在没有可用画面时保留原缩略图，以及把全大写的标题转换为正常大小写。**清除 DeArrow 缓存**会重新下载所有标题和缩略图。

<div class="screenshot-callout" role="img" aria-label="DeArrow 设置，突出显示“启用 DeArrow”">
  <img src="/screenshots/pipepipe-dearrow-5.5.0-api36.png" alt="Android 16 上的 DeArrow 设置">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="630" width="1056" height="215" rx="28" />
    <circle class="callout-number" cx="760" cy="630" r="42" /><text x="760" y="630">1</text>
  </svg>
</div>

*参考截图：Android 16/API 36。**1** 用来开启 DeArrow；在此之前，下面的选项都是灰色的。*

### 其他有用的选项 {#other-useful-options}

| **设置 > 高级**中的选项 | 用途 |
| --- | --- |
| **YouTube提取端点** | PipePipe 向 YouTube 请求视频的方式：[该选哪一个](/zh/issues/youtube-playback#choose-the-extraction-endpoint) |
| **ExoPlayer设置** | 卡顿、黑屏、保留在内存中的时长：[画面与声音](/zh/issues/android)、[缓冲](./settings-player#buffer-after-starting-or-seeking) |
| **为 YouTube 启用 RSS feed** | 更快的“最近更新”：[快速模式](/zh/issues/library-and-feeds#fast-mode-or-normal-mode) |
| **接收来自其他 PipePipe 设备的投屏** | 让另一台设备上的 PipePipe 把视频发送到这里：[投屏](./casting) |
| **退出登录时保留网页会话** | 退出登录时保留网页的登录状态：[账户](/zh/issues/accounts-and-services) |
| **允许在错误面板中报告所有类型的错误** | 每次出错都显示**报告**按钮：[报告问题](/zh/issues/reporting#the-report-button-is-missing) |

## 更多页面 {#more-screens}

- **插件**：[添加 SoundCloud、Bandcamp、PeerTube 或 media.ccc.de](./plugins)。
- **下载**：[文件夹和重试](/zh/issues/downloads)。
- **账户**：[登录和退出登录](/zh/issues/accounts-and-services)。
- **更新**：[让 PipePipe 保持最新](./installation)。
- **备份**：[保存和恢复数据](./backup-and-restore)。

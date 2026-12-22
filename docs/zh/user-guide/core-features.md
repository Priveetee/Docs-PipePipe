# PipePipe 能做什么

PipePipe 把多个视频和音频服务集中在一个 Android 应用里。能观看或下载什么，取决于具体的服务以及它当前提供的内容。

## 隐私，简单地说 {#privacy-in-plain-terms}

你不需要 PipePipe 账户，PipePipe 也不会把你的媒体库同步到 PipePipe 的云端。订阅、历史、本地播放列表和设置都保存在你的设备上。

但这并不意味着网络使用是匿名的：当你搜索、打开或播放内容时，PipePipe 必须联系你所选的服务，该服务能看到来自你网络连接的请求。可选的登录以及基于 WebView 的播放等功能也会产生各自的请求。这对 YouTube 意味着什么，请看 [WebView 与受保护的播放](/zh/issues/webview)。

## 服务 {#services}

YouTube、BiliBili 和 NicoNico 已内置。SoundCloud、Bandcamp、PeerTube 和 media.ccc.de 是[插件](./plugins)，可以在设置中添加。每个服务都有自己的菜单，某个站点的变化不会影响其他站点。

在 YouTube 频道页面上，各个标签页显示视频、Shorts、直播、播放列表，以及频道发布的**课程**（如果有）。YouTube 的 **Releases** 标签页在这里叫作**专辑**。可以在**设置 > 外观 > 频道选项卡**中选择要显示的标签页。

## 观看与收听 {#watching-and-listening}

- 在后台继续播放音频，或在悬浮窗中观看。
- [在播放过程中](./settings-player#change-the-quality-while-a-video-plays)更改画质，并了解[你会得到哪种分辨率](./settings-player#which-resolution-you-get)。
- 把手机上的视频发送到电视：请看[在电视上播放](./casting)。
- 选择 PipePipe 优先使用的音频质量，从最高比特率到最省流量的都有；请看[首选音频质量](./settings-player#preferred-audio-quality)。
- 可用的视频格式取决于服务和你的设备。启用 AV1、VP9 或其他高级格式，并不能保证 Android 能够解码；如果视频卡顿或无法播放，[播放器设置指南](./settings-player)说明了可以尝试的办法。
- 全屏时，可以双指缩放，也可以锁定触摸控制；请看[播放手势](./playback-gestures)。
- 让通知和蓝牙耳机上的快退、快进按钮调整进度，而不是切换视频；请看[用快退/快进代替上一个/下一个](./settings-player#rewind-fast-forward-instead-of-previous-next)。

### 实时聊天和弹幕 {#live-chat-and-danmaku}

观看带聊天的 YouTube 直播时，视频下方的**聊天**标签页会实时显示消息。

![直播的“聊天”标签页，消息已模糊处理](/screenshots/pipepipe-chat-tab-5.5.0-api36.png)

*参考截图：Android 16/API 36。由于消息属于其他观众，这里做了模糊处理。*

**设置 > 外观 > 将实时聊天和弹幕显示为聊天**决定评论的显示方式。开启时（默认），YouTube 实时聊天和弹幕都显示在聊天面板中。关闭时，所有内容都会以弹幕形式从视频上方滚过，就像 BiliBili 和 NicoNico 那样。紧挨在下面的**弹幕设置**用来调整滚动评论的外观，两种模式都适用。你也可以在**设置 > 外观 > 视频标签页**中隐藏“聊天”标签页。

## 让应用更合你的习惯 {#make-the-app-yours}

- 使用 SponsorBlock 跳过用户提交的片段，例如赞助信息。自己标记片段时，可以直接输入开始和结束时间，不必在准确的画面处暂停；请看 [SponsorBlock：输入时间](#sponsorblock-enter-a-time)。
- 使用 DeArrow 替换 YouTube 的标题党标题和缩略图；请看 [DeArrow](./settings-reference#dearrow)。
- 在**设置 > 内容**中选择首选音频语言；当视频提供多条音轨时，**原始**会保留上传者自己的音轨。
- 隐藏 Shorts、付费内容、即将首播的视频，或符合内容过滤规则的视频。关键词过滤支持正则表达式，频道可以按 ID 屏蔽，评论也可以过滤；请看[内容过滤器](./settings-reference#content-filter)。
- 把订阅整理成本地分组，并创建本地播放列表。

### 一次选择多个项目 {#select-several-items-at-once}

频道视频、播放列表、本地播放列表、历史和搜索结果等列表的 **⋮** 菜单中都有**多选**。点按你想要的项目，然后使用顶部的操作栏：**全选**、**添加到播放列表**，以及 **⋮** 菜单中的**下载**、**加入队列**、**开始在后台播放**或**反选**。

![在频道中进入多选，选中三个视频并打开操作菜单](/screenshots/pipepipe-multiselect-5.5.0-api36.gif)

在本地播放列表中，菜单还提供**删除**、**移到顶部**和**移到底部**。只有当播放列表按**原始**顺序排列时，才能移动项目。

![本地播放列表中的多选操作，包含“移到顶部”和“移到底部”](/screenshots/pipepipe-local-playlist-multiselect-5.5.0-api36.png)

### 对列表排序 {#sort-a-list}

本地播放列表的**排序**按钮提供原始顺序（及其倒序）、时长和名称，可以升序或降序排列。

![本地播放列表的排序选项](/screenshots/pipepipe-sort-5.5.0-api36.png)

名称的比较方式取决于**设置 > 高级 > 名称排序规则**：英语（不区分大小写，默认）、中文（拼音）、日语或韩语。

### 长按视频 {#long-press-a-video}

在列表中长按一个视频，可以打开它的菜单。除了播放、下载和播放列表操作，还可以直接**订阅频道**或**将频道添加到屏蔽列表**，不必打开频道页面。

![视频的长按菜单，包含“订阅频道”和“将频道添加到屏蔽列表”](/screenshots/pipepipe-item-menu-5.5.0-api36.png)

### SponsorBlock：输入时间 {#sponsorblock-enter-a-time}

在视频下方的 **SponsorBlock** 标签页中，**开始**和**结束**之间的两个时间就是你正在标记的片段。点按还是空白的时间即可输入；设置好之后，点按会跳转到该时间，长按则可以重新输入。格式为 `[[h:]m:]s`，例如 `1:23:45.5`。输入框默认填入当前的播放位置。

![SponsorBlock 标签页中输入开始时间的对话框](/screenshots/pipepipe-sponsorblock-enter-time-5.5.0-api36.png)

## 下载与媒体库 {#downloads-and-your-library}

你可以下载可用的音频或视频格式，选择存储位置，并在服务支持时保存播放列表或频道内容。下载的操作和可用格式可能与普通播放不同；如果下载失败，请看[下载指南](/zh/issues/downloads)。

订阅、播放列表和历史可以每天或每周自动保存；请看[备份与恢复](./backup-and-restore#make-backups-automatically)。

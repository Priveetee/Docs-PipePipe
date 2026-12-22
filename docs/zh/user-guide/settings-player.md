# 播放器设置

打开**设置 > 播放器**，可以选择画质、格式以及播放器的行为。有几个播放选项位于其他页面，它们列在本页末尾，并附有确切路径。

![Android 16 上的 PipePipe 播放器设置](/screenshots/pipepipe-player-5.5.0-api36.png)

*参考截图：Android 16/API 36。设置及其顺序可能会变化；如果与你的不同，请使用设置中的搜索。*

## 默认分辨率 {#default-resolution}

设置主播放器中视频的首选画质。

- **选项：** 最佳分辨率、2160p、1440p、1080p、720p、480p、360p、240p、144p。
- **默认：** 720p

::: tip 提示
选择 720p 这样较低的分辨率，可以节省移动数据，并减少慢速网络下的缓冲。
:::

## 默认悬浮窗分辨率 {#default-popup-resolution}

设置悬浮窗播放器中视频的首选画质。

- **选项：** 与默认分辨率相同。
- **默认：** 480p

::: info 说明
对于小小的悬浮窗，较低的分辨率通常就够用，而且占用的资源更少。
:::

## 你会得到哪种分辨率 {#which-resolution-you-get}

PipePipe 先看你所用播放器的设置，再看视频实际提供了什么。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/resolution-choice.svg-->
</div>

如果得到的画质经常低于你的设置，请检查以下几点：

- 视频可能没有那种画质。
- **使用移动数据时限制分辨率**可能处于开启状态。它适用于 Android 认为按流量计费的所有连接，其中包括某些 Wi-Fi 网络和手机热点。
- YouTube 的 1440p 和 2160p 需要在[启用高级格式](#enable-advanced-formats)中勾选 **VP9** 或 **AV01**。
- 登录 YouTube 后，只能使用 AVC 格式，通常最高到 1080p。

### 在播放过程中更改画质 {#change-the-quality-while-a-video-plays}

1. 点按视频，显示控件。
2. 点按顶部显示的分辨率，例如 **480p**。
3. 选择另一种分辨率。

![播放过程中打开的分辨率列表](/screenshots/pipepipe-quality-menu-5.6.2-api36.png)

播放器会对接下来的视频保持这个选择，直到你关闭它。你的默认分辨率不会改变。

## 首选音频质量 {#preferred-audio-quality}

当视频提供多条不同质量的音轨时，由它决定 PipePipe 选择哪一条。

- **选项：** 高（最高比特率）、中（约 128 kbps）、低（最低比特率，节省流量）。
- **默认：** 高（最高比特率）

当[使用移动数据时限制分辨率](#limit-resolution-when-using-mobile-data)生效时，无论你在这里选了什么，PipePipe 都会使用最省流量的音轨。

## 直播时的画质 {#quality-during-a-live-stream}

有些直播提供多种画质。播放时点按画质控件并选择一种分辨率，或者选择**自动**，让 PipePipe 自行调整。只有直播提供多个选择时，这个控件才会出现。它不会改变普通视频的默认分辨率。

## 启用高级格式 {#enable-advanced-formats}

**路径：** PipePipe 侧边菜单 > 设置 > 播放器 > 启用高级格式

不需要把每一项都勾上。如果视频已经能正常播放，请保持默认：勾选 VP9 和 HEVC，不勾选 AV1 和 EC-3。

- **VP9**：开放的视频编解码器，Android 支持广泛。
- **AV1**：较新、压缩效率更高的视频编解码器。如果 Android 只能用软件解码，负担会比较重。
- **HEVC**：一种视频编解码器，Android 的支持程度因设备而异。
- **EC-3**：即 Dolby Digital Plus 音频，只有设备支持时才有用。

每勾选一项，就表示允许 PipePipe 使用该格式，但不保证你的设备总能成功解码。在分辨率相同时，PipePipe 目前按 AV1、VP9、HEVC、AVC 的顺序选择。因此，如果勾选了 AV1，PipePipe 可能会直接选用它，而不再询问。

必须启用 VP9/WebM 或 AV1 之一，才会出现 YouTube 的 2K/4K 画质，并不是非 AV1 不可。

::: tip 提示
如果视频卡顿而声音正常，请先尝试 VP9 并降低分辨率。不同的编解码器使用不同的 Android 解码器，因此更换编解码器可能在某台设备上有帮助，在另一台上却让播放变差。请看 [#2085](https://github.com/InfinityLoop1308/PipePipe/issues/2085) 和 [#2045](https://github.com/InfinityLoop1308/PipePipe/issues/2045)。
:::

::: warning 注意
如果错误报告中包含 `video/av01` 或 `c2.android.av1-dav1d.decoder`，请取消勾选 **AV01**，完全关闭并重新打开视频，再用相同或更低的分辨率尝试 VP9。如果 VP9 也失败，请取消勾选 VP9 和 HEVC，只保留 AVC，然后尝试 720p。完整步骤见 [MediaCodec 排查指南](/zh/issues/android#your-video-stops-after-a-while-with-an-av1-error)。
:::

## 将视频固定在顶部 {#pin-video-to-top}

滚动查看下方的评论、简介或相关项目时，让视频保持在屏幕顶部。

- **默认：** 开启

## 睡眠定时器 {#sleep-timer}

设置从视频页面或播放器启动睡眠定时器后运行多久。时间到了，播放就会停止。

- **选项：** 5、10、15、20、30 分钟，1 小时。
- **默认：** 15 分钟

## 字幕 {#captions}

打开字幕样式页面：文字大小和背景。更改在重启应用后生效。普通字幕由服务和视频提供，这个页面只改变它们的外观。

自动翻译是 YouTube 的另一项功能，需要登录 YouTube。它的两个选项在**设置 > 高级**中：**显示自动翻译的字幕**和**将字幕自动翻译为**（默认为英语）。因此，翻译选项呈灰色表示没有登录 YouTube，而不是没有字幕。

![Android 16 上的播放器设置，包括“字幕”和“快退/快进代替上一首/下一首”](/screenshots/pipepipe-player-end-5.5.0-api36.png)

报告字幕问题时，请说明属于哪种情况：没有提供普通字幕；普通字幕无法显示；无法选择自动翻译；或者所选的翻译有误。请附上视频 URL、源语言和目标语言、所选字幕、登录状态和应用版本。切勿附上 Cookie 或账户凭据。

## 旋转与全屏 {#rotation-and-fullscreen}

- **全屏时旋转至视频方向**：全屏时把屏幕转为竖屏或横屏，以配合视频。**默认：** 开启
- **旋转时自动切换全屏**：把手机转为横屏时进入全屏，转回竖屏时退出全屏。只有开启 Android 自动旋转时才有效。**默认：** 开启

## 快退/快进代替上一首/下一首 {#rewind-fast-forward-instead-of-previous-next}

把播放通知中的“上一首”和“下一首”按钮换成快退和快进（Android 13 及更高版本），并让蓝牙设备和耳机的上一首、下一首按键调整进度，而不是切换到另一个视频。

- **默认：** 关闭

每次跳过的时长由[播放手势](./playback-gestures#fast-forward-rewind-seek-duration)中的**快进/快退定位单位时间**决定。

## 其他页面上的播放选项 {#playback-options-on-other-screens}

这些选项同样影响播放，但不在“播放器”页面上。

### 使用移动数据时限制分辨率 {#limit-resolution-when-using-mobile-data}

**路径：** 设置 > 高级 > 使用移动数据时限制分辨率

当连接按流量计费时，限制视频分辨率，并选择最省流量的音轨。哪些连接按流量计费由 Android 决定：移动数据、手机热点，以及你标记为按流量计费的 Wi-Fi 网络。

- **选项：** 无限制、2160p、1440p、1080p、720p、480p、360p、240p、144p。
- **默认：** 无限制

### 开始或跳转后的缓冲 {#buffer-after-starting-or-seeking}

**路径：** 设置 > 高级 > ExoPlayer设置 > 开始或跳转后的缓冲

决定 PipePipe 在开始播放时以及跳转到其他位置后预先加载多少视频。连续播放 30 秒之后，就会恢复正常加载。

- **选项：** 完整缓冲、10 秒、20 秒、30 秒。
- **默认：** 完整缓冲

<div class="screenshot-callout" role="img" aria-label="ExoPlayer 设置，突出显示“开始或跳转后的缓冲”">
  <img src="/screenshots/pipepipe-exoplayer-5.6.2-api36.png" alt="Android 16 上的 ExoPlayer 设置">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="612" width="1056" height="330" rx="28" />
    <circle class="callout-number" cx="900" cy="612" r="42" /><text x="900" y="612">1</text>
  </svg>
</div>

如果你经常提前离开视频或来回跳转，并且想少用流量，请选择较短的时长。如果网络不稳定，请保持**完整缓冲**。关闭播放器并重新打开视频后，更改才会生效。

### 需要音频焦点 {#require-audio-focus}

**路径：** 设置 > 高级 > 需要音频焦点

确保只有 PipePipe 在播放声音：PipePipe 的视频开始时，音乐播放器等其他应用会暂停。

- **默认：** 开启

### 恢复播放（中断之后） {#resume-playing}

**路径：** 设置 > 高级 > 恢复播放

在来电等中断之后继续播放。

- **默认：** 关闭

::: warning 注意
在某些版本上，进入全屏可能会让已暂停的视频继续播放。遇到这种情况，请记下所选的播放模式和确切的操作顺序（暂停、进入全屏、旋转、返回等），以便报告；这与中断后恢复播放不是同一个设置。
:::

### 恢复播放与总是从头开始播放 {#resume-playback-and-always-start-play-from-beginning}

**设置 > 历史和缓存**中的**恢复播放**（默认开启）会让你看过一部分的视频从上次停下的位置继续。**设置 > 高级**中的**总是从头开始播放**（默认关闭）会忽略保存的位置，让每个视频都从 00:00 开始。

### 使用快速粗略定位 {#use-fast-inexact-seek}

**路径：** 设置 > 高级 > 使用快速粗略定位

跳转更快，但不够精确。开启后，5、15 或 25 秒的跳转不会准确落点。

- **默认：** 关闭

### 视频加载超时 {#video-loading-timeout}

**路径：** 设置 > 高级 > 视频加载超时

PipePipe 等待视频信息加载的时长。超时后会停止加载，并显示明确的错误，而不是一直转圈。

- **选项：** 5、10、15、20、25、30 秒。
- **默认：** 10 秒

### 超时强制结束 {#force-end-on-overtime}

**路径：** 设置 > 高级 > 超时强制结束

当播放位置超过视频时长时结束播放，用来应对那些不会自行停止的视频流。

- **默认：** 关闭

### 手势、聊天和弹幕 {#gestures-chat-and-danmaku}

滑动手势、双指缩放、锁屏按钮、快进/快退时长和长按速度都在**设置 > 手势设置**中：请看[播放手势](./playback-gestures)。实时聊天和滚动评论（弹幕）在**设置 > 外观**中：请看[实时聊天和弹幕](./core-features#live-chat-and-danmaku)。

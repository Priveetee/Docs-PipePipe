# 画面、声音与 Android Auto

## 画面卡顿、定格或一直黑屏 {#the-picture-stutters-freezes-or-stays-black}

声音往往仍然正常。这说明你的设备在解码或绘制这个视频时遇到了困难。请逐一尝试以下办法，每次更改后都重新打开视频：

1. 更新 PipePipe。某个旧版本会出现画面断断续续且没有声音的问题，现已修复。
2. [在播放过程中降低画质](/zh/user-guide/settings-player#change-the-quality-while-a-video-plays)，例如降到 720p。
3. 打开**设置 > 播放器 > 启用高级格式**，关闭 **AV01**。如果还不够，再关闭 **HEVC**，然后是 **VP9**。
4. 打开**设置 > 高级 > ExoPlayer设置**，开启**禁用媒体隧道**。
5. 重启手机。在重启之前，Android 可能会一直占住自己的视频解码器。

如果某一项没有任何效果，请先恢复原样，再尝试下一项。

### 只在高速播放时出现 {#only-at-high-speed}

超过 2 倍速且分辨率高于 720p 时，某些设备跟不上。请降低分辨率，或按上文所述关闭 **AV01** 和 **VP9**。

### 没有声音 {#there-is-no-sound}

检查 Android 的媒体音量，再看看播放器中的静音按钮。如果只有一个视频没有声音，请打开播放器菜单查看音轨：可能选中了其他语言。

在 BiliBili 上，如果视频无法开始，请关闭 **HEVC**；请看[账户与服务](./accounts-and-services#bilibili-and-niconico)。

如果使用电视或电视盒子，请看[在电视上使用 PipePipe](./tv)。

## 你有一份错误报告 {#you-have-an-error-report}

打开报告，查找 `MediaCodec`。如果有这个词，说明问题来自设备的视频解码器，而不是你的网络或 YouTube。在报告中找到下面的某段文字，只尝试该行的解决办法。在手机上，请左右滑动表格查看最后一列。

| 报告中的线索 | 含义 | 首先测试 |
| --- | --- | --- |
| `video/av01`，或以 `av01` 开头的编解码器 | 所选的流使用 AV1。 | 在**设置 > 播放器 > 启用高级格式**中关闭 **AV01**，重新打开视频，尝试 VP9 或 AVC。 |
| `video/x-vnd.on2.vp9` | 所选的流使用 VP9。 | 尝试 AVC 或更低的分辨率。 |
| `video/avc` | 所选的流使用 H.264/AVC。 | 先尝试更低的分辨率；如果堆栈中出现相应标记，再使用下文对应的 MediaCodec 变通办法。 |
| `format_supported=NO_EXCEEDS_CAPABILITIES` | 该流超出了 Android 所报告的解码器能力。 | 选择更低的分辨率或其他编解码器。 |
| `format_supported=YES`，后面跟着 `MediaCodecVideoDecoderException` | Android 声称支持，但解码器在运行时仍然失败。 | 先更换编解码器；`YES` 并不能证明解码稳定。 |
| `The surface has been released` 或 `setOutputSurface` | 在配置解码器时，Android 丢失或更换了视频输出表面。 | 启用下文的输出表面解决方法。 |
| `AsynchronousMediaCodecAdapter` 或 `AsynchronousMediaCodecBufferEnqueuer` | 故障发生在 MediaCodec 的异步队列中。 | 测试下文的异步队列解决方法。 |
| `InvalidResponseCodeException: Response code: 403` | YouTube 在媒体请求到达解码器之前就拒绝了它。 | 请看 [YouTube 播放与提取](./youtube-playback)；更换编解码器无法解决这个错误。 |

### 视频播放一段时间后因 AV1 错误停止 {#your-video-stops-after-a-while-with-an-av1-error}

如果你的报告包含下面这三行，那就找对地方了。这正是 [#2727](https://github.com/InfinityLoop1308/PipePipe/issues/2727) 中报告的故障：

```text
video/av01, av01.0.08M.08
format_supported=YES
Decoder failed: c2.android.av1-dav1d.decoder
```

简单地说，PipePipe 选择了视频的 1080p AV1 版本。Android 用软件解码器 `c2.android.av1-dav1d.decoder` 开始播放，随后该解码器在播放过程中停止。最简单的办法是让 PipePipe 改用 VP9。

不用担心：关闭 AV1 不会删除你的视频、订阅或设置。你仍然可以观看同样的视频，PipePipe 只是不再使用它们的 AV1 版本。

#### 一步步关闭 AV1 {#turn-av1-off-step-by-step}

1. 在 PipePipe 主页面，找到左上角的 **☰** 按钮并点按。

<div class="screenshot-callout" role="img" aria-label="PipePipe 主页面，突出显示菜单按钮">
  <img src="/screenshots/pipepipe-home-5.5.0-api36.png" alt="Android 16 上的 PipePipe 主页面，左上角是菜单按钮">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="8" y="140" width="146" height="146" rx="24" />
    <path class="callout-arrow" d="M 280 380 L 120 260 M 183 270 L 120 260 L 151 315" />
    <circle class="callout-number" cx="280" cy="380" r="42" /><text x="280" y="380">1</text>
  </svg>
</div>

2. 侧边菜单打开后，点按列表底部的**设置**。

<div class="screenshot-callout" role="img" aria-label="PipePipe 侧边菜单，突出显示“设置”">
  <img src="/screenshots/pipepipe-drawer-settings-5.5.0-api36.png" alt="Android 16 上显示“设置”的 PipePipe 侧边菜单">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="30" y="1365" width="710" height="145" rx="28" />
    <path class="callout-arrow" d="M 840 1440 L 750 1437 M 790 1405 L 750 1437 L 792 1470" />
    <circle class="callout-number" cx="840" cy="1440" r="42" /><text x="840" y="1440">2</text>
  </svg>
</div>

3. 在设置页面，点按**播放器**。

<div class="screenshot-callout" role="img" aria-label="PipePipe 设置页面，突出显示“播放器”">
  <img src="/screenshots/pipepipe-settings-5.6.2-api36.png" alt="Android 16 上显示“播放器”的 PipePipe 设置页面">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="295" width="1056" height="140" rx="28" />
    <path class="callout-arrow" d="M 900 540 L 980 440 M 930 470 L 980 440 L 968 500" />
    <circle class="callout-number" cx="900" cy="540" r="42" /><text x="900" y="540">3</text>
  </svg>
</div>

4. 点按**启用高级格式**这一整行。虽然看起来不像开关，但它是一个按钮。

<div class="screenshot-callout" role="img" aria-label="PipePipe 播放器设置，突出显示“启用高级格式”">
  <img src="/screenshots/pipepipe-player-5.5.0-api36.png" alt="Android 16 上显示“启用高级格式”的 PipePipe 播放器设置">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="895" width="1056" height="470" rx="28" />
    <path class="callout-arrow" d="M 890 1440 L 990 1370 M 932 1385 L 990 1370 L 968 1428" />
    <circle class="callout-number" cx="890" cy="1440" r="42" /><text x="890" y="1440">4</text>
  </svg>
</div>

5. 找到 **AV01**。红色的已勾选方框表示 AV1 处于启用状态。点按一次 **AV01**，让方框变为空白。第一次重新测试时，请保持勾选 **VP9**。

<div class="screenshot-callout" role="img" aria-label="高级格式对话框，AV01 已启用并突出显示">
  <img src="/screenshots/pipepipe-advanced-formats-av01-on-5.5.0-api36.png" alt="Android 16 上的 PipePipe 高级格式对话框，AV01 旁边有红色勾选标记">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="60" y="1085" width="960" height="142" rx="24" />
    <path class="callout-arrow" d="M 935 1310 L 900 1235 M 889 1283 L 900 1235 L 930 1275" />
    <circle class="callout-number" cx="935" cy="1310" r="42" /><text x="935" y="1310">5</text>
  </svg>
</div>

6. 确认 **AV01** 旁边的方框已经是空白，然后点按**好的**。不要点按**取消**，那会放弃更改。

<div class="screenshot-callout" role="img" aria-label="高级格式对话框，AV01 已关闭，突出显示确认按钮">
  <img src="/screenshots/pipepipe-advanced-formats-av01-off-5.5.0-api36.png" alt="Android 16 上的 PipePipe 高级格式对话框，AV01 旁边的方框为空，下方是确认按钮">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="60" y="1085" width="960" height="142" rx="24" />
    <path class="callout-arrow" d="M 940 1000 L 900 1075 M 940 1040 L 900 1075 L 910 1030" />
    <circle class="callout-number" cx="940" cy="1000" r="42" /><text x="940" y="1000">6</text>
    <rect class="callout-box" x="790" y="1490" width="195" height="162" rx="24" />
    <path class="callout-arrow" d="M 730 1730 L 820 1655 M 768 1670 L 820 1655 L 800 1705" />
    <circle class="callout-number" cx="730" cy="1730" r="42" /><text x="730" y="1730">7</text>
  </svg>
</div>

7. 用返回键离开出问题的视频，直到播放器关闭，然后重新打开它。不需要清除缓存、删除数据或重新安装 PipePipe。

再次尝试 1080p 或 720p。如果解码器仍然失败，请回到同一个列表，把 VP9 和 HEVC 也取消勾选，保持 AV01 不勾选，点按**好的**，然后用 720p 的 AVC 测试。如果故障依旧，请附上新的报告。从其中的编解码器名称和格式可以看出，失败的解码器是否真的换了。

#### 为什么这样有效 {#why-this-works}

AV1 默认不启用。启用之后，在分辨率相同时，PipePipe 目前会优先选择 AV1，其次才是 VP9、HEVC 和 AVC。PipePipe 也启用了 ExoPlayer 的解码器回退机制，但它只会在解码器初始化失败时，为同一种格式尝试另一个解码器。如果解码器在运行时崩溃，它不会把正在使用的 AV1 流换成 VP9 或 AVC。

### 针对少数情况的两个设置 {#two-settings-for-rare-cases}

**设置 > 高级 > ExoPlayer设置**中有两个选项，用来绕过某些设备的缺陷。请一次只开启一个，并且只在报告包含上表中对应文字时才使用。

- **禁用 MediaCodec 异步队列**可能会让播放不那么流畅。
- **始终使用ExoPlayer的视频输出表面设置解决方法**适用于画面位置变化时出现的错误：全屏、旋转、悬浮窗。

每次更改后，请关闭播放器并重新打开视频。如果没有帮助，请把选项关闭。

## Android Auto {#android-auto}

Android Auto 会隐藏不是来自 Google Play 的应用。

1. 在手机上打开 Android Auto 的设置。
2. 连续点按**版本**，直到系统提示开启开发者模式，然后接受。
3. 在 **⋮** 菜单中打开**开发者设置**，开启**未知来源**。
4. 把手机重新连接到汽车。
5. 如果仍然没有 PipePipe，请确认 PipePipe 的**设置 > 高级 > 禁用 Android Auto** 已关闭。

## 报告画面问题 {#report-a-picture-problem}

请提供设备型号、Android 版本和分辨率，并附上错误报告。同时说明同一个视频在 480p 下能否播放：这非常有帮助。

# 在电视上使用 PipePipe

PipePipe 可以在 Android TV、Google TV 以及大多数 Android 电视盒子和电视棒上运行。没有单独的版本：安装的应用与手机上的相同。

## 安装哪个文件 {#which-file-to-install}

许多电视盒子和电视棒需要 **armeabi-v7a** 文件，即使是较新的型号也不例外，因为它们的系统是 32 位的。如果 Android 拒绝安装 `arm64-v8a`，请改用 `armeabi-v7a`。请看[安装](/zh/user-guide/installation#which-file-to-download)。

电视需要 **Android 7.0 或更高版本**。

## 使用遥控器 {#use-the-remote}

- **显示控件：** 按任意方向键，此时会选中暂停按钮。
- **在视频中移动：** 按**下**移到进度条，再按**左**或**右**。
- **进入全屏：** 再按一次**下**，选中右下角的全屏按钮，然后按 **OK**。
- **更改画质或速度：** 按**上**（必要时按两次），直到分辨率被框住。按**右**可移到速度（**1x**），按 **OK** 打开选项。
- **退出全屏：** 按一次**返回**隐藏控件，再按一次退出。

<div class="screenshot-callout wide" role="img" aria-label="电视上的播放器，已选中全屏按钮">
  <img src="/screenshots/pipepipe-tv-fullscreen-button-5.6.2-api36.png" alt="电视上的 PipePipe 播放器">
  <svg viewBox="0 0 1200 700" aria-hidden="true">
    <rect class="callout-box" x="1078" y="450" width="100" height="100" rx="16" />
    <circle class="callout-number" cx="1128" cy="420" r="30" /><text x="1128" y="420">1</text>
  </svg>
</div>

***1** 是全屏按钮；白色边框表示当前选中的内容。*

你也可以[从手机发送视频](/zh/user-guide/casting)，这样就不必用遥控器输入搜索内容。

## 全屏时黑屏 {#black-screen-in-fullscreen}

进入全屏后有声音，但画面是黑的。

1. 更新 PipePipe：某个旧版本在许多电视上都有这个问题。
2. 打开**设置 > 高级**，关闭**全屏启动主播放器**。
3. 如果仍然黑屏，请打开**设置 > 高级 > ExoPlayer设置**，开启**禁用媒体隧道**。
4. 完全关闭视频，再重新打开。

某些较慢的设备会先黑屏几秒钟，然后才出现画面。

## 视频卡顿 {#the-video-stutters}

电视盒子的处理器往往较弱。请逐一尝试以下办法，每次更改后都重新打开视频：

1. 在播放过程中降低画质，例如从 1080p 降到 720p。
2. 打开**设置 > 播放器 > 启用高级格式**，先关闭 **AV01**，再关闭 **HEVC**。
3. 打开**设置 > 高级 > ExoPlayer设置**，开启**禁用媒体隧道**。

如果 720p 播放流畅，请把它设为[默认分辨率](/zh/user-guide/settings-player#default-resolution)。

## 无法选中底部的小播放器 {#the-small-player-at-the-bottom-cannot-be-selected}

离开视频后，它会在屏幕底部的横条中继续播放。使用遥控器时，Android 有时不允许把焦点移到这个横条上。请改为从**历史**中重新打开视频：它会从原来的位置继续播放。

## 屏幕上留有白色矩形 {#a-white-rectangle-stays-on-the-screen}

这个显示缺陷已经修复。请更新 PipePipe。

## 报告电视问题 {#report-a-tv-problem}

设备型号在这里非常重要。用手机拍一小段屏幕视频，往往比长篇描述更能说明问题。

```text
PipePipe 版本：
电视或盒子型号 / Android 版本：
视频的分辨率和格式：
“全屏启动主播放器”和“禁用媒体隧道”（开启或关闭）：
依次按下的按键：
```

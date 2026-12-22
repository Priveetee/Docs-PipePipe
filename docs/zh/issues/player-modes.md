# 后台、悬浮窗、全屏与队列

## 把视频加入队列 {#add-a-video-to-the-queue}

在列表中长按视频，然后选择**加入队列**。只有正在播放内容时，才会出现这一项。

![长按视频后打开的菜单](/screenshots/pipepipe-item-menu-5.5.0-api36.png)

长按**后台**和**悬浮窗**按钮不再加入队列：这个快捷方式是有意取消的。

在后台收听时，点按通知或小播放器的队列按钮，即可打开队列。播放速度、重复播放和随机顺序也在那里。

## 后台播放中断 {#background-playback-stops}

- **息屏一段时间后停止。** Android 会为了省电而关闭应用。在 Android 设置中打开**应用 > PipePipe > 电池**，选择**无限制**。不同品牌的手机，名称可能不同。
- **离开应用时停止。** 检查**设置 > 播放器 > 切换应用时最小化**：必须设为后台播放器或悬浮窗播放器。
- **通知显示“正在等待 YouTube”。** YouTube 要求等待一段时间，播放会自动恢复。请看[视频开始前出现倒计时](./youtube-playback#a-countdown-appears-before-the-video)。

## 全屏 {#fullscreen}

### 侧边留有灰条 {#a-grey-bar-stays-on-the-side}

在某些手机和平板上，关闭 Android 自动旋转时会出现这种情况。旋转手机，点按 Android 显示的旋转图标，再点按 PipePipe 的全屏按钮。开启自动旋转也可以避免这个问题。

### 控件变慢或没有反应 {#the-controls-become-slow-or-stop-responding}

退出全屏，再重新进入。如果经常发生，请打开**设置 > 高级 > ExoPlayer设置**，尝试**禁用媒体隧道**。

### 进入全屏时 PipePipe 崩溃 {#pipepipe-crashes-when-entering-fullscreen}

打开**设置 > 高级 > ExoPlayer设置**。开启**始终使用ExoPlayer的视频输出表面设置解决方法**，然后再试。如果仍然崩溃，请同时开启**禁用媒体隧道**。这个问题与具体设备有关。

### 视频不旋转 {#the-video-does-not-rotate}

- **全屏时旋转至视频方向**会让屏幕方向与视频一致。
- **旋转时自动切换全屏**只有在开启 Android 自动旋转时才有效。

两者都在**设置 > 播放器**中。

在电视上，请看[在电视上使用 PipePipe](./tv)。

## 手势出现意外的效果 {#gestures-that-do-something-unexpected}

- **双击会重置缩放，而不是跳转。** 画面处于放大状态时，双击会恢复正常大小。请先缩小，或关闭**设置 > 手势设置 > 双指缩放**。
- **视频会自己跳过某些部分。** 点按播放器中的速度（**1x**），确认**跳过无声片段**已关闭。然后检查 [SponsorBlock](/zh/user-guide/settings-reference#local-data-and-filtering)，它会跳过其他用户标记的部分。
- **后退几秒却回到了开头。** 关闭**设置 > 高级 > 使用快速粗略定位**，再尝试其他格式或分辨率。在某些设备上，视频开头附近仍会有这个问题。
- **滑动没有反应，或者反应过度。** 请看[播放手势](/zh/user-guide/playback-gestures)。

## 悬浮窗 {#popup-window}

悬浮窗打开时，其他应用的某些窗口可能对触摸没有反应，例如确认提示或选项列表。移动悬浮窗没有用：请先关闭它，处理完提示后再重新打开。

在大多数手机上，Android 会在第一次使用时请求“在其他应用上层显示”的权限。没有这个权限，悬浮窗无法打开。

## 链接在错误的播放器中打开 {#a-link-opens-in-the-wrong-player}

**设置 > 播放器 > 首选“打开”操作**只适用于来自**其他应用**的链接，例如浏览器或聊天应用。在 PipePipe 内点按视频时，它不起任何作用。

如果链接打开的是 YouTube 应用或浏览器，而不是 PipePipe，请打开 Android 设置，进入**应用 > PipePipe > 默认打开**，允许 YouTube 链接。你也可以使用**分享**，然后选择 PipePipe。

## 报告播放器问题 {#report-a-player-problem}

请给出视频地址，再逐条写出确切的步骤：使用哪个播放器、按了什么、手机是竖着还是横着，以及发生了什么。一段简短的录屏会很有帮助，只要其中没有私人通知。

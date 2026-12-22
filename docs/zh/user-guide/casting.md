# 在电视或其他设备上播放

PipePipe 可以把手机上的视频发送到另一台同样运行 PipePipe 的设备，例如电视。你的手机就成了遥控器。

这只能在 PipePipe 与 PipePipe 之间使用，不支持 Chromecast、DLNA 和 Kodi。

## 需要什么 {#what-you-need}

- 两台设备都安装了 PipePipe，并且接收端的 PipePipe 处于打开状态。
- 两台设备在同一个家庭网络中。访客 Wi-Fi 或 VPN 往往会让它们互相找不到。
- 如果视频来自插件服务（例如 PeerTube），接收设备上也要安装同样的插件。

在电视上，接收功能默认已经开启。在手机或平板上，请先打开它：**设置 > 高级 > 接收来自其他 PipePipe 设备的投屏**。

## 发送视频 {#send-a-video}

1. 在手机上打开视频。
2. 点按标题旁边的小箭头，显示所有按钮。
3. 点按**投屏到 PipePipe**。

<div class="screenshot-callout" role="img" aria-label="视频页面，突出显示标题旁的箭头和“投屏到 PipePipe”按钮">
  <img src="/screenshots/pipepipe-video-actions-5.6.2-api36.png" alt="视频标题下方的按钮">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="960" y="742" width="110" height="118" rx="28" />
    <circle class="callout-number" cx="1015" cy="742" r="42" /><text x="1015" y="742">1</text>
    <rect class="callout-box" x="800" y="1210" width="268" height="145" rx="28" />
    <circle class="callout-number" cx="934" cy="1210" r="42" /><text x="934" y="1210">2</text>
  </svg>
</div>

***1** 显示或隐藏按钮。**2** 搜索其他设备。*

4. 在列表中选择设备。
5. 第一次使用时，接收设备会显示一个四位数代码，持续几秒钟。在手机上输入它，之后就不会再要求了。

全屏时，点按播放器右上角的箭头，打开的菜单里也有同样的按钮。

## 控制播放 {#control-the-playback}

![另一台设备播放视频时，手机上显示的遥控器](/screenshots/pipepipe-cast-remote-5.6.2-api36.png)

你可以在手机上暂停、调整进度、切换到上一个或下一个视频、更改速度和重复播放。要调整音量，请使用电视遥控器或接收设备上的按钮。

- **关闭**会隐藏遥控器，视频继续播放。要再次打开它，请打开播放队列，在菜单中选择 **PipePipe 遥控器**。
- **断开连接**会停止控制该设备。

## 无法使用 {#it-does-not-work}

| 你看到的情况 | 怎么办 |
| --- | --- |
| 列表里没有那台设备 | 在那台设备上打开 PipePipe。确认两台设备连接同一个 Wi-Fi，关闭 VPN；如果是手机或平板，还要检查**接收来自其他 PipePipe 设备的投屏**。 |
| **代码错误** | 重新请求，并查看接收设备上的新代码。 |
| **错误代码次数过多** | 在接收设备上完全关闭 PipePipe，再重新打开，然后重试。 |
| 提示设备未安装该插件 | 在接收设备上也安装这个[插件](./plugins)。 |
| 提示设备无法加载此视频 | 直接在那台设备上打开该视频。如果同样失败，那就是[播放](/zh/issues/youtube-playback)的问题，与投屏无关。 |
| 连接中断 | 点按**重新连接**。 |

PipePipe 打开期间，接收功能会保持一个小型监听器运行，会消耗一些电量。在从不接收投屏的设备上，请关闭这个设置。

# 播放列表、历史和订阅

## “最近更新”不刷新 {#what-s-new-does-not-update}

### 有些频道没有加载 {#some-channels-are-not-loaded}

1. 等待更新完成：通知中有计数。
2. 再刷新一次。短暂的连接失败就足以漏掉几个频道。
3. 如果 YouTube [限制了你的网络](./youtube-playback#youtube-limits-your-network)，推送也会停止。

### 更新时 PipePipe 关闭 {#pipepipe-closes-during-the-update}

更新几百个频道需要内存，手机内存不足时，Android 会关闭应用。这主要发生在只有 2 GB 或 3 GB 内存的手机上。

1. 更新 PipePipe：新版本占用的内存更少。
2. 重启手机，等 PipePipe 完全打开后再刷新。
3. 在更新结束之前不要离开 PipePipe。
4. 开启下面介绍的**快速模式**。

### 快速模式还是普通模式 {#fast-mode-or-normal-mode}

快速模式只适用于 YouTube。它就是**设置 > 高级 > 为 YouTube 启用 RSS feed**，默认关闭。

| | 普通模式 | 快速模式 |
| --- | --- | --- |
| 速度 | 较慢 | 快得多 |
| 视频时长 | 显示 | 没有 |
| Shorts | 不加载 | 加载 |
| 直播 | 不加载，除非你开启相应选项 | 加载，但显示为普通视频 |

要在普通模式下看到直播，请在同一页面上开启**更新推送时同时检查直播**。这样更新时间会翻倍，也更容易被 YouTube 限制。

![推送设置](/screenshots/pipepipe-feed-5.7.1-api36.png)

*在**设置 > 推送**中，**推送更新阈值**是指在多长时间内不再重复检查同一个频道。*

## 频道里没有视频 {#a-channel-shows-no-video}

1. 如果屏幕底部有提示消息，请先阅读。
2. 完全关闭 PipePipe，再重新打开该频道。这种失败往往是偶然的。
3. 如果只出现少量视频，其余的可能被你的[过滤器](./content-controls#a-channel-shows-only-a-few-videos)隐藏了。

## 缺少某个频道标签页 {#a-channel-tab-is-missing}

打开**设置 > 外观 > 频道选项卡**，选择要显示的标签页：Shorts、直播、播放列表、课程等。**课程**只出现在发布课程的 YouTube 频道上。只有频道有相应内容时，标签页才会显示。

## 订阅 {#subscriptions}

- **更新后有些订阅消失了。** 它们很可能属于 SoundCloud、Bandcamp、PeerTube 或 media.ccc.de。[安装插件](/zh/user-guide/plugins)即可，订阅都还在。
- **导入因错误而中断。** 列出的频道已不存在，或者 YouTube 拒绝了请求。其他频道已经导入。稍后再次导入同一个文件，即可补上缺少的部分。
- **屏蔽频道不会取消订阅。** 请看[过滤器](./content-controls#blocking-a-channel)。

## 播放列表 {#playlists}

PipePipe 处理两种播放列表：

- **本地播放列表**保存在你的设备上，可以修改；
- **在线播放列表**属于相应的服务，PipePipe 只负责显示。

**没有按上传日期排序的功能。** YouTube 只会说“1 年前”，所以 PipePipe 无法正确排列旧视频。你可以按原始顺序、时长或名称排序；请看[对列表排序](/zh/user-guide/core-features#sort-a-list)。

**在线播放列表不完整。** 滚动到末尾以加载其余内容，或者开启**设置 > 高级 > 加载完整播放列表**。

## 历史和播放位置 {#history-and-positions}

- **视频总是从头开始。** 检查**设置 > 历史和缓存**中的**恢复播放**是否开启，并确认**设置 > 高级**中的**总是从头开始播放**已关闭。
- **无法把整个频道标记为已观看。** PipePipe 没有这个功能。
- **要删除许多条目，** 请打开历史，再打开 **⋮** 菜单：可以按日期筛选、选择多个项目，或全部清除。

## 报告媒体库问题 {#report-a-problem-with-your-library}

```text
PipePipe 版本和设备（包括内存大小）：
本地播放列表还是在线播放列表？频道或播放列表的地址：
订阅数量：
快速模式是否开启：
你看到的情况，以及错误报告（如果有）：
```

请不要公开完整的订阅列表。

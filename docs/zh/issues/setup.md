# 安装、更新与备份

## 先更新 {#update-first}

许多被报告的问题在新版本中已经修复。把你的版本与 [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases) 对照，更新并重启 PipePipe，然后再试。

<div class="screenshot-callout" role="img" aria-label="PipePipe 更新设置，突出显示“显示预发行版本”和“检查更新”">
  <img src="/screenshots/pipepipe-updates-5.5.0-api36.png" alt="Android 16 上的 PipePipe 更新设置">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="545" width="1056" height="190" rx="28" />
    <circle class="callout-number" cx="760" cy="545" r="42" /><text x="760" y="545">1</text>
    <rect class="callout-box" x="12" y="790" width="1056" height="175" rx="28" />
    <circle class="callout-number" cx="760" cy="790" r="42" /><text x="760" y="790">2</text>
  </svg>
</div>

***1** 同时提示测试版本。**2** 立即检查新版本。*

如果某个 issue 写着 “fixed in beta” 或 “fixed in the next version”，请安装它所指明的那个版本。安装前先做好[备份](/zh/user-guide/backup-and-restore)，等稳定版本包含该修复后再换回来。

### 没有提示新版本 {#the-new-version-is-not-offered}

- 你是从 F-Droid 或 IzzyOnDroid 安装的：它们发布的时间可能比 GitHub 稍晚。请等待，或查看 GitHub Releases 上的日期。
- 你在等待测试版：开启**设置 > 更新 > 显示预发行版本**。
- PipePipe 会提醒你，但不会自动安装更新。请从第一次安装时使用的来源安装。

## 安装问题 {#installation-problems}

### “未安装应用”或“解析软件包时出现问题” {#app-not-installed-or-there-was-a-problem-parsing-the-package}

1. 检查 Android 版本。PipePipe 需要 **Android 7.0 或更高版本**。
2. 确认选对了文件：几乎所有手机用 `arm64-v8a`，很旧的手机和许多电视盒子用 `armeabi-v7a`。[安装页面](/zh/user-guide/installation#which-file-to-download)会帮助你选择。
3. 重新下载文件：下载中断也会出现同样的提示。

### 更新与已安装的应用冲突 {#the-update-conflicts-with-the-installed-app}

Android 只接受与已安装应用使用相同密钥签名的更新，也不接受比现在更旧的版本。GitHub、F-Droid 和 IzzyOnDroid 发布的 PipePipe 使用相同的签名，所以可以互相更换。被人修改过的文件会被拒绝。

1. 对照两个版本号。F-Droid 和 IzzyOnDroid 有时比 GitHub 稍慢。
2. 从[任意一个官方来源](/zh/user-guide/installation#where-to-get-it)重新下载文件。
3. 仍被拒绝？你手机上的 PipePipe 可能不是官方版：请[对照它的签名](/zh/user-guide/official-app#_4-the-signature)。
4. 如果确实不是，请[导出你的数据](/zh/user-guide/backup-and-restore)，并确认文件确实存在。然后卸载该应用，安装官方文件，再导入数据。

::: warning 卸载会删除一切
订阅、历史和播放列表会随应用一起消失。没有导出数据之前，切勿卸载。
:::

### 安装之后出现两个相似的应用 {#two-similar-apps-after-the-installation}

你安装了 PipePipe，但旧的应用还在，名称也不同：那是非官方版。对 Android 来说，它们是两个不同的应用，互相不会更新。请看[你安装了非官方版](/zh/user-guide/official-app#you-installed-a-copy)。

### PipePipe 一打开就关闭 {#pipepipe-closes-as-soon-as-it-opens}

直接更新 PipePipe，不要卸载。如果仍然会关闭，请附上错误报告来报告问题。

## 导入问题 {#import-problems}

导入会**替换**你的历史、订阅和播放列表。尝试任何操作之前，请先导出当前状态。

- **导入 NewPipe 备份失败或崩溃。** 在 NewPipe 中重新导出一次，再导入新的文件。混合了两个数据库的文件无法修复。
- **缺少订阅。** 看看它们属于哪个服务：SoundCloud、Bandcamp、PeerTube 和 media.ccc.de 需要安装[插件](/zh/user-guide/plugins)。
- **定时备份失败。** 重新选择它的文件夹；请看[备份与恢复](/zh/user-guide/backup-and-restore#scheduled-backup-failed)。

两台设备之间没有同步功能。你可以开启定时备份，让 Syncthing 之类的应用复制该文件夹，需要时再在另一台设备上导入文件。

## 报告时写什么 {#what-to-report}

切勿把备份附加到公开的 issue 中：里面有你的历史。

```text
PipePipe 版本及来源：
Android 版本和设备：
之前安装的版本：
提示消息原文：
出问题之前你做了什么：
```

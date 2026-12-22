# 安装与更新

PipePipe 不在 Google Play 上架。你可以从下面任意一个来源安装，之后最简单的做法是继续用同一个来源更新。

::: warning 来自 Google Play 的应用不是 PipePipe
有些应用换了名字重新打包 PipePipe，有的还加了广告。它们与本项目没有任何关系。[这是官方版 PipePipe 吗？](./official-app)会教你如何辨认，以及如何在不丢失订阅的情况下换回官方版。
:::

## 开始之前 {#before-you-start}

你需要 **Android 7.0 或更高版本**。查看方法：打开 Android 的**设置**，找到**关于手机**，再看 **Android 版本**。

新版本的 PipePipe 无法安装在 Android 6 上。旧版本仍然保留在发布页面，但不再得到修复，而 YouTube 变化太频繁，它们很难一直正常工作。

## 下载哪个文件 {#which-file-to-download}

每个版本都包含几个以 `.apk` 结尾的文件。它们是同一个应用，只是针对不同的处理器。你只需要其中一个。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/which-apk.svg-->
</div>

- **arm64-v8a** 适合几乎所有手机和平板。先试这个。
- **armeabi-v7a** 适合很旧的手机，以及许多电视盒子和电视棒。
- **x86_64** 和 **x86** 适合电脑和 Android 模拟器。

选错了也不会损坏任何东西：Android 会拒绝安装，你再换一个就行。

## 从哪里获取 {#where-to-get-it}

### GitHub Releases {#github-releases}

1. 在手机上打开 [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases)。
2. 选择**没有**标记 **Pre-release** 的最新版本。
3. 在 **Assets** 下，点按适合你设备的文件。
4. 打开下载好的文件。Android 可能会要求你允许浏览器安装应用：点按**设置**，开启**允许从此来源安装应用**，然后确认。

<div class="screenshot-callout" role="img" aria-label="GitHub 上 PipePipe 某个版本的文件列表，突出显示 arm64-v8a 文件">
  <img src="/screenshots/pipepipe-github-assets-5.7.1-api36.png" alt="GitHub 上的 PipePipe 文件列表">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="70" y="1530" width="940" height="260" rx="28" />
    <circle class="callout-number" cx="960" cy="1530" r="42" /><text x="960" y="1530">1</text>
  </svg>
</div>

***1**：适合几乎所有手机和平板的文件。*

新版本最先在这里发布。

### Obtainium {#obtainium}

[Obtainium](https://github.com/ImranR98/Obtainium/releases) 会替你关注 GitHub 并安装更新，不需要应用商店账户。把 `https://github.com/InfinityLoop1308/PipePipe` 添加为来源，第一次使用时请对照[下文](#verify-the-apk)的签名证书。

### F-Droid 和 IzzyOnDroid {#f-droid-and-izzyondroid}

[F-Droid](https://f-droid.org/packages/InfinityLoop1309.NewPipeEnhanced/) 和 [IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/InfinityLoop1309.NewPipeEnhanced) 会自动为你的设备选择合适的文件。它们发布新版本的时间可能比 GitHub 稍晚。

## 更新 {#update}

请从安装时使用的来源更新。订阅、历史和设置都会保留，不需要先卸载。

GitHub、F-Droid 和 IzzyOnDroid 发布的 PipePipe 使用相同的签名，所以你也可以直接更换来源，不必卸载。Android 只是不允许退回到比现在更旧的版本：这时请等新来源跟上版本再更新。

有新版本时，PipePipe 可以通知你。打开**设置 > 更新**：第一个开关会在有新版本时显示通知，**检查更新**则会立即检查。它只负责提醒，不会自动安装任何东西。

同一页面上的**显示预发行版本**还会提示测试版本。除非你想试用某个修复，否则请保持关闭；开启之前，请先做好[备份](./backup-and-restore)。

## 验证 APK {#verify-the-apk}

这项检查是可选的，用来确认文件确实来自 PipePipe。所有来源、所有版本的签名都相同。

**使用 AppVerifier。** 复制下面两行，点按 **Verify APK File** 并选择文件，然后点按 **Verify from clipboard**。结果必须是 **SUCCESS**。[这是官方版 PipePipe 吗？](./official-app#_4-the-signature)配有图片说明，也介绍了如何检查已经安装的应用。

```text
InfinityLoop1309.NewPipeEnhanced
DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
```

**使用 Obtainium。** 它接受不带冒号的 SHA-256，作为允许的签名密钥：

```text
dec73429ce2563275f5ed19825e44652b32b363a46f38bdff9ad6dcde4842d88
```

安装被拒绝？请看[安装、更新与备份](/zh/issues/setup#installation-problems)。

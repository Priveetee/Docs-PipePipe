# 这是官方版 PipePipe 吗？

有些应用使用 PipePipe 的代码，换了名字发布在 Google Play 等平台上，有的还加了广告。它们**与 PipePipe 没有任何关系**：本项目没有开发它们，没有发布它们，也无法为它们提供帮助。维护者在[官方警告](https://github.com/InfinityLoop1308/PipePipe/issues/3293)（英文）中说明了情况。

本页帮助你检查手上的应用，并在保留订阅的情况下换成官方版。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/official-app.svg-->
</div>

## 官方应用 {#the-official-app}

| | 官方版 PipePipe |
| --- | --- |
| 名称 | **PipePipe** |
| 价格 | 免费、没有广告、开源 |
| 发布位置 | [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases/latest)、[F-Droid](https://f-droid.org/packages/InfinityLoop1309.NewPipeEnhanced/)、[IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/InfinityLoop1309.NewPipeEnhanced) |
| Google Play | **没有上架** |
| 包名 | `InfinityLoop1309.NewPipeEnhanced` |

**包名**是 Android 给应用起的技术名称。标题和图标很容易模仿，所以包名是更可靠的线索。

GitHub 账户以 **1308** 结尾，包名里则是 **1309**：两者都是对的。`NewPipeEnhanced` 也很正常，因为 PipePipe 源自 NewPipe。

在 GitHub 上下载之前，请先核对地址：

<div class="screenshot-callout" role="img" aria-label="GitHub 发布页面，突出显示地址和项目名称 InfinityLoop1308 / PipePipe">
  <img src="/screenshots/pipepipe-github-release-5.7.1-api36.png" alt="GitHub 上的 PipePipe 官方发布页面">
  <svg viewBox="0 0 1080 1500" aria-hidden="true">
    <rect class="callout-box" x="122" y="150" width="560" height="126" rx="28" />
    <circle class="callout-number" cx="700" cy="150" r="42" /><text x="700" y="150">1</text>
    <rect class="callout-box" x="36" y="470" width="566" height="100" rx="28" />
    <circle class="callout-number" cx="640" cy="520" r="42" /><text x="640" y="520">2</text>
  </svg>
</div>

***1**：网站是 github.com。**2**：项目是 InfinityLoop1308 / PipePipe。*

::: info “支持该项目”不是广告
更新之后，官方应用可能会显示带有 Ko-fi 链接的**支持该项目**消息，或者一条**公告**。它们来自 PipePipe 项目本身。你可以点按**不**，然后像以前一样继续使用。
:::

## 已知的非官方版 {#known-copies}

| 显示的名称 | 包名 |
| --- | --- |
| Tube Video Downloader &Mp3，或 Video Downloader | `com.video.downloader.ttypldre` |
| SuperVideo | `com.video.downloader.eopiu` |
| TubeDownloader | `com.tubeDownloader.video.dfdoo` |

请对照包名，而不是标题：发布者随时可以更改标题，因此可能与此表不同。

这份列表并不完整：你的应用不在其中，并不能证明它是官方版。新发现的名称会补充到[官方警告](https://github.com/InfinityLoop1308/PipePipe/issues/3293)中。

## 检查你的应用 {#check-your-app}

一共四项检查，从最快的到最可靠的。只要其中一项表明它是非官方版，就可以停下来了。

### 1. 名称 {#_1-the-name}

官方应用名叫 **PipePipe**。如果是别的名称，那就是另一个应用，即使界面看起来一样。

这并不意味着所有相似的应用都不好。例如 NewPipe 看起来很像，是因为 PipePipe 源自它；它是一个独立的项目，有自己的帮助渠道。

名为 **PipePipe Debug** 的应用是测试版本。只有当你为了试用某个修复而特意安装过，才会有它。

### 2. 来源 {#_2-where-it-came-from}

1. 长按应用图标，然后点按**应用信息**。
2. 拉到页面最底部，找到**应用详情**。
3. 查看**应用安装来源**一行。

<div class="screenshot-callout" role="img" aria-label="Android 应用信息页面底部，突出显示 App installed from Chrome 一行">
  <img src="/screenshots/pipepipe-app-info-5.7.1-api36.png" alt="Android 中 PipePipe 的应用信息页面">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="30" y="2010" width="1020" height="172" rx="28" />
    <path class="callout-arrow" d="M 860 1880 C 800 1910, 730 1950, 660 2000" />
    <circle class="callout-number" cx="890" cy="1860" r="42" /><text x="890" y="1860">1</text>
  </svg>
</div>

***1**：这个 PipePipe 是用 Chrome 下载的（图中的手机使用英文）。*

| 你看到的内容 | 含义 |
| --- | --- |
| Google Play 商店 | 这不是 PipePipe |
| F-Droid | 好迹象，PipePipe 在那里发布 |
| Obtainium | 如果你添加的来源是 `https://github.com/InfinityLoop1308/PipePipe`，就是官方版 |
| Chrome、其他浏览器、文件管理器 | 取决于下载网站：请继续下一项检查 |
| 什么都没有 | Android 不知道来源：请继续下一项检查 |

不同品牌的手机，文字可能略有不同。

### 3. 包名 {#_3-the-package-name}

它必须与下面完全一致：

```text
InfinityLoop1309.NewPipeEnhanced
```

Android 的设置并不总会显示包名。你可以在这些地方看到它：

- **在 Google Play 页面上。** 查看浏览器中的地址：包名在 `id=` 后面。在 Play 商店应用中，分享该页面，然后查看链接。
- **在错误报告中。** 查看**安装包**（**Package**）一行。
- **在 AppVerifier 中。** 它写在每个应用名称的上方；请看[下一项检查](#_4-the-signature)。

<div class="screenshot-callout" role="img" aria-label="PipePipe 错误报告，突出显示 Package 一行">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="官方版 PipePipe 的错误报告">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="26" y="1159" width="1028" height="54" rx="16" />
    <path class="callout-arrow" d="M 880 1370 C 850 1330, 815 1280, 780 1232" />
    <circle class="callout-number" cx="900" cy="1405" r="42" /><text x="900" y="1405">1</text>
  </svg>
</div>

***1**：官方应用的包名。把这一行向左滑动，可以看到结尾。*

不必等到真正出错，也能打开这个页面：

1. 开启**设置 > 高级 > 允许在错误面板中报告所有类型的错误**，它在页面的最后一行。
2. 关闭 Wi-Fi 和移动数据，然后打开一个视频。
3. 点按**报告**。只要你不按页面底部的按钮，就不会发送任何内容。
4. 返回，然后重新打开网络。

### 4. 签名 {#_4-the-signature}

这是最可靠的检查。开发者用一把保密的密钥为应用签名，其他人无法做出相同的签名。非官方版可以照搬 PipePipe 的名称、图标，甚至包名，但无法照搬它的签名。

[AppVerifier](https://github.com/soupslurpr/AppVerifier) 会替你比对。它是一款免费的开源应用，界面为英文，不需要联网，要求 Android 9 或更高版本。你可以从 [Accrescent](https://accrescent.app/app/dev.soupslurpr.appverifier) 或[它的 GitHub 页面](https://github.com/soupslurpr/AppVerifier/releases/latest)安装，第一次打开时需要接受它的条款。

1. 复制下面两行，两行都要：

   ```text
   InfinityLoop1309.NewPipeEnhanced
   DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
   ```

2. 打开 AppVerifier，点按 **App List**，找到要检查的应用。
3. 点按它的名称，然后点按 **Verify from clipboard**。
4. 查看底部的 **Verification Status**。

<div class="screenshot-callout" role="img" aria-label="AppVerifier 应用列表，突出显示 PipePipe 的包名">
  <img src="/screenshots/appverifier-list-api36.png" alt="AppVerifier 应用列表，其中有 PipePipe Debug 和 PipePipe">
  <svg viewBox="0 0 1080 800" aria-hidden="true">
    <rect class="callout-box" x="24" y="548" width="1032" height="166" rx="28" />
    <circle class="callout-number" cx="960" cy="548" r="42" /><text x="960" y="548">1</text>
  </svg>
</div>

***1**：官方应用，包名在名称上方。另一个以 `.debug` 结尾，是测试版本。*

<div class="screenshot-pair">
<div class="screenshot-callout" role="img" aria-label="官方版 PipePipe 在 AppVerifier 中显示 SUCCESS">
  <img src="/screenshots/appverifier-success-api36.png" alt="AppVerifier 对官方版 PipePipe 显示 SUCCESS">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="224" y="1880" width="632" height="168" rx="80" />
    <circle class="callout-number" cx="930" cy="1964" r="48" /><text x="930" y="1964">1</text>
  </svg>
</div>
<div class="screenshot-callout" role="img" aria-label="不是官方版 PipePipe 的应用在 AppVerifier 中显示 FAILURE">
  <img src="/screenshots/appverifier-failure-api36.png" alt="AppVerifier 对另一个应用显示 FAILURE">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="248" y="1880" width="584" height="168" rx="80" />
    <circle class="callout-number" cx="906" cy="1964" r="48" /><text x="906" y="1964">2</text>
  </svg>
</div>
</div>

- **1，绿色的 SUCCESS**：这是官方版 PipePipe。
- **2，红色的 FAILURE**：这不是官方应用；图中比对的是测试版本。下结论之前，请确认你完整复制了两行。
- **Internal Database Status: NOT FOUND** 是正常的。AppVerifier 有自己的应用列表，PipePipe 不在其中。只需要看底部的状态。

**安装文件之前**，也可以做同样的检查：在 AppVerifier 中点按 **Verify APK File**，选择下载好的文件，然后点按 **Verify from clipboard**。

## 你安装了非官方版 {#you-installed-a-copy}

不要马上删除它：先取回你的订阅。我们没有试用过这些应用，所以它们的菜单可能与下面的不同。

1. **保存订阅。** 在该应用中找到**设置 > 备份 > 导出订阅**，并保存文件。不要使用完整的数据库，因为它可能把该应用的设置带进新应用。如果没有这个菜单，请记下你关注的频道。
2. **退出登录。** 如果你在该应用中登录过 YouTube 或其他服务，请先在那里退出登录。然后查看[已连接到你 Google 账户的设备](https://support.google.com/accounts/answer/3067630)，退出你不认识的会话。
3. **检查付款。** PipePipe 是免费的。如果你在该应用中付过费，钱付给了它的发布者。卸载应用不会停止 Google Play 订阅，你需要[自行取消](https://support.google.com/googleplay/answer/7018481)。
4. **卸载该应用。** 安装 PipePipe 不会替换它：对 Android 来说，它们是两个不同的应用。
5. **安装官方应用**，来源请看[安装页面](./installation#where-to-get-it)。
6. **恢复订阅**：使用**设置 > 备份 > 导入订阅**。打开几个频道，确认内容都在。

PipePipe 项目无法保证这些应用的行为，无论是安全还是隐私方面。

## 寻求帮助 {#asking-for-help}

- **你使用的是非官方版。** 请联系它的发布者；在 Google Play 上，联系方式就在应用页面上。这些应用保留了 PipePipe 的错误报告功能，所以可能会建议你写信给 PipePipe 项目。那不是正确的地方：本项目无法修复不是由它发布的应用。
- **你使用的是官方应用。** 请看[报告问题](/zh/issues/reporting)。

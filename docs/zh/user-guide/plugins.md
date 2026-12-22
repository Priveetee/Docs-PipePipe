# 插件

PipePipe 自带 YouTube、BiliBili 和 NicoNico。其他服务都是插件，也就是在应用内安装的小型扩展。

**SoundCloud、Bandcamp、PeerTube 和 media.ccc.de 都是插件。** 如果更新之后其中某个服务从应用里消失了，安装对应的插件就能找回来，订阅和历史也都还在。

## 安装插件 {#install-a-plugin}

1. 打开**设置 > 插件**，开启**允许使用插件**。
2. 阅读警告，然后点按**启用**。
3. 在**可用**下，点按你想要的服务，再点按**安装**。
4. PipePipe 提示时，点按**重启**。插件要重启之后才会生效。

<div class="screenshot-callout" role="img" aria-label="插件设置，突出显示“允许使用插件”和“可用”列表">
  <img src="/screenshots/pipepipe-plugins-5.6.2-api36.png" alt="Android 16 上的插件设置">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="322" width="1056" height="236" rx="28" />
    <circle class="callout-number" cx="900" cy="322" r="42" /><text x="900" y="322">1</text>
    <rect class="callout-box" x="12" y="1150" width="1056" height="1140" rx="28" />
    <circle class="callout-number" cx="900" cy="1150" r="42" /><text x="900" y="1150">2</text>
  </svg>
</div>

***1** 用来允许插件。**2** 列出可以安装的插件。*

然后打开侧边菜单（**☰**），点按顶部当前服务的名称：新服务就在列表里。

<div class="screenshot-callout" role="img" aria-label="侧边菜单中的服务列表，突出显示 PeerTube 实例">
  <img src="/screenshots/pipepipe-services-5.6.2-api36.png" alt="侧边菜单，显示 YouTube、BiliBili、NicoNico 和一个 PeerTube 实例">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="935" width="745" height="120" rx="28" />
    <circle class="callout-number" cx="697" cy="935" r="42" /><text x="697" y="935">1</text>
  </svg>
</div>

***1** 是 PeerTube 插件，以它所连接的站点名称显示。*

如果你的订阅或播放列表需要某个尚未安装的插件，PipePipe 会在启动时提示你安装（**需要插件**）。

::: warning 只安装你信任的插件
插件拥有与 PipePipe 本身相同的权限，包括你的登录信息。最初列出的插件来自 PipePipe 项目。你从其他仓库添加的插件，PipePipe 不会审查。
:::

## 打开插件服务的链接 {#open-a-link-from-a-plugin-service}

SoundCloud 或 PeerTube 的链接不会从浏览器直接打开 PipePipe。请使用**分享**，然后选择 PipePipe。

## 使用其他 PeerTube 站点 {#use-another-peertube-site}

PeerTube 由许多独立的站点组成，这些站点称为实例。插件一开始只带一个。要添加你自己的实例：

1. 打开**设置 > 内容 > PeerTube 实例**。安装插件后才会出现这一项。
2. 点按添加按钮，输入站点地址，地址必须以 `https://` 开头。
3. 在侧边菜单中，点按 PeerTube 站点旁边的小箭头，即可在各个实例之间切换。

## 添加更多插件 {#add-more-plugins}

在“插件”页面底部的**仓库**下：

- **添加 awesome-pipepipe-plugins** 会添加一个由社区维护的列表；
- **添加仓库**可以填写其他任何仓库的地址，只要它以 `https://` 开头。

仓库只会补充**可用**列表。在你点按之前，不会安装任何东西。标记为成人内容的插件默认隐藏，除非你开启**显示 NSFW 插件**。

## 更新或移除插件 {#update-or-remove-a-plugin}

打开**设置 > 插件**，在**已安装**下点按该插件。有新版本时会出现**更新**；**卸载**会移除插件，但保留你在该服务上的订阅和历史。之后请重启 PipePipe。

## 出问题的时候 {#when-something-goes-wrong}

| 你看到的情况 | 怎么办 |
| --- | --- |
| 插件已安装，但菜单里没有这个服务 | 完全重启 PipePipe。 |
| **需要更新版本的 PipePipe** | 先更新 PipePipe，再安装插件。 |
| **该插件现在使用不同的密钥签名** | 发布者变了。如果你信任新的发布者，请先卸载插件，再重新安装。 |
| **已被仓库维护者撤回** | 卸载它。 |
| 切换服务时 PipePipe 崩溃，或服务列表不正确 | 更新插件和 PipePipe，然后重启。如果问题依旧，卸载最后添加的那个插件。 |
| 某些 SoundCloud 曲目始终无法播放 | 它们受 SoundCloud 保护（DRM），PipePipe 无法播放；其他曲目正常。 |

如果问题只出现在某一个插件上，请报告给该插件的作者：错误页面提供**向插件作者报告**。对于上面提到的四个服务，请报告给 PipePipe。

想添加一个服务？请从[插件指南](/zh/plugin-guide/)开始。

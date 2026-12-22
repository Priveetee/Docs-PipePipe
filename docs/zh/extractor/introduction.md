# 提取器

Android 应用和**提取器**各司其职。提取器是一个独立的 Java 库，负责针对各个服务的请求、解析和结构化结果：视频及其流、频道及其标签页、播放列表、一页搜索结果，或一组评论。应用提供网络下载器，并把这些结果变成界面、播放和下载。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/extractor-overview.svg-->
</div>

它最初是 NewPipe 提取器的一个分支，包路径（`org.schabi.newpipe.extractor`）仍保留着这一痕迹。这一点说一次就够了，然后可以放到一边：两个代码库早已大相径庭。服务、抽象、解析和行为都有很大差别，因此 NewPipe 的文档、issue 和补丁很少能直接套用到 PipePipe 上。请把它当作一个独立的代码库，而不是 NewPipe 的镜像。

PipePipe 的应用仓库在构建应用版本时，会集成这两个组件的特定修订。想知道某个版本包含哪些修订，请看 [PipePipe 应用仓库](https://github.com/InfinityLoop1308/PipePipe)；阅读库本身时，请使用最新的 [PipePipeExtractor 源码](https://github.com/InfinityLoop1308/PipePipeExtractor)。YouTube 的提取过程见[深入 YouTube](./youtube-service)；SABR 同时涉及提取器和 Android 播放器，见 [SABR 指南](/zh/developer-guide/introduction)。

这个模块是自成一体的。它可以单独构建，不需要 Android 应用，只依赖由宿主提供的一个小小的 `Downloader` 抽象。

目前内置的服务有 YouTube、BiliBili 和 NicoNico。SoundCloud、Bandcamp、PeerTube 和 media.ccc.de 现在是基于同一套 API 构建的[插件](./plugins)，任何人都可以用这种方式添加其他服务。每个服务都是同一组接口的独立实现。这就是整个设计思路：其余代码都面向抽象编写，绝不针对某个具体网站。无论后端是 YouTube 还是 SoundCloud，“获取这个视频的流”都是同一个调用，各服务的复杂细节都留在接口背后。

这种统一性也正是提取器较为脆弱的原因。接口是稳定的，接口背后的网站却不是。某个服务可能一夜之间改变布局或 API，导致该服务的提取失效，而其他服务照常工作。这里的大部分工作，就是让每个服务跟上一个从未同意被解析的网站，其中 YouTube 最为典型。

## 本部分的内容 {#what-this-section-covers}

这是一次面向开发者的导览，介绍提取器是如何构建的，适合阅读代码的贡献者。

- [架构](./architecture)：入口 `StreamingService`，以及由它派生的一系列提取器。
- [提取流程](./extraction-flow)：从一个 URL 到完整的 `StreamInfo`，中间发生了什么。
- [流与传输](./streams-and-delivery)：提取完成后如何描述媒体，也就是播放器所使用的流、格式和 `DeliveryMethod`。这里也是它与 SABR 衔接的地方。

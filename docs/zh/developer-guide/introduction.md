# SABR

本部分介绍 SABR，即 YouTube 现在用来传输媒体的协议，以及保护受限流的认证机制。

SABR 是 Server Adaptive BitRate 的缩写，YouTube 越来越多地用这种传输协议取代普通的媒体 URL。如果你在开发或维护 YouTube 提取器，它就很重要，因为它改变了整个工作方式。

实现分布在两个仓库中。[提取器](https://github.com/InfinityLoop1308/PipePipeExtractor)构建服务请求并解析服务响应，包括 SABR/UMP 数据。[Android 客户端](https://github.com/InfinityLoop1308/PipePipeClient)协调播放、管理 SABR 会话，并把解析出的格式接入媒体播放器。发布的版本使用哪些修订，由应用仓库决定。想了解某个具体的行为或限制，请查看所链接的源码和 issue 历史，不要以为只改提取器就能改变播放行为。例如，[issue #2973](https://github.com/InfinityLoop1308/PipePipe/issues/2973) 和[客户端 PR #99](https://github.com/InfinityLoop1308/PipePipeClient/pull/99) 记录了长视频分段数量的一个案例，页面上可以看到当前状态。YouTube 会不断改变这一流程，因此本指南侧重于架构，实现细节则链接到最新的源码。

代码中值得从这里看起的文件，有提取器的 [`SabrResponseDecoder.java`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/60fbf00ea3e4bad4570b1788195008f73d46d0e6/extractor/src/main/java/org/schabi/newpipe/extractor/services/youtube/sabr/protocol/SabrResponseDecoder.java) 和 [`YoutubeSabrSession.java`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/60fbf00ea3e4bad4570b1788195008f73d46d0e6/extractor/src/main/java/org/schabi/newpipe/extractor/services/youtube/sabr/YoutubeSabrSession.java)，以及客户端的 [`SabrDashMediaSource.java`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/player/datasource/SabrDashMediaSource.java)。

以前的方式基本上是无状态的：解析出 URL 或清单，然后下载字节。SABR 则是一场对话。客户端打开一个会话，不断与服务器通信，发送当前的播放状态，并分成小块接收媒体，直到播放结束。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/sabr-pipeline.svg-->
</div>

上面的流程图概括了整个过程。客户端从播放器响应中读取流配置，构建请求并发送。服务器用 UMP 正文作答，其中包含带类型的部分，有些是媒体，有些是对下一次请求的指示。只要媒体不断到达，客户端就会组装音频和视频。当服务器判定流受到保护时，会停止发送媒体，直到客户端出示有效的来源证明（Proof of Origin）令牌。

## 本部分的内容 {#what-this-section-covers}

这里从开发者的角度介绍 SABR 的工作方式，内容来自我们研究过程中的观察，分为几页。

想了解背景，即 YouTube 为什么转向 SABR，以及分析止步于何处，请看 [SABR 的由来](./sabr-origins)。

协议本身包括请求、UMP 响应，以及客户端在多次调用之间保留的会话状态，见 [SABR 协议](./sabr-protocol)。

保护机制是更难的部分。受保护的媒体由名为 BotGuard 的认证系统把关。它如何构建、为什么如此难以分析，见[深入 BotGuard](./sabr-botguard)。认证实际如何进行，以及来源证明令牌是什么，见[认证](./sabr-attestation)。

## 关于范围 {#a-note-on-scope}

这里只停留在逻辑层面：概念、结构和流程，而不涉及确切的常量、内部名称或字节级布局。那些内容随版本变化，非常脆弱，理解 SABR 的工作方式也并不需要它们。目标是把这个系统讲清楚，让社区能够讨论如何正当地集成它。

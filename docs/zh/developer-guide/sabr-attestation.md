# 认证

要让服务器返回受保护的媒体，SABR 需要在请求上下文中携带来源证明令牌。本页在逻辑层面说明该令牌从何而来，以及服务器端如何表现。本页不介绍如何伪造令牌；正如后文所说，从客户端本来也做不到。

## 流程 {#the-flow}

获取令牌需要一连串步骤：客户端获取质询，运行它，把结果发送给 Google，取回完整性令牌，再生成绑定到特定视频的令牌。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/attestation-flow.svg-->
</div>

首先，客户端从 YouTube 获取认证质询。质询在 BotGuard 中运行，也就是[深入 BotGuard](./sabr-botguard) 中介绍的虚拟机，它会检测环境并生成快照。快照发送到 Google 的 GenerateIT 端点，该端点检查快照并返回完整性令牌。客户端用完整性令牌生成来源证明令牌，并把它放入播放器请求和 SABR 请求上下文。

## 服务器返回什么 {#what-the-server-returns}

从外部观察，GenerateIT 有几种一贯的表现，在集成时值得了解。

有效的快照会换回一个令牌及其有效期，大约十二小时。同一份有效的快照可以重复使用，并非一次性的。快照无效或被截断时，端点不会以 HTTP 错误失败，而是返回不含真正令牌的降级响应。因此，集成时必须检查是否真的收到了可用的令牌，而不能只凭状态码就认为成功。

有效期带来的一个好处是，一次认证可以分摊到许多视频上。你不需要为每个视频都运行整个质询。开销大的部分只运行一次，在完整性令牌有效期间，客户端都能由此为每个视频生成令牌。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/token-lifecycle.svg-->
</div>

## PipePipe 的做法 {#how-pipepipe-does-it}

整个流程都在应用中的 [`LocalDomPoTokenProvider.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/youtube/LocalDomPoTokenProvider.kt) 里，因为它需要 WebView：

- **质询来自 YouTube 首页。** 同一个页面还说明令牌必须绑定到什么：视频（`CONTENT`），或会话（`SESSION`），即访客数据或已登录账户的 Data Sync ID。
- **从首页到 GenerateIT 使用同一个 User-Agent**：WebView 自己的 User-Agent，去掉 `wv` 标记。随后的播放器请求发送 MWEB 的 User-Agent。前三个步骤中只要有一处不同，YouTube 就会一直要求认证。
- **生成器会一直保留**到有效期结束前一分钟，并在应用启动时提前准备好，这样视频就不必等待它。

令牌仍有可能被拒绝。这时，同一个生成器产生的所有令牌都会被拒绝，因此再从同一处取一个令牌重试毫无用处。[`SabrAttestationRetryHandler.java`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/youtube/SabrAttestationRetryHandler.java) 会丢弃该生成器，重置会话状态，并用新的生成器生成令牌，最多连续三次。收到第一份媒体后，三次机会就会恢复。

## 为什么无法离线完成 {#why-this-cannot-be-done-offline}

作为实现者，这是最需要记住的一点。

完整性令牌由 Google 的服务器签发，所用的密钥从不离开服务器。无论对客户端做多少逆向工程，都得不到该密钥。你可以理解 BotGuard 的每一层，却仍然无法自己签署令牌，因为按照设计，信任的根基就在服务器上。

所以，正确的集成不会伪造任何东西。它在真正的 JavaScript 运行时或 WebView 中运行真正的质询，像普通客户端那样把快照发送给 GenerateIT，并使用取回的令牌。理解协议能让集成更稳健，但不会、也无意把服务器排除在外。

## 这一切还会继续变化 {#this-will-keep-changing}

SABR 和 BotGuard 都在不断变化。YouTube 几乎肯定会继续修改它们，这里描述的部分内容也会随之过时。届时，本文档会跟着更新。请把它看作对一个仍在演变的系统的持续描述，而不是最终定论。

# SABR 的由来

先介绍一些背景：SABR 为什么存在，它到来之后改变了什么，以及对它的研究止步于何处。

## 它带来的问题 {#the-problem-it-created}

很长一段时间里，YouTube 的播放很容易提取：解析出媒体 URL 或清单，然后下载字节。后来这种方式开始失效，一波接一波，看似随机，其实不然。原本能播放的视频会突然以 “content not supported” 失败，有时是一整批，有时只出现在某些账户或地区。

以下几个报告很有代表性：

- [#2330：Content Not Yet Supported (SABR)](https://github.com/InfinityLoop1308/PipePipe/issues/2330)
- [#2272：“This content is not yet supported” when a YouTube link is pushed in](https://github.com/InfinityLoop1308/PipePipe/issues/2272)
- [#2318：most videos won't play for no reason randomly](https://github.com/InfinityLoop1308/PipePipe/issues/2318)

原因并不是解析器不稳定，而是 YouTube 把媒体传输迁移到了 SABR，并且对越来越多的视频完全不再提供可用的普通媒体 URL。没有东西可以解析，旧的提取模式就无从下载，唯一诚实的回答就是“不支持”。解决办法不是打个补丁，而是理解一个新的协议。

## SABR 改变了什么 {#what-sabr-changed}

SABR 不是一次下载，而是一场对话。客户端打开一个会话，不断与服务器通信：客户端发送当前的播放状态，服务器返回小块的媒体以及对下一次请求的指示，如此反复，直到播放结束。细节见 [SABR 协议](./sabr-protocol)。

协议这一侧，现在已经比较清楚，也有公开的实现。更难的是保护层：对某些视频，服务器会停止发送媒体，直到客户端用有效的来源证明令牌证明自己。大部分难点都在这里，见[深入 BotGuard](./sabr-botguard) 和[认证](./sabr-attestation)。

## 分析止步于何处 {#where-the-analysis-stops}

理解了认证之后，自然会问：能不能完全离线地生成令牌，不需要浏览器参与？不能。按照设计，签署令牌的密钥保存在服务器上。即使你完全理解客户端的每一层，那个密钥也仍然不属于你。

因此，本文档有意止步于此。这既不是死胡同，也不是缺失的一章。正当的集成会运行真正的质询，像普通客户端那样把结果发送出去，并使用返回的令牌。理解协议能让这种集成更可靠；它不会、也不应该把服务器排除在外。

## 致谢与先前的工作 {#credits-and-prior-work}

这些理解并非凭空而来。SABR 及其认证机制，早已由其他项目公开梳理过。本文档建立在他们的工作之上，这些项目值得一看，也值得点一颗星：

- [LuanRT/googlevideo](https://github.com/LuanRT/googlevideo)：SABR 流传输和 UMP 解析的参考实现。
- [LuanRT/BgUtils](https://github.com/LuanRT/BgUtils)：BotGuard 与来源证明令牌的流程。
- [FreeTube](https://github.com/FreeTubeApp/FreeTube)：真实客户端的请求结构和令牌处理。
- [Piped](https://github.com/TeamPiped/Piped)：请求结构、重定向处理和分段索引逻辑。
- [NewPipe / NewPipeExtractor](https://github.com/TeamNewPipe/NewPipeExtractor)：许多内容赖以建立的提取器基础。
- [Shaka Player](https://github.com/shaka-project/shaka-player)：已缓冲范围背后的分段索引概念。

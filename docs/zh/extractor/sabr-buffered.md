# 已缓冲范围与跳转

属于[提取器中的 SABR](./sabr)。目前的 PipePipeExtractor 既不拥有播放缓冲区，也没有 `YoutubeSabrStreamState`；这些策略位于构建 `YoutubeSabrRequest` 对象的应用层。

## 提取器提供什么 {#what-the-extractor-provides}

`YoutubeSabrRequest.Track` 可以携带两项由调用方维护的状态：

- 一个 `YoutubeSabrFormatTimeline`，从初始化数据解析而来，或根据已结束直播的直播元数据构建；
- `bufferedThrough`，即调用方想要报告的最后一个连续序号。

当两者都存在，并且 `bufferedThrough` 已达到时间线的第一个序号时，`YoutubeSabrRequestHelper` 会写入一个 `bufferedRange`，从第一个序号的开始到最后一个序号的结束。对普通视频来说，这意味着从时间零、分段索引 1 开始；已结束的直播则可以从更晚的位置开始。timescale 为 `1000`。如果没有时间线，就不会为该轨道写入已缓冲范围。

这种做法有意保持保守：调用方不得报告越过空洞的范围。如果前面的分段缺失，却报告了更后面的序号，服务器可能会跳过缺失的媒体，导致读取端卡住。

## 跳转 {#seeking}

跳转时，应用应该用 `YoutubeSabrFormatTimeline.getSequenceAt(timeMs)` 得出序号，酌情丢弃或保留自己缓存的分段，再用目标播放时间和如实的连续范围构建新的 `YoutubeSabrRequest.playback`。提取器中的 SABR 部分并不提供客户端缓存 API。

时间线查询的规则是：时间早于起点时，返回第一个序号；否则返回第一个结束时间晚于该时间的条目；如果时间超出索引，则返回最后一个已索引序号之后的一位。MP4 和 WebM 索引从格式的初始化字节解析而来，因此在得到有效的时间线之前，调用方不应声称能够精确跳转。

下一页：[会话驱动](./sabr-session)。

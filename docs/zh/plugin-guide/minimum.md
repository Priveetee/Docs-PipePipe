# 最小的插件

**目标：** 打开 PipePipe，搜索一位艺人，选择一段录像并播放。对大多数服务来说，这已经是一个有用的初版。一种搜索结果类型，加上每段录像一个可播放的来源，就足够了。

最简单的做法是先从一个分享链接开始。等这段录像能播放了，搜索只需要返回能以同样方式打开的链接即可。

## 注册一个服务 {#register-one-service}

在 [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate) 中选择 **Use this template**。模板已经为你创建了一个服务。请让以下几处保持一致：

- `plugin.json` 标识你的插件。选择一个永久的 `pluginId`，填写作者，并让 `entryClass` 指向重命名后的类。新服务不要填写 `legacyServiceId`。
- 入口类使用 PipePipe 分配的 id 返回你的服务。服务名称必须与清单中的 `name` 一致。声明你提供的媒体类型，例如播客是音频，演出录像是视频。
- 为服务提供网站地址。模板从一个设置中读取 `base_url`。如果网站地址固定，可以直接返回地址并删除该设置。如果网站必须有[账户](./settings#which-features-need-an-account)才能使用，请从一开始就加入登录。

## 把一个链接连到一个可播放的来源 {#connect-one-link-to-one-playable-source}

找一个真实的分享链接，假设是 `https://example.org/watch/42`。服务中与播放有关的两部分是 `getStreamLHFactory()` 和 `getStreamExtractor()`。

| 部分 | 对这段录像要提供什么 |
| --- | --- |
| 链接识别 | 接受网站的录像链接，提取 `42`，再把它还原为稳定的页面 URL。拒绝无关的 URL。 |
| 详情 | 标题、正确的流类型，以及年龄限制（如果有）。默认没有限制。对于录像，请提供以秒为单位的时长，[继续播放](./playback#resume)才能正常工作。 |
| 媒体 | 一个可播放的来源：同时包含画面和声音的 MP4、播客的音轨，或[放在正确位置](./playback#manifests)的 HLS 或 DASH 清单。只有视频轨是不够的。 |

没有图片或上传者信息时，请使用文档规定的空值；没有提供的流类型请返回空列表。例如，一个完整的 MP4 可以放在 `getVideoStreams()` 中，而不需要任何纯音频或纯视频条目。即使没有频道页面、评论、字幕和播放列表，应用也能播放它。

## 让录像可以被搜索到 {#make-recordings-searchable}

从一个搜索框和一个录像列表开始。例如，搜索 **Alice** 可以返回 *Alice at the Hall* 和 *Alice Live in Berlin*。这样，人们不需要知道标题或 URL，也能发现这两场演出。

模板中有两处搜索占位需要替换：

- `getSearchQHFactory()` 描述查询。请提供一个 id 为 `0` 的默认筛选项**全部**，应用打开搜索时请求的就是它。查询可以使用网站的默认排序。
- `getSearchExtractor()` 用输入的词获取匹配的录像。为每个结果提供标题、流类型和标准页面 URL。对于 *Alice at the Hall*，返回 `https://example.org/watch/42`，点按后就会打开你已经支持的那段录像。缩略图、艺人和时长有助于区分相似的演出。

等有人打开结果时，再去获取可播放的来源。这样，搜索二十场演出就不会额外产生二十个请求。如果网站把结果分页，请把查询和游标传给下一页。

搜索建议、高级筛选、频道结果和播放列表都可以以后再做。在需要浏览列表之前，保留模板中空的 `KioskList` 即可。

### 网站没有搜索接口怎么办？ {#what-if-the-site-has-no-search-endpoint}

如果目录很小，可以在本地用查询词匹配标题和艺人。如果网站只提供不断更新的列表，就把它做成**最近更新**浏览列表，让人们仍能发现录像。请说明本地搜索的范围，例如“搜索近期演出”。

如果完全无法搜索，应用仍会显示搜索入口。请保留默认筛选项，并让搜索提取器直接返回 `InfoItemsPage.emptyPage()`，不发送任何请求。这样可以避免异常，但人们也就无法用关键词查找，所以请说明在哪里可以浏览内容。

## 使用它 {#use-it}

[构建并安装插件](./testing#build-the-first-package)，重启 PipePipe，然后选择该服务。搜索一位艺人，从结果中打开一段录像。如果能播放，大多数人需要的核心功能就已经具备了。

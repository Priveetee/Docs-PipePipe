# 架构

提取器围绕每个服务一个抽象工厂来构建。其他一切（URL 处理、抓取、分页、构建模型）都以固定的结构挂在这个工厂上。这个结构只需学一次，之后每个服务读起来都一样。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/extractor-architecture.svg-->
</div>

## 启动：`NewPipe` 和 `ServiceList` {#bootstrap-newpipe-and-servicelist}

在库初始化之前，什么都无法工作。`NewPipe.init(Downloader d)` 在启动时调用一次（重载版本还接受 `Localization` 和 `ContentCountry`）。它会在全局保存下载器和默认本地化设置。

`ServiceList` 是 `StreamingService` 实例的注册表：其中有内置服务，每个都用固定的 `serviceId` 创建；也有[插件](./plugins)在运行时通过 `register()` 添加的服务。id 在多次运行之间保持不变，因此可以持久保存。查找通过 `NewPipe` 进行：

```java
NewPipe.getService(int serviceId)
NewPipe.getService(String serviceName)
NewPipe.getServiceByUrl(String url)   // asks each service if it accepts the URL
NewPipe.getServices()
```

每个 `Extractor` 都在构造函数中从 `NewPipe.getDownloader()` 获取下载器，所以在构建任何东西之前，必须先运行 `init()`。

## `StreamingService`：每个服务的工厂 {#streamingservice-the-per-service-factory}

服务是一个 `abstract class StreamingService`，用 `(int id, String name, List<MediaCapability>)` 构造。id 来自 `ServiceList`，插件的 id 则来自宿主，绝不会出自实现内部。它的 `ServiceInfo` 带有一组能力声明，其余代码在提供某项功能之前会先检查它们：

```java
enum MediaCapability { AUDIO, VIDEO, LIVE, COMMENTS, BULLET_COMMENTS, SPONSORBLOCK }
```

服务会给出两类对象。

**LinkHandler 工厂**，每种内容类型一个：

```java
abstract LinkHandlerFactory      getStreamLHFactory();
abstract ListLinkHandlerFactory  getChannelLHFactory();
abstract ListLinkHandlerFactory  getChannelTabLHFactory();
abstract ListLinkHandlerFactory  getPlaylistLHFactory();
abstract SearchQueryHandlerFactory getSearchQHFactory();
abstract ListLinkHandlerFactory  getCommentsLHFactory();
```

**提取器**，由 handler 构建：

```java
abstract StreamExtractor   getStreamExtractor(LinkHandler handler);
abstract ChannelExtractor  getChannelExtractor(ListLinkHandler handler);
abstract PlaylistExtractor getPlaylistExtractor(ListLinkHandler handler);
abstract SearchExtractor   getSearchExtractor(SearchQueryHandler handler);
abstract CommentsExtractor getCommentsExtractor(ListLinkHandler handler);
abstract SuggestionExtractor   getSuggestionExtractor();
abstract SubscriptionExtractor getSubscriptionExtractor();
abstract KioskList         getKioskList();
```

还有一些方便的重载版本，它们接受原始字符串并交给对应的工厂处理，因此调用方很少需要手动构建 handler：

```java
public StreamExtractor getStreamExtractor(String url) throws ExtractionException {
    return getStreamExtractor(getStreamLHFactory().fromUrl(url));
}
```

最后，`getLinkTypeByUrl(String url)` 会逐一询问各个 LinkHandler 工厂是否接受该 URL，并返回一个 `LinkType`（`NONE`、`STREAM`、`CHANNEL`、`PLAYLIST`）。应用正是用这种方式，把用户粘贴的任意链接交给正确类型的提取器。

## `LinkHandler`：输入 URL，输出稳定的 id {#linkhandler-urls-in-stable-ids-out}

`LinkHandler` 是一个不可变的三元组：原始 URL、规范化后的标准 URL，以及提取出的 id。`ListLinkHandler` 增加了内容筛选和排序；`SearchQueryHandler` 携带查询字符串。

识别工作由工厂完成：

```java
abstract String  getId(String url);
abstract String  getUrl(String id);
abstract boolean onAcceptUrl(String url);

public LinkHandler fromUrl(String url)  // acceptUrl() then build (canonical url + id)
public LinkHandler fromId(String id)    // the other direction
```

关键在于，识别和规范化发生在任何网络调用*之前*。杂乱的分享链接或移动版 URL，会变成标准 URL 加上稳定的 id，供后续流程放心使用。

## `Extractor`：生命周期的基类 {#extractor-the-lifecycle-base}

每个具体的提取器都继承 `Extractor`。基类持有三样东西：所属的 `service`、`linkHandler`，以及 `downloader`（在构造时从 `NewPipe.getDownloader()` 获得）。

标识信息是免费的，其余内容则需要抓取一次：

```java
getId(), getUrl(), getOriginalUrl(), getBaseUrl()   // delegate to linkHandler, no network
getName()                                            // abstract, needs the page
```

`fetchPage()` 是幂等的入口。它由 `pageFetched` 标志保护，只调用一次抽象方法 `onFetchPage(Downloader)`，具体提取器的所有 I/O 都在 `onFetchPage` 中完成。需要抓取数据的 getter 会先调用 `assertPageFetched()`，因此在抓取之前读取会抛出 `IllegalStateException`，而不是返回无意义的内容。

## `ListExtractor`：分页 {#listextractor-paging}

凡是返回列表的内容（频道、播放列表、搜索、评论）都继承 `ListExtractor<R extends InfoItem>`：

```java
abstract InfoItemsPage<R> getInitialPage();
abstract InfoItemsPage<R> getPage(Page page);   // a continuation
```

`InfoItemsPage` 把条目、下一页的 `Page` 令牌以及各条目的错误打包在一起，并提供 `hasNextPage()`。无法预先得知的数量用特殊值表示：`ITEM_COUNT_UNKNOWN`、`ITEM_COUNT_INFINITE`、`ITEM_COUNT_MORE_THAN_100`。

`StreamExtractor` 是例外：流是单个内容，所以它直接继承 `Extractor`，而不是 `ListExtractor`。

## 收集器：能容忍错误的模型构建 {#collectors-error-tolerant-model-building}

页面不会手动构建 `InfoItem`。对每个原始条目，它会包装一个轻量的 `InfoItemExtractor`（负责读取一张卡片的字段），然后调用：

```java
collector.commit(extractor);   // runs extract(); addItem() on success, addError() on ParsingException
```

这样，一张损坏的卡片只会进入 `getErrors()`，而不会拖垮整个页面；`getItems()` 返回所有解析成功的内容。这是有意的设计：各个服务不断改动页面结构，一个意外的条目应该只影响一行，而不是整个列表。

这一切的产物，就是应用所使用的 `Info` / `InfoItem` 模型。

---

以上是静态的全貌。想看这些部分如何处理一次真实的请求，从粘贴的 URL 到完整的 `StreamInfo`，请继续阅读[提取流程](./extraction-flow)。

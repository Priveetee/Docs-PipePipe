# 链接处理

每个提取器都由一个 `LinkHandler` 构建，而每个 `LinkHandler` 都来自一个工厂。这一层会在任何网络调用之前，把任意 URL 变成经过验证和规范化的 `(id, url)`。

## 各种 handler {#the-handlers}

`LinkHandler` 不可变、可序列化（`Serializable`），包含几个字符串：

```java
String getOriginalUrl();  String getUrl();  String getId();  String getBaseUrl();
```

`ListLinkHandler` 继承它，用于一切返回列表的内容，并增加了所选的筛选条件：

```java
List<FilterItem> getContentFilters();
List<FilterItem> getSortFilter();
```

`SearchQueryHandler` 继承 `ListLinkHandler`，并把查询词存放在 id 的位置：

```java
String getSearchString();   // == getId()
```

## 工厂 {#the-factories}

`LinkHandlerFactory` 有三个抽象方法：

```java
abstract String  getId(String url);
abstract String  getUrl(String id);
abstract boolean onAcceptUrl(String url);
```

`fromUrl(url)` 是入口：它调用 `acceptUrl(url)`（后者委托给 `onAcceptUrl`），然后用提取出的 id 和标准 URL `getUrl(id)` 构建 `LinkHandler`。`fromId(id)` 则方向相反。因此，同一个工厂既能识别 URL，又能生成标准 URL。

`ListLinkHandlerFactory` 增加了筛选条件：

```java
abstract String getUrl(String id, List<FilterItem> contentFilter, List<FilterItem> sortFilter);
Filter getAvailableContentFilter();
Filter getAvailableSortFilter();
```

`SearchQueryHandlerFactory` 根据查询词构建搜索 URL，它的 `onAcceptUrl` 始终返回 `false`：搜索由查询词产生，而不是从粘贴的 URL 中识别出来的。

## 一个具体的工厂 {#a-concrete-factory}

`YoutubeStreamLinkHandlerFactory` 展示了这种模式。id 是一个 11 个字符的标识：

```java
Pattern.compile("^([a-zA-Z0-9_-]{11})")
```

`getId` 处理五花八门的 YouTube URL 形式：`watch?v=`、`youtu.be/`、`/embed/`、`/shorts/`、`/live/`、`vnd.youtube:` 协议、invidious 和 piped 镜像、`attribution_link` 重定向，其他一律抛出 `ParsingException`。`onAcceptUrl` 只是判断 “`getId` 是否成功”：

```java
public boolean onAcceptUrl(String url) {
    try { getId(url); return true; }
    catch (ParsingException e) { return false; }
}
```

`getUrl` 重新构建标准形式：`"https://www.youtube.com/watch?v=" + id`。

对于列表，`YoutubeChannelTabLinkHandlerFactory` 把内容筛选（Videos、Playlists、Shorts、Livestreams 等）映射为 URL 后缀（`/videos`、`/playlists`、`/shorts`、`/streams`），并把排序（`latest` / `popular` / `oldest`）映射为 `?sort=` 查询参数。

由于订阅和历史中保存的正是 `getId` 的结果，它必须稳定：同样的内容必须始终得到同样的 id。

# 分页与续页

列表不会一次全部到达。`ListExtractor` 返回第一页，以及获取下一页所用的令牌。

## `InfoItemsPage` 和 `Page` {#infoitemspage-and-page}

`getInitialPage()` 和 `getPage(Page)` 都返回 `InfoItemsPage<R>`：条目、`nextPage`（一个 `Page`，没有更多内容时为 null），以及各条目的错误列表。`hasNextPage()` 就是 `nextPage != null`。

`Page` 是续页令牌，刻意设计得很通用，让每个服务都能存放自己需要的内容：

```java
String url;  String id;  List<String> ids;  Map<String, String> cookies;  byte[] body;
```

按 URL 分页的服务把下一个 URL 放在 `url` 中；需要 POST 续页令牌的服务（YouTube）把令牌放在 `id` 中，或把整个 POST 正文放在 `body` 中。有状态的服务还可以附带 `cookies`。没有任何强制的结构：写入和读取的是同一个服务。

## 遍历页面 {#walking-pages}

```java
InfoItemsPage<R> page = extractor.getInitialPage();
while (page.hasNextPage()) {
    page = extractor.getPage(page.getNextPage());
    // consume page.getItems()
}
```

需要一次取得全部内容时，`ListExtractor.getFullPage()` 做的正是这件事。无法预先得知的数量，使用 `ListExtractor` 上的特殊值：

```java
ITEM_COUNT_UNKNOWN       = -1;
ITEM_COUNT_INFINITE      = -2;
ITEM_COUNT_MORE_THAN_100 = -3;
```

因此，像播放列表视频数量这样的 getter，在服务提供数量时返回真实数字，否则返回特殊值，而不是用零来误导。

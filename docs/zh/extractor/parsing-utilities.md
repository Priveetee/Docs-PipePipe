# 解析与工具类

编写提取器，主要就是把响应变成模型字段。`utils` 包是你的工具箱，而繁重的工作由两个库完成。

## JSON：nanojson {#json-nanojson}

JSON 解析使用 **nanojson**（`com.grack.nanojson`）：`JsonObject`、`JsonArray`、`JsonParser`、`JsonWriter`。典型的解析如下：

```java
JsonObject root = JsonParser.object().from(downloader.get(url).responseBody());
JsonArray items = root.getArray("results");
for (int i = 0; i < items.size(); i++) {
    JsonObject item = items.getObject(i);
}
```

`JsonUtils` 增加了用点号分隔的路径访问方式，不必手动串联 `getObject`；路径不存在时，它会抛出 `ParsingException`，而不是返回 null：

```java
JsonUtils.getString(root, "data.items.0.title");
JsonUtils.getArray(root, "contents.section.items");
JsonUtils.toJsonObject(responseBody);   // parse and wrap errors
```

## HTML：jsoup {#html-jsoup}

HTML 抓取使用 **jsoup**（`org.jsoup`）：`Jsoup.parse`、`Document`、`Element`、`Elements`。

```java
Document doc = Jsoup.parse(downloader.get(url).responseBody());
for (Element e : doc.getElementsByClass("writing")) {
    collector.commit(new MyCommentItemExtractor(e));
}
```

## 正则表达式：`Parser` {#regex-parser}

`Parser` 封装了 `java.util.regex`，提供适合提取器的辅助方法。没有匹配时，它们会抛出 `Parser.RegexException`（一种 `ParsingException`），因此匹配失败会成为提取错误，而不是悄无声息的 null：

```java
Parser.matchGroup1("v=([\\w-]+)", url);
Parser.matchGroup(pattern, input, 2);
Parser.matchGroup1MultiplePatterns(patterns, input);   // try several, first that hits
Parser.isMatch(pattern, input);
```

## 日常辅助方法：`Utils` {#everyday-helpers-utils}

`Utils` 是你会经常用到的杂项工具：

```java
Utils.isNullOrEmpty(str | collection | map);
Utils.removeNonDigitCharacters("1,234 views");   // -> "1234"
Utils.mixedNumberWordToLong("1.2M");             // suffixed counts -> long
Utils.getBaseUrl(url);  Utils.getQueryValue(url, "v");
Utils.replaceHttpWithHttps(url);  Utils.encodeUrlUtf8(s);  Utils.decodeUrlUtf8(s);
Utils.EMPTY_STRING;
```

## 运行 JavaScript {#running-javascript}

这个分支不再内置 JavaScript 引擎：Rhino 封装和 `jsextractor` 包因为无人使用而被移除。当必须运行 YouTube 的播放器代码时（签名和 `n` 参数，见[深入 YouTube](./youtube-service)），`YoutubeApiDecoder` 会先调用应用在启动时注册的本地解码器；在 PipePipe 中，它是 `WebViewJavaScriptDecoder`，在 Android 的 WebView 中运行播放器代码。如果本地解码器失败，它会被停用，改用远程的 PipePipe 解码 API。

## 缓存清单 {#caching-manifests}

`ManifestCreatorCache` 是一个有容量上限、可序列化的小型缓存，供 DASH 清单生成器使用，避免重复的请求每次都从头构建同一份清单。

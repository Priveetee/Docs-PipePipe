# 本地化与日期

几乎每个请求都带有两个值类型，另有一个解析器把人类可读的日期变成时间戳。

## `Localization` 和 `ContentCountry` {#localization-and-contentcountry}

`Localization` 就是 `(languageCode, countryCode)`；`DEFAULT` 是 `en-GB`。

```java
Localization.fromLocalizationCode("en-GB");  // parse "en" or "en-GB"
loc.getLocalizationCode();                   // "en" or "en-GB"
loc.asLocale();
```

`ContentCountry` 只是一个国家代码（它的 `DEFAULT` 来自默认的本地化设置）。两者会填入 InnerTube 的 `context.client`（YouTube 的 `hl` / `gl`）和 `Accept-Language` 请求头，因此改变的是服务返回的内容，而不只是显示方式。

服务会声明自己实际支持的范围：

```java
List<Localization>   getSupportedLocalizations();  // default: [DEFAULT]
List<ContentCountry> getSupportedCountries();       // default: [DEFAULT]
```

`NewPipe` 在全局保存首选值（通过 `init(...)` 或 `setPreferredLocalization` 设置），单个提取器可以用 `forcedLocalization` / `forcedContentCountry` 覆盖它们。

## 相对日期 {#relative-dates}

服务显示的是“3 天前”，而不是时间戳。`TimeAgoParser` 把它变成 `DateWrapper`，即一个 `OffsetDateTime` 加上 `isApproximation` 标记（以天或更大的单位表示时为 true，秒、分钟、小时为 false）。可以这样取得某个本地化设置对应的解析器：

```java
TimeAgoParser parser = TimeAgoPatternsManager.getTimeAgoParserFor(localization); // null if no patterns
DateWrapper when = parser.parse("3 days ago");
```

语言模式本身位于单独的 Gradle 模块 `timeago-parser` 中，而不在提取器里。

# Downloader

提取器从不自己打开套接字。每次网络调用都经过同一个抽象 `Downloader`，由宿主应用实现。这样，提取器不依赖任何 HTTP 库，而 Cookie、缓存、User-Agent 和代理都由应用掌控。

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/zh/downloader.svg-->
</div>

## 契约 {#the-contract}

`Downloader` 是一个抽象类。所有便捷方法都会组装一个 `Request`，并汇集到同一个抽象调用：

```java
public abstract Response execute(@Nonnull Request request)
        throws IOException, AntiBotException;
```

提取器实际调用的正是这些便捷方法：`get(url[, headers][, localization])`、`head(url)`、`post(url, headers, data[, localization])`、`options(url, headers)`。只要实现 `execute`，它们就都能工作。

## Request 和 Response {#request-and-response}

`Request` 用构建器创建，并且不可变：

```java
Request.newBuilder().get(url).headers(h).build();
Request.newBuilder().post(url, body).setHeader("X-Foo", "bar").localization(loc).build();
```

它的字段有：`httpMethod`、`url`、`headers`、`dataToSend`、`localization` 和 `automaticLocalizationHeader`（是否自动附加 `Accept-Language`）。

`Response` 只是一个简单的容器：

```java
int responseCode();  String responseMessage();
Map<String, List<String>> responseHeaders();  String getHeader(String name);
String responseBody();  byte[] rawResponseBody();
String latestUrl();   // the final URL after redirects
```

## 异步：`CancellableCall` {#async-cancellablecall}

除了阻塞式的 `execute`，还有一条异步路径，YouTube 提取器依靠它同时发出多个 InnerTube 请求：

```java
public abstract CancellableCall executeAsync(@Nonnull Request request, AsyncCallback callback);
// plus getAsync / postAsync convenience overloads

public interface AsyncCallback {
    void onSuccess(Response response) throws ExtractionException;
    default void onError(Exception e) { e.printStackTrace(); }
}
```

`CancellableCall` 封装底层调用，提供 `cancel()`、`isCancelled()`、`isFinished()`。`onFetchPage` 就是这样并行发出 web 播放器、所选应用播放器和 `next` 的请求，等待必需的调用完成之后，才让提取器可用（见[提取流程](./extraction-flow)）。

## 由谁提供 {#who-provides-it}

应用在启动时通过 `NewPipe.init(downloader)` 安装一个具体的下载器。在 PipePipeClient 中，它是基于 OkHttp 的 `DownloaderImpl`（`app/src/main/java/org/schabi/newpipe/DownloaderImpl.java`）：`execute()` 构建 `okhttp3.Request` 并执行 `newCall(...).execute()`；`executeAsync()` 使用 `enqueue(...)`，并把 `okhttp3.Call` 包装成 `CancellableCall`。

## 这里没有模拟下载器 {#no-mock-downloader-here}

如果你来自上游 NewPipe，需要知道：这个分支不提供测试用的下载器、`DownloaderFactory` 或录制的模拟响应，甚至根本没有 `src/test`（见[构建提取器](./building)）。要测试提取器，就得连接真实的服务运行，可以通过应用，也可以写一个小小的 `main()`，用真实的下载器调用 `NewPipe.init(...)`。

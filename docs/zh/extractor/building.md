# 构建提取器

## 结构 {#layout}

`PipePipeExtractor` 是一个包含两个模块的 Gradle 项目：`:extractor`（库本身）和 `:timeago-parser`。使用 Java 工具链 25 和 Gradle 9.5。插件有 `java-library`、`maven-publish` 和 `com.squareup.wire`（protobuf 代码生成，供 SABR 使用）。主要依赖包括 `nanojson`、`jsoup`、`okhttp`、`protobuf-java`、`commons-lang3`、`brotli`、`Java-WebSocket`、`autolink` 和 `bcprov`（Bouncy Castle）。这里没有 JavaScript 引擎：YouTube 的解密通过应用的 WebView 或 PipePipe API 完成，请看[深入 YouTube](./youtube-service#signatures-and-the-n-parameter)。

## 复合构建 {#composite-build}

你很少需要单独构建提取器。PipePipeClient 的 `settings.gradle` 以复合构建的方式引入它：

```groovy
includeBuild('../PipePipeExtractor')
```

应用声明了 `com.github.InfinityLoop1308.PipePipeExtractor:extractor`，Gradle 会用引入的 `:extractor` 项目替换它。因此，客户端会直接编译提取器的**工作目录**，包括尚未提交的改动。修改提取器，再构建应用，改动就已包含在内，不需要发布，也不需要提升版本号。

## 命令 {#commands}

```bash
# compile the library
./gradlew :extractor:compileJava
```

启动 Gradle 需要 JDK 17 或更高版本；编译时，工具链会获取 JDK 25。构建中禁用了 `test` 和 `check` 任务，checkstyle 也已移除，因此编译是构建时唯一的关卡。

## 没有测试 {#no-tests}

这个分支没有自动化测试：没有 `src/test`，没有 JUnit，没有模拟的 `Downloader`，也没有录制的响应数据。验证改动的方法是连接真实的服务运行，可以通过应用，也可以写一个小小的 `main()`：用真实的下载器调用 `NewPipe.init(...)`，再执行 `StreamInfo.getInfo(url)`（或对应的列表提取器）。编译是唯一的自动关卡。

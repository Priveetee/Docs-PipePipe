# 插件

关于功能取舍、客户端行为和本地安装，请先看[插件指南](/zh/plugin-guide/)。

服务不再必须放在提取器里。**插件**是一个独立的软件包，在运行时为应用添加一个 `StreamingService`。SoundCloud、PeerTube、media.ccc.de 和 Bandcamp 就是这样离开提取器的，它们作为官方插件发布。YouTube、BiliBili 和 NicoNico 仍留在提取器中。

::: warning 插件以应用的权限运行
插件是从仓库下载并在 PipePipe 内运行的代码。没有人审查第三方插件，因此应用在启用插件之前会要求确认，用户也只应安装自己信任的作者的插件。
:::

## 契约 {#the-contract}

插件实现一个接口，即 [`PipePipePlugin`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PipePipePlugin.java)：

```java
public interface PipePipePlugin {
    int API_VERSION_MAJOR = 1;
    int API_VERSION_MINOR = 3;

    @Nonnull
    StreamingService createService(int serviceId, @Nonnull PluginContext context);
}
```

宿主通过公开的无参构造函数，实例化 `entryClass` 指定的类，并在每个进程中调用一次 `createService`。`serviceId` 必须原样传给 `StreamingService` 的构造函数。`PluginContext` 向插件提供它的 id，以及一个私有的 `PluginPreferences` 存储，其中保存着所声明设置的值。

在此之后，插件就是一个普通的服务：与内置服务一样，在同样的 `StreamingService` 方法背后提供 link handler 和提取器，见[添加服务](./adding-a-service)。

## 服务 id {#service-ids}

[`ServiceList`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/ServiceList.java) 保存内置服务 YouTube（0）、BiliBili（5）和 NicoNico（6），并接受在运行时通过 `register()` 注册的服务。id 1 到 4 保留给以前的内置服务：对应的插件声明了 `legacyServiceId`，因此用旧 id 保存的订阅、历史和播放列表仍然有效。其他插件的 id 不小于 1000（`FIRST_DYNAMIC_PLUGIN_ID`），由应用根据 `pluginId` 的哈希计算得出。因此，同一插件在每台设备、每次安装中的 id 都相同，备份换到别处也能读取；这也是绝不要更改 `pluginId` 的又一个理由。如果 id 已被另一个已加载的插件占用，该插件会被拒绝。

由于无法从哈希反推出插件，应用会在数据库中记录每个服务 id 属于哪个插件，备份因此也带有这些信息。当订阅或收藏的播放列表属于未加载的服务时（例如更新后某个服务被移出提取器，或导入了备份），[`MissingPluginHelper`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/plugin/MissingPluginHelper.kt) 会告诉用户这些数据需要哪些插件。

## `plugin.json` {#plugin-json}

每个软件包都带有一份清单，由 [`PluginManifest`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PluginManifest.java) 验证：

| 字段 | 必需 | 含义 |
| --- | --- | --- |
| `pluginId` | 是 | 反向域名形式的 id。发布之后绝不要更改。 |
| `name` | 是 | 必须与 `StreamingService` 的名称一致。 |
| `versionCode`、`versionName` | 是 | 每次发布都要增大 `versionCode`。 |
| `apiVersion` | 是 | 插件 API 的 `major.minor`。宿主加载主版本相同、且次版本不高于自身的插件；本指南针对 `1.3`。 |
| `author` | 是 | 显示在插件列表中。 |
| `entryClass` | 是 | 实现 `PipePipePlugin` 的类。 |
| `legacyServiceId` | 否 | 仅供以前的内置服务使用。 |
| `description` | 否 | 显示给用户。 |
| `icon` | 否 | 正方形的单色 PNG 或 WebP，最大 512 px；应用会为它着色。 |
| `issueUrl` | 否 | 供用户报告插件问题的 `https` 页面，最长 512 个字符。应用会在插件页面和错误报告中链接到它。 |
| `settings` | 否 | `string`、`boolean`、`select` 和 `multiselect`。 |
| `login` | 否 | Cookie 登录或手动输入令牌，并可选择提供[账户用途](/zh/plugin-guide/settings#which-features-need-an-account)。 |
| `theme` | 否 | 选中该服务时使用的 `light` 和 `dark` 主色。 |

## 软件包与仓库 {#packages-and-repositories}

软件包是一个 `.ppp` 文件：它是一个 zip，既是 JVM jar（`.class` 文件），又是 Android dex 容器（`classes.dex`），`plugin.json` 位于根目录。仓库发布一份 `index.json`，列出每个软件包及其 SHA-256，以及对该摘要的 Ed25519 签名。应用在首次安装时固定插件的公钥，并拒绝用其他密钥签名的更新，因此插件作者每次发布都必须使用同一个密钥签名。软件包大小上限为 32 MB。

应用已知两个仓库：官方的 [PipePipe-builtin-plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins)，启用插件后始终显示；以及社区列表 [awesome-pipepipe-plugins](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins)，用户点按一次即可添加。其他任何 `https` 仓库都可以通过 URL 添加。安装、更新或移除插件都要在重启之后生效，因为类加载器无法卸载。

仓库可以通过 `index.json` 中的 `revoked` 列表撤回插件：一个 `pluginId`、可选的 `maxVersionCode`（缺少时表示所有版本），以及可选的、会显示给用户的 `reason`。应用每次启动时，都会检查上述两个仓库以及每个插件的来源仓库；检查结果从下一次启动开始生效。被撤回的插件无法再安装或加载。

## 服务可以声明什么 {#what-a-service-can-declare}

为支持插件，`StreamingService` 和 `Stream` 增加了几个扩展点，内置服务同样可以使用：

- `getInfoCacheExpirationMillis()`：提取的信息在客户端缓存中保留多久，默认一小时。如果流的 URL 很快过期，请重写它。
- `getImageRequestHeaders(url)`：客户端加载该服务的图片时发送的请求头，例如 `Referer`。它会对每张图片执行，因此请保持轻量，且不要访问网络。
- `Stream.setRequestHeaders()` 和 `Stream.setCacheable()`：播放器在该流的每个媒体请求中必须发送的请求头，以及播放器能否缓存它。
- `ServiceInstances`：可选接口，供由可互换实例提供的服务使用，例如 PeerTube。应用只为实现了它的服务显示实例选择器；实例的验证、规范化和保存由服务自己负责。

## 编写插件 {#writing-a-plugin}

从 [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate) 开始。它通过 JitPack 针对提取器的 `main` 分支编译（也可以在 `local.properties` 中用 `extractorDir` 指向本地代码），需要 JDK 25 和 Android SDK（`build-tools;37.0.0`、`platforms;android-36`），并负责构建和签名软件包：

```sh
./gradlew :tools:genKey   # 只需一次；请保密 signing.key
./gradlew :tools:index    # 生成 build/repo/<name>-<versionCode>.ppp 和 index.json
```

软件包只包含你自己的代码。提取器、nanojson、jsoup、commons-lang3 和 spotbugs-annotations 在运行时由应用提供；模板不会打包其他库。请看[运行时兼容性](/zh/plugin-guide/testing#separate-build-problems-from-device-problems)。

要发布插件，请把 `.ppp` 托管在稳定的 `https` URL 上，并向 awesome-pipepipe-plugins 提交 pull request，附上索引条目和源代码链接。不接受闭源插件。官方插件正在寻找维护者；有问题请到[讨论 #3080](https://github.com/InfinityLoop1308/PipePipe/discussions/3080)。

## 源码参考 {#source-references}

- [插件 API 包](https://github.com/InfinityLoop1308/PipePipeExtractor/tree/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/plugin)
- [软件包格式与验证](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/HEAD/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PluginPackage.java)
- [应用端的插件管理器](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/plugin/PluginManager.kt)
- [官方插件](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins/tree/08aa41586b21064a807db2cedd9125c4ff35501f)

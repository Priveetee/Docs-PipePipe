# 设置、账户与错误

在添加设置之前，请先写下开启它会改变什么。“在最近更新中显示音乐节”会改变对网站的查询，适合放在插件里。“优先 720p”通常是[播放器已经能做的决定](./playback#which-qualities-should-i-expose)。

## 应用可以显示什么？ {#what-can-the-app-display}

PipePipe 根据 `plugin.json` 生成设置页面。请为每个选项提供稳定的存储值和易懂的标题。这样，即使修改标题，已保存的选择也不受影响。

| 网站偏好 | 设置类型 | 示例 |
| --- | --- | --- |
| 包含音乐节录像 | `boolean` | 默认关闭 |
| 目录地区 | `select` | 网站的某个地区代码 |
| 发行类型 | `multiselect` | 专辑和单曲，但不包括试听片段 |
| 自定义目录地址 | `string` | 网站支持的 URL |

`select` 的默认值是允许值之一，`multiselect` 的默认值是由允许值组成的数组。请用 `getString` 和 `getStringSet` 读取。默认值由清单提供，所以 `getString(key)` 不需要在 Java 代码中再写一份。如果后续版本移除了某个选项，PipePipe 会忽略已保存的该值。

自定义地址适合单一端点。对于 PeerTube 这样需要在多个服务器之间切换的服务，请使用 `ServiceInstances`。应用提供选择器，服务管理自己的实例列表。请测试切换站点之后，重新打开在前一个站点保存的内容：它应该仍在原来的站点上打开。

在外观方面，请提供一个正方形、背景透明的单色图标，并确保着色后仍然清晰可辨。主题可以定义浅色和深色主色，黑色模式使用深色主色。

## 哪些功能需要账户？ {#which-features-need-an-account}

如果没有账户就无法使用目录或播放，请把登录作为第一步。仅限会员的资料库可能整个服务都需要登录，公开的资料库则可能完全不需要账户。如果目录中两者都有，请说明哪些录像或操作需要登录。

在 `plugin.json` 中声明 `login`，即可获得账户页面。PipePipe 支持使用 Cookie 的网页登录，也支持手动输入令牌。如果服务只需要一种账户模式，请省略 `login.functions`。只有当确实有理由在某个功能中使用账户、而在另一个功能中不使用时，才声明单独的选项。

**PipePipe 会自动更新服务**：在启动时，以及账户设置变化时（包括退出登录）。如果插件在每次请求时都读取服务的账户状态，就不需要监听变化。如果插件创建了单独的 API 客户端，并且只复制一次这些值，那么需要刷新的只是那份副本。[应用的账户更新](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/plugin/PluginManager.kt)作用于服务，而不是插件创建的私有对象。

## 失败时应该说明什么？ {#what-should-a-failure-mean}

有人打开仅限订阅者的演出时，需要知道登录是否有用。笼统的解析错误会让正常的限制看起来像插件坏了。请选择网站实际给出的最具体的原因。

| 发生了什么 | 信号 |
| --- | --- |
| 网站明确要求登录 | `NeedLoginException` |
| 内容是私享的、付费的，或有年龄或地区限制 | 对应的 `AccessRestrictedException` 子类型，例如 `PaidContentException` |
| 录像已被移除 | `ContentNotAvailableException` |
| 直播尚未开始 | `LiveNotStartException` |
| 网站返回了不同的结构，无法读取必需的数据 | `ParsingException`，附上失败的操作及其原因 |
| 缺少可选字段 | 该字段的文档空值；条目的其余部分仍然可用 |

捕获 `ParsingException` 并不能涵盖内容限制或内容不可用的情况。缺少 WebView 属于环境问题。在判断重试是否有用时，请区分这些情况。完整的层次结构见[错误与异常](/zh/extractor/errors)。

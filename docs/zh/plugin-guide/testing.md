# 构建、安装与发布插件

请使用 **PipePipe 的 debug 版本**和标准的 Android 模拟器，从你的电脑安装插件包。模拟器可以访问本地仓库，不需要发布任何内容。普通的 PipePipe 版本要求使用 HTTPS 仓库。

## 构建第一个插件包 {#build-the-first-package}

在你自己的 [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate#requirements) 副本的根目录中开始。使用 JDK 25，以及 Android SDK 的 `build-tools;37.0.0` 和 `platforms;android-36`。请用 `ANDROID_HOME` 或 `local.properties` 中的 `sdk.dir` 指明 SDK 的位置。如果提取器的代码就在旁边，可在 `local.properties` 中设置 `extractorDir=../PipePipeExtractor`；否则，构建会使用提取器的 `main` 分支。

```sh
./gradlew :tools:genKey   # 仅第一次，且你还没有 signing.key 时
./gradlew :tools:index
python3 -m http.server 8000 --bind 127.0.0.1 --directory build/repo
```

请妥善保管 `signing.key`，不要公开，并做好备份。在项目根目录启动服务器，**只提供 `build/repo`**。该文件夹应包含 `index.json` 和它所引用的 `.ppp`。请检查是否留有以前构建的插件包：索引任务会收录文件夹中的所有 `.ppp`。

## 在模拟器上安装 {#install-on-the-emulator}

1. 在模拟器的浏览器中打开 `http://10.0.2.2:8000/index.json`，应该能看到索引内容。`10.0.2.2` 是从模拟器访问开发电脑的地址，而 `localhost` 指的是模拟器自身。
2. 在 debug 应用中开启**设置 > 插件 > 允许使用插件**。选择**添加仓库**，输入同样的 URL，包括 `index.json`。
3. 在**可用**中找到该服务，安装并重启 PipePipe。打开服务菜单并选择它。请看[安装截图](/zh/user-guide/plugins)。
4. 下一次构建时，请增大 `versionCode`，在另一个终端中重新运行 `./gradlew :tools:index`，然后刷新仓库。安装更新并重启，再检查已安装的版本。

如果浏览器能收到索引，而 PipePipe 拒绝该地址，请检查应用的构建类型。允许 HTTP 的例外规则只存在于 [debug 应用](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/settings/PluginSettingsFragment.kt)中。在本地编译插件，并不会把正式版应用变成 debug 版本。

## 区分构建问题和设备问题 {#separate-build-problems-from-device-problems}

有三种不同的版本检查：

- **插件 API。** 宿主接受主版本相同、且次版本不高于自身的插件。以 `1.3` 为目标的插件，需要主版本为 1 且至少支持 `1.3` 的宿主。把这个数字改小，并不能让缺少的类变得可用。
- **提取器和库。** 模板使用 PipePipe 提供的提取器、nanojson、jsoup、commons-lang3 和 spotbugs 注解进行编译。Gradle 能看到的库，手机上不一定有。请使用稳定的 API，并检查你打算支持的宿主。
- **Android 运行时。** JDK 25 负责构建项目，但运行它的是 Android。电脑上存在的某个方法重载，在模板的最低版本 Android 7（API 24）上可能不存在。[Twitch 搜索中的 URL 编码](https://github.com/MohrJonas/TwitchPipePipePlugin/issues/3)就是这样一个例子。

## 如果出了问题 {#if-something-goes-wrong}

请记下应用版本、Android API 级别、已安装的插件版本、账户模式，以及能触发失败的最小操作。在 Android Studio 中，打开 Logcat 并选择正在运行的 PipePipe 进程。清空视图，把操作重复一次，然后查找第一个原因和第一行属于插件的调用。在 API 1.3 中，`PluginContext` 提供偏好设置和插件 id，而不提供专用的日志接口。

| 症状 | 首先对比 |
| --- | --- |
| 链接在搜索中有效，从“分享”打开却无效 | 把原始 URL 与[标准链接](./playback#which-url-should-i-return)对比。 |
| 只有第二次打开时播放失败 | 在[媒体 URL 过期](./playback#why-does-it-only-work-the-first-time)之后重新打开。 |
| 页面能打开，但录像立即停止并黑屏 | 检查[清单放在哪里](./playback#manifests)。 |
| 能看到进度，但播放从头开始 | 用较长的回放检查[详情页的时长](./playback#resume)。 |
| 只有某一类搜索失败 | 把它的[查询和后续页](./discovery#keep-the-same-search-across-pages)与不加筛选的搜索对比。 |
| 频道正常，但订阅推送为空 | 对比[主列表和标签页](./subscriptions#what-does-a-refresh-read)。 |
| 只在电脑或较新的手机上正常 | 在最旧的 Android 版本上，查找第一个缺少的类或方法。 |

## 分享插件是可选的 {#sharing-the-plugin-is-optional}

如果只是自己使用，安装完成后就可以到此为止。发布更新时，请保持相同的 `pluginId`、签名密钥和已保存的链接。每次发布都要增大 `versionCode`；`versionName` 是显示用的版本名。

**你自己的仓库。** 用 HTTPS 托管索引和插件包，人们添加 `index.json` 的 URL 即可。如果 `package` 是相对路径，请把插件包放在索引旁边的对应位置。请从另一台设备检查该地址。

**社区仓库。** 请遵守[提交规则](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins#submit-your-plugin)。使用绝对的 HTTPS 插件包 URL，附上公开源代码的链接，如实说明内容类型，并添加表格行。首次收录由维护者审核。之后每次发布新版本，也要把新条目提交到那里：只在 GitHub 上发布 release，索引仍会指向旧的插件包。符合条件的更新会在仓库检查通过后合并；这并不会在任何设备上安装更新。

请启用项目的问题跟踪，并把它的 HTTPS 地址填入 `issueUrl`，PipePipe 就能把报告引导给插件作者。如果某个问题需要修改应用或提取器，请附上最小的重现步骤和受影响的版本。报告中请删除账户的隐私信息。

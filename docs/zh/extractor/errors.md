# 错误与异常

提取失败都是受检异常。下面列出的一切都派生自 `ExtractionException`（它继承 `Exception`），因此编译器会强制调用方处理它们，而类型本身就说明了含义。

## 层次结构 {#the-hierarchy}

```
ExtractionException
├─ ParsingException
├─ AccessRestrictedException
│  ├─ NeedLoginException
│  ├─ AgeRestrictedContentException
│  ├─ GeographicRestrictionException
│  ├─ PrivateContentException
│  └─ PaidContentException
│     ├─ SoundCloudGoPlusContentException
│     └─ YoutubeMusicPremiumContentException
├─ ContentNotAvailableException
│  ├─ AccountTerminatedException            (carries a Reason)
│  ├─ LiveNotStartException
│  └─ VideoNotReleaseException
├─ AntiBotException                         (carries the service id and the blocked url)
│  ├─ AntiBotLoginRequiredException
│  └─ ReCaptchaException                    (carries the challenge url)
└─ EnvironmentException
   └─ WebViewUnavailableException
```

这些分支彼此并列：捕获 `ParsingException` 既不会捕获访问限制，也不会捕获内容缺失。SABR 有自己的分支 `SabrProtocolException`，见 [SABR 概览](./sabr)。

## 何时抛出哪一种 {#what-to-throw-when}

- **`ParsingException`**：页面已加载，但缺少某个字段，或字段结构不对。请用它包装 IO 和 JSON 错误。
- **`AccessRestrictedException`** 及其子类：内容存在，但当前用户无权观看。子类说明原因，应用会把它映射到具体的提示：
  - `NeedLoginException`、`AgeRestrictedContentException`、`GeographicRestrictionException`、`PrivateContentException`，以及 `PaidContentException` 和它针对特定服务的情况（`SoundCloudGoPlusContentException`、`YoutubeMusicPremiumContentException`）。
- **`ContentNotAvailableException`** 及其子类：服务表明没有可播放的内容，而不只是某个请求失败。账户已关闭时使用 `AccountTerminatedException`（附带 `Reason`）；直播尚未开始和首播尚未开始时，分别使用 `LiveNotStartException` 和 `VideoNotReleaseException`。
- **`AntiBotException`** 及其子类：服务把请求当作自动化流量而拒绝。如果知道服务 id 和被拦截的 `url`，请一并传入，应用会用它们说明是哪个网站。类型会告诉应用什么办法可能有用：
  - `AntiBotException` 本身：应用中没有可靠的解决办法，用户只能等待或更换网络；
  - `AntiBotLoginRequiredException`：登录即可通过（“Sign in to confirm you're not a bot”）；
  - `ReCaptchaException`：可以在 `getChallengeUrl()` 处完成 captcha 或 Cloudflare 页面的验证。
- **`EnvironmentException`**：缺少的东西在设备上，而不在网站上。它的子类 `WebViewUnavailableException` 表示应用无法创建 WebView，因此 YouTube 提取会在发出任何请求之前停止。

如果链接不是你的服务所处理的，link handler 应抛出 `ParsingException`。字段只是不存在，并不是错误：请返回文档规定的空值。

## 实际抛出的位置 {#real-throw-sites}

`YoutubeStreamExtractor` 会检查播放器的错误原因，并抛出对应的异常：

```java
if (message.contains("private"))      throw new PrivateContentException("This video is private");
if (reason.contains("Premieres in"))  throw new VideoNotReleaseException(reason);
```

SoundCloud 插件中的 `SoundcloudStreamExtractor` 会把 `"SNIP"` 策略变成 `SoundCloudGoPlusContentException`，后者仍留在提取器中。当所有可播放的来源都无法读取时，[`StreamInfo.getInfo`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/3f0e7424adbfa2656668c7055dcbfe7aa81f1b27/extractor/src/main/java/org/schabi/newpipe/extractor/stream/StreamInfo.java#L245-L266) 会原样重新抛出第一个错误，因此你给出的原因能够传到应用（见[提取流程](./extraction-flow)）。

## 应用如何处理错误 {#what-the-app-does-with-an-error}

[`ErrorResolver.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/994c63ddd3596e713557ba0db6caec796c705f24/app/src/main/java/org/schabi/newpipe/error/ErrorResolver.kt) 把类型变成提示消息，并判断重试是否有意义：

| 类型 | 应用的处理 |
| --- | --- |
| `ContentNotAvailableException`、`PrivateContentException` | 提示内容不可用或为私享内容，不提供重试。 |
| 其他 `AccessRestrictedException` | 说明是哪种限制，并允许重试。对于需要登录、付费和年龄限制的情况，如果服务有账户页面，还会提供登录。 |
| `WebViewUnavailableException` | 说明 WebView 的问题，只有在问题可能自行消失时才自动重试。 |
| 网络故障 | 提示网络出错，并可能自动重试。 |
| `ParsingException` 及其他 | 显示解析错误，用户可以报告或重试。 |

## 应用如何处理反机器人拦截 {#what-the-app-does-with-an-anti-bot-block}

反机器人错误往往被包装在另一个异常里。[`AntiBotHints.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/AntiBotHints.kt) 会沿着原因链查找 `AntiBotException`，并选择合适的提示：等待、登录或完成 captcha。用户完成验证后，[`ChallengeCookies.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/ChallengeCookies.kt) 会按域名保存 Cookie，并且只把它们发回该域名。

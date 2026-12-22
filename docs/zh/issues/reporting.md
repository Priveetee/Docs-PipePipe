# 报告问题

好的报告能让维护者在另一部手机上重现问题。五分钟就够了。

## 动笔之前 {#before-you-write}

1. 更新 PipePipe，然后再试一次。
2. 查看[故障排查列表](./)：你的提示消息可能已经有答案。
3. 用提示消息的原文搜索 [issue](https://github.com/InfinityLoop1308/PipePipe/issues)，包括已打开和已关闭的。如果是同一个问题，请把你的信息补充到那里。

如果问题只涉及某一个插件，请报告给该插件的作者；请看[插件](/zh/user-guide/plugins#when-something-goes-wrong)。

## 附上错误报告 {#attach-the-error-report}

出现问题时，PipePipe 会显示**报告**按钮。请在重试之前点按它。

![带有“报告”按钮的 PipePipe 错误页面](/screenshots/pipepipe-network-error-5.5.0-api36.png)

下一页包含版本、服务、视频地址、端点和错误详情。用顶部的分享图标复制它。

![PipePipe 生成的错误报告](/screenshots/pipepipe-error-report-5.5.0-api36.png)

发布之前请先通读一遍，删除隐私内容：不想公开的地址、账户名称、IP 地址。切勿公开 Cookie、密码或备份。

## 写下步骤 {#write-the-steps}

写出你做了什么，每行一个动作，让别人也能照着重复。

- 清楚：“打开这个视频，进入全屏，旋转手机，按返回键。”
- 不清楚：“更新之后全屏就坏了。”

说明问题是否每次都出现，以及你已经试过什么。

## 可复制的报告模板 {#a-report-to-copy}

这个项目使用英语交流。如果可以，请用英语填写，简单几句或机器翻译也没关系。

```text
PipePipe 版本及来源：
Android 版本和设备：
视频地址，或搜索的原文：
是否登录，是否使用 VPN：

步骤：
1.
2.
3.

预期结果：
实际结果：
错误报告：
```

## 一份报告只写一个问题 {#one-problem-per-report}

两个问题就要写两份报告，即使它们都是在同一次更新后出现的。某个功能不正常时，请使用 **bug report**；只有提出新功能时，才使用 **feature request**。

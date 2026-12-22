# 报告问题

好的报告能让维护者在另一部手机上重现问题。五分钟就够了。

## 动笔之前 {#before-you-write}

1. 确认你用的是官方版 PipePipe，包名是 `InfinityLoop1309.NewPipeEnhanced`。本项目无法修复[以其他名称发布的非官方版](/zh/user-guide/official-app)：它们的问题请联系各自的发布者。
2. 更新 PipePipe，然后再试一次。
3. 查看[故障排查列表](./)：你的提示消息可能已经有答案。
4. 用提示消息的原文搜索 [issue](https://github.com/InfinityLoop1308/PipePipe/issues)，包括已打开和已关闭的。如果是同一个问题，请把你的信息补充到那里。

如果问题只涉及某一个插件，请报告给该插件的作者；请看[插件](/zh/user-guide/plugins#when-something-goes-wrong)。

## 附上错误报告 {#attach-the-error-report}

出现问题时，PipePipe 通常会显示**报告**按钮。请在重试之前点按它。下一页包含版本、服务、视频地址、端点和错误详情。

<div class="screenshot-callout" role="img" aria-label="PipePipe 错误报告，突出显示分享图标和 Package 一行">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="PipePipe 生成的错误报告">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="940" y="140" width="135" height="145" rx="24" />
    <circle class="callout-number" cx="890" cy="212" r="42" /><text x="890" y="212">1</text>
    <rect class="callout-box thin" x="26" y="1159" width="1028" height="54" rx="16" />
    <circle class="callout-number" cx="980" cy="1095" r="42" /><text x="980" y="1095">2</text>
  </svg>
</div>

***1** 用来复制或发送报告。**2** 必须以 `InfinityLoop1309.NewPipeEnhanced` 开头；如果是其他名称，你用的就是[非官方版](/zh/user-guide/official-app)。*

发布之前请先通读一遍，删除隐私内容：不想公开的地址、账户名称、IP 地址。切勿公开 Cookie、密码或备份。

### 没有“报告”按钮 {#the-report-button-is-missing}

如果 PipePipe 已经知道原因，就会隐藏这个按钮：没有网络、视频是私享或付费内容、需要登录。请先按照屏幕上的提示操作。如果仍有人请你提供报告：

1. 打开**设置 > 高级**，拉到最底部，开启**允许在错误面板中报告所有类型的错误**。
2. 再次打开视频。现在每次出错都会显示这个按钮。

<div class="screenshot-callout" role="img" aria-label="高级设置底部，突出显示允许报告所有类型错误的选项">
  <img src="/screenshots/pipepipe-advanced-errors-5.7.1-api36.png" alt="PipePipe 高级设置中的错误部分">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="2160" width="1056" height="150" rx="28" />
    <circle class="callout-number" cx="860" cy="2160" r="42" /><text x="860" y="2160">1</text>
  </svg>
</div>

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

# 备份与恢复

PipePipe 把一切都保存在你的设备上：订阅、历史、播放列表、播放位置和设置。没有 PipePipe 账户可以用来找回它们，所以备份就是唯一的副本。在重置应用、更换手机或尝试预发行版本之前，请先做一次备份。

<div class="screenshot-callout" role="img" aria-label="备份设置，突出显示“导入数据库”“导出数据库”和“定时备份”">
  <img src="/screenshots/pipepipe-backup-5.6.2-api36.png" alt="Android 16 上的 PipePipe 备份设置">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="322" width="1056" height="186" rx="28" />
    <circle class="callout-number" cx="900" cy="322" r="42" /><text x="900" y="322">1</text>
    <rect class="callout-box" x="12" y="566" width="1056" height="140" rx="28" />
    <circle class="callout-number" cx="900" cy="566" r="42" /><text x="900" y="566">2</text>
    <rect class="callout-box" x="12" y="766" width="1056" height="186" rx="28" />
    <circle class="callout-number" cx="900" cy="766" r="42" /><text x="900" y="766">3</text>
  </svg>
</div>

***1** 恢复备份，并替换应用中现有的内容。**2** 创建一份备份。**3** 定期创建备份，不需要你记着。*

## 创建备份 {#make-a-backup}

1. 打开**设置 > 备份**。
2. 点按**导出数据库**。
3. 选择一个以后找得到的文件夹，然后保存文件。
4. 如果这份备份对你很重要，请把文件复制到另一台设备。

::: warning 备份属于隐私
其中包含你看过的内容和关注的人。不要把它附加到公开的 issue 中，也不要发送给你不信任的人。
:::

## 自动创建备份 {#make-backups-automatically}

1. 打开**设置 > 备份**，开启**定时备份**。
2. Android 会要求选择一个文件夹。例如选择 **Documents**（文档）里的一个文件夹，并确认访问权限。
3. 点按**定时备份间隔**，选择频率：每 12 小时、每天（默认）、每 3 天或每 7 天。

![已开启的定时备份，以及它的文件夹和间隔](/screenshots/pipepipe-backup-scheduled-5.6.2-api36.png)

第一份备份会立即写入，请检查文件是否存在。文件名以 `PipePipeData-auto-` 开头，后面是日期和时间。电量不足时，PipePipe 会等待。

旧备份永远不会被删除。请不时打开该文件夹，删掉不再需要的文件。

如果想在第二台设备上保留副本，可以让 Syncthing 之类的文件同步应用监视这个文件夹。PipePipe 本身没有同步功能。

### “定时备份失败” {#scheduled-backup-failed}

PipePipe 无法再写入该文件夹：它被删除、被重命名，或者 Android 收回了访问权限。打开**设置 > 备份 > 定时备份文件夹**，重新选择文件夹。

## 恢复备份 {#restore-a-backup}

1. 先导出当前状态。导入会**替换**你的历史、订阅和播放列表，而不是与它们合并。
2. 打开**设置 > 备份 > 导入数据库**。
3. 选择文件。PipePipe 随后会询问是否同时导入设置。
4. 如果 PipePipe 要求重启，请重启，然后检查几个订阅和一个播放列表。

如果导入 NewPipe 的备份失败，请在 NewPipe 中重新导出一次，并使用新的文件。

## 只处理设置 {#only-your-settings}

在同一页面的底部，有三个选项只涉及设置。你的历史和订阅不会受到影响。

- **导入设置**用文件中的设置替换你当前的设置。
- **导出设置**把设置保存到文件。
- **重置设置**把所有设置恢复为默认值。

![“备份”页面的“订阅”和“设置”部分](/screenshots/pipepipe-backup-end-5.6.2-api36.png)

## 换用其他应用 {#move-to-another-app}

其他应用无法读取 PipePipe 的数据库。你可以只带走订阅：

1. 打开**设置 > 备份 > 导出订阅**，保存 JSON 文件。
2. 在另一个应用中确认它能从这种文件导入订阅。
3. 在一切就绪之前，请保留完整的 PipePipe 导出文件，作为恢复用的副本。

要离开一个仿照 PipePipe 的应用？步骤在[你安装了非官方版](./official-app#you-installed-a-copy)。

紧挨在下面的**清除订阅**会移除你关注的所有频道。这个操作无法撤销，所以请先导出。

导入时出了问题？请看[安装、更新与备份](/zh/issues/setup#import-problems)。

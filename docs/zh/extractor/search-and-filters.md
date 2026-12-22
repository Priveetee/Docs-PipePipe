# 搜索与筛选

搜索是一个 `ListExtractor`，它的 handler 是 `SearchQueryHandler`。筛选条件（即服务提供的内容类型和排序方式）是 `search/filter` 中的一个小型声明式模型。

## 模型 {#the-model}

- **`FilterItem`**：一个可选项，`(int identifier, String name)`。identifier 由构建器分配，其余代码传递的是它，而不是显示名称。
- **`FilterGroup`**：一组有名称的 `FilterItem`，带有 `onlyOneCheckable`（单选或多选）和自己的 identifier。
- **`Filter`**：一组 `FilterGroup`，用 `Filter.Builder` 组装。
- **`SearchFiltersBase`**：每个服务的基类。服务继承它，在 `init()` 中创建自己的可选项和分组，并实现 `evaluateSelectedFilters(query)`，把用户的选择变成该服务实际的请求参数。

## 一组具体的筛选条件 {#a-concrete-set}

`YoutubeFilters` 声明了内容筛选项 `all`、`videos`、`channels`、`playlists`、`movies`、`Lives`，以及 YouTube Music 的筛选项（`music_songs`、`music_videos`、`music_albums`、`music_playlists`、`music_artists`）。排序和特性分组包括：排序方式（相关度 / 评分 / 观看次数）、上传日期（小时 / 天 / 周 / 月 / 年）、时长（短 / 长），以及特性开关（HD、字幕、Creative Commons、3D、直播、4K、360、HDR 等）。

`evaluateSelectedFilters` 把选择编码为 YouTube 的 base64 protobuf 参数 `sp`，并附加到搜索请求中。每一类筛选条件都知道如何序列化自己，因此添加新的一类只需改动局部。

## handler 如何提供它们 {#how-a-handler-exposes-them}

`ListLinkHandlerFactory` 通过 `getAvailableContentFilter()` 和 `getAvailableSortFilter()` 公布可用的筛选条件。应用读取它们来构建筛选界面，再通过 `fromQuery(query, contentFilters, sortFilters)` 传回所选的 `FilterItem`。所选条件会保存在 `SearchExtractor` 收到的 `SearchQueryHandler` 上，并由此进入请求。

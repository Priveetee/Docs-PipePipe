import { defineConfig } from "vitepress";

export const zh = defineConfig({
    lang: "zh-Hans-CN",
    description: "PipePipe 维基，由社区编写，为社区服务。",

    themeConfig: {
        nav: [
            { text: "首页", link: "/zh/" },
            { text: "用户指南", link: "/zh/user-guide/introduction" },
            { text: "插件", link: "/zh/plugin-guide/" },
            { text: "提取器", link: "/zh/extractor/introduction" },
            { text: "SABR 指南", link: "/zh/developer-guide/introduction" },
            { text: "故障排查", link: "/zh/issues/" },
        ],

        sidebar: {
            "/zh/user-guide/": [
                {
                    text: "入门",
                    items: [
                        { text: "简介", link: "/zh/user-guide/introduction" },
                        { text: "安装与更新", link: "/zh/user-guide/installation" },
                        {
                            text: "官方版与非官方版",
                            link: "/zh/user-guide/official-app",
                        },
                    ],
                },
                {
                    text: "主要功能",
                    items: [
                        { text: "PipePipe 能做什么", link: "/zh/user-guide/core-features" },
                        { text: "播放手势", link: "/zh/user-guide/playback-gestures" },
                        { text: "插件", link: "/zh/user-guide/plugins" },
                        { text: "在其他设备上播放", link: "/zh/user-guide/casting" },
                        { text: "备份与恢复", link: "/zh/user-guide/backup-and-restore" },
                    ],
                },
                {
                    text: "设置",
                    items: [
                        { text: "播放器设置", link: "/zh/user-guide/settings-player" },
                        { text: "行为设置", link: "/zh/user-guide/settings-behavior" },
                        { text: "设置参考", link: "/zh/user-guide/settings-reference" },
                    ],
                },
                {
                    text: "故障排查",
                    items: [
                        { text: "故障排查中心", link: "/zh/issues/" },
                    ],
                },
            ],
            "/zh/issues/": [
                {
                    text: "从这里开始",
                    items: [
                        { text: "概览", link: "/zh/issues/" },
                        { text: "安装、更新与备份", link: "/zh/issues/setup" },
                        { text: "报告问题", link: "/zh/issues/reporting" },
                    ],
                },
                {
                    text: "YouTube",
                    items: [
                        { text: "WebView 与受保护的播放", link: "/zh/issues/webview" },
                        { text: "播放、网络与登录", link: "/zh/issues/youtube-playback" },
                        { text: "后台、悬浮窗、全屏与队列", link: "/zh/issues/player-modes" },
                        { text: "下载", link: "/zh/issues/downloads" },
                        { text: "搜索与发现", link: "/zh/issues/search" },
                    ],
                },
                {
                    text: "媒体库与发现",
                    items: [
                        { text: "播放列表、历史和订阅", link: "/zh/issues/library-and-feeds" },
                        { text: "过滤器、评论和字幕", link: "/zh/issues/content-controls" },
                    ],
                },
                {
                    text: "应用与设备",
                    items: [
                        { text: "账户与服务", link: "/zh/issues/accounts-and-services" },
                        { text: "界面与语言", link: "/zh/issues/interface-and-language" },
                        { text: "画面、声音与 Android Auto", link: "/zh/issues/android" },
                        { text: "在电视上使用 PipePipe", link: "/zh/issues/tv" },
                    ],
                },
            ],
            "/zh/plugin-guide/": [
                {
                    text: "插件指南",
                    items: [
                        { text: "选择要支持的功能", link: "/zh/plugin-guide/" },
                        { text: "最小的插件", link: "/zh/plugin-guide/minimum" },
                        { text: "链接、播放与继续播放", link: "/zh/plugin-guide/playback" },
                        { text: "搜索、列表与播放列表", link: "/zh/plugin-guide/discovery" },
                        { text: "频道与订阅", link: "/zh/plugin-guide/subscriptions" },
                        { text: "设置、账户与错误", link: "/zh/plugin-guide/settings" },
                        { text: "构建、安装与发布", link: "/zh/plugin-guide/testing" },
                    ],
                },
                {
                    text: "参考",
                    items: [
                        { text: "插件 API 与清单", link: "/zh/extractor/plugins" },
                        { text: "添加服务", link: "/zh/extractor/adding-a-service" },
                    ],
                },
            ],
            "/zh/extractor/": [
                {
                    text: "概念",
                    items: [
                        { text: "概览", link: "/zh/extractor/introduction" },
                        { text: "架构", link: "/zh/extractor/architecture" },
                        { text: "提取流程", link: "/zh/extractor/extraction-flow" },
                        { text: "InfoItem 模型", link: "/zh/extractor/info-model" },
                    ],
                },
                {
                    text: "基础组件",
                    items: [
                        { text: "Downloader", link: "/zh/extractor/the-downloader" },
                        { text: "链接处理", link: "/zh/extractor/link-handling" },
                        { text: "分页与续页", link: "/zh/extractor/paging" },
                        { text: "搜索与筛选", link: "/zh/extractor/search-and-filters" },
                        { text: "本地化与日期", link: "/zh/extractor/localization" },
                        { text: "错误与异常", link: "/zh/extractor/errors" },
                        { text: "解析与工具类", link: "/zh/extractor/parsing-utilities" },
                    ],
                },
                {
                    text: "提取器类型",
                    items: [
                        { text: "频道、播放列表与 kiosk", link: "/zh/extractor/list-extractors" },
                        { text: "订阅与推送", link: "/zh/extractor/subscriptions-and-feeds" },
                    ],
                },
                {
                    text: "内容与媒体",
                    items: [
                        { text: "流与传输", link: "/zh/extractor/streams-and-delivery" },
                        { text: "评论与弹幕", link: "/zh/extractor/comments" },
                        { text: "流的元数据", link: "/zh/extractor/stream-metadata" },
                        { text: "SponsorBlock", link: "/zh/extractor/sponsorblock" },
                    ],
                },
                {
                    text: "服务",
                    items: [
                        { text: "各服务一览", link: "/zh/extractor/services" },
                        { text: "深入 YouTube", link: "/zh/extractor/youtube-service" },
                    ],
                },
                {
                    text: "提取器中的 SABR",
                    items: [
                        { text: "概览", link: "/zh/extractor/sabr" },
                        { text: "启动会话", link: "/zh/extractor/sabr-probe" },
                        { text: "请求", link: "/zh/extractor/sabr-request" },
                        { text: "UMP 与解码", link: "/zh/extractor/sabr-decoding" },
                        { text: "媒体、分段与索引", link: "/zh/extractor/sabr-media" },
                        { text: "已缓冲范围与跳转", link: "/zh/extractor/sabr-buffered" },
                        { text: "会话驱动", link: "/zh/extractor/sabr-session" },
                        { text: "控制部分参考", link: "/zh/extractor/sabr-control-parts" },
                    ],
                },
                {
                    text: "参与贡献",
                    items: [
                        { text: "添加服务", link: "/zh/extractor/adding-a-service" },
                        { text: "插件", link: "/zh/extractor/plugins" },
                        { text: "构建提取器", link: "/zh/extractor/building" },
                    ],
                },
            ],
            "/zh/developer-guide/": [
                {
                    text: "SABR 指南",
                    items: [
                        { text: "简介", link: "/zh/developer-guide/introduction" },
                        { text: "SABR 的由来", link: "/zh/developer-guide/sabr-origins" },
                        { text: "SABR 协议", link: "/zh/developer-guide/sabr-protocol" },
                        { text: "深入 BotGuard", link: "/zh/developer-guide/sabr-botguard" },
                        { text: "认证", link: "/zh/developer-guide/sabr-attestation" },
                    ],
                },
            ],
        },

        outline: { label: "本页内容" },
        lastUpdated: { text: "最后更新" },
        docFooter: { prev: "上一页", next: "下一页" },
        darkModeSwitchLabel: "外观",
        lightModeSwitchTitle: "切换到浅色主题",
        darkModeSwitchTitle: "切换到深色主题",
        langMenuLabel: "切换语言",
        sidebarMenuLabel: "菜单",
        returnToTopLabel: "返回顶部",
        skipToContentLabel: "跳到正文",
        notFound: {
            title: "页面不存在",
            quote: "这个页面可能已移动或删除。",
            linkLabel: "返回首页",
            linkText: "返回首页",
        },

        footer: {
            message: `由 <a href="https://github.com/Priveetee" target="_blank" class="footer-link"><svg class="footer-icon github-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg> Priveetee</a> 为开源项目 <a href="https://github.com/InfinityLoop1308/PipePipe" target="_blank" class="footer-link"><img src="/Docs-PipePipe/pipepipe.png" class="footer-icon"> PipePipe</a> 编写`,
            copyright: `Copyright © ${new Date().getFullYear()}`,
        },

        editLink: {
            pattern:
                "https://github.com/Priveetee/Docs-PipePipe/edit/main/docs/:path",
            text: "在 GitHub 上编辑此页",
        },
    },
});

export const zhSearch = {
    translations: {
        button: { buttonText: "搜索", buttonAriaLabel: "搜索" },
        modal: {
            displayDetails: "显示详细列表",
            resetButtonTitle: "清除搜索",
            backButtonTitle: "关闭搜索",
            noResultsText: "没有找到结果",
            footer: {
                selectText: "选择",
                selectKeyAriaLabel: "回车键",
                navigateText: "切换",
                navigateUpKeyAriaLabel: "向上键",
                navigateDownKeyAriaLabel: "向下键",
                closeText: "关闭",
                closeKeyAriaLabel: "Esc 键",
            },
        },
    },
};

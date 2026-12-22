# Troubleshooting

Start from what you see on your screen. Each page gives the cause in a few words, then
the steps to follow in the app.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/en/issue-triage.svg-->
</div>

## First steps

1. Make sure that you have the official PipePipe. It is free, has no ads and is not on
   Google Play; [check yours](/user-guide/official-app#check-your-app) if you have a
   doubt.
2. Update it. Compare your version with
   [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases): a fixed
   problem only needs an update.
3. Close PipePipe completely, open it again and retry.
4. Find your problem in the list below.

## Find your problem

| What you see | Where to look |
| --- | --- |
| "YouTube is limiting requests", "Sign in to confirm you're not a bot", "got HTML, expected JSON" | [YouTube limits your network](./youtube-playback#youtube-limits-your-network) |
| **Network error** on every YouTube video | [DNS filtering](./youtube-playback#every-youtube-video-fails-check-dns-filtering) |
| A countdown before the video | [A countdown appears](./youtube-playback#a-countdown-appears-before-the-video) |
| The video stops around 0:59 | [Playback stops with a 403](./youtube-playback#playback-stops-around-1-minute-with-a-403) |
| "Could not get any stream" everywhere | [YouTube changed its encryption](./youtube-playback#could-not-get-any-stream-on-every-video) |
| Only one video fails | [One video fails](./youtube-playback#one-video-or-a-few-fail-while-other-videos-play) |
| "Android WebView failed to initialize", "Android WebView is required", "WebView error" | [WebView](./webview) |
| The picture stutters, freezes or is black | [Picture, sound, and Android Auto](./android) |
| The quality is lower than expected | [Which resolution you get](/user-guide/settings-player#which-resolution-you-get) |
| A problem on a TV or a TV box | [PipePipe on a TV](./tv) |
| Background, popup, fullscreen, queue, gestures | [Background, popup, fullscreen, and queue](./player-modes) |
| A download fails, is slow, or has the wrong language | [Downloads](./downloads) |
| "What's New" does not update, an empty channel | [Playlists, history, and subscriptions](./library-and-feeds) |
| SoundCloud, Bandcamp, PeerTube or media.ccc.de disappeared | [Plugins](/user-guide/plugins) |
| Login, logout, age limit, members-only video | [Accounts and services](./accounts-and-services) |
| A filter or a blocked channel does not work, no subtitles | [Filters, comments, and subtitles](./content-controls) |
| Titles in another language, a missing button | [Interface and language](./interface-and-language) |
| Wrong or empty search results | [Search](./search) |
| "App not installed", an update or an import fails | [Setup, updates, and backups](./setup) |
| Ads in the app, another name than PipePipe, an app from Google Play | [Is it the real PipePipe?](/user-guide/official-app) |

## You did not find it

Search the [existing issues](https://github.com/InfinityLoop1308/PipePipe/issues), open
and closed, with the exact words of the message. If nobody reported it, see
[Reporting a problem](./reporting).

::: tip Can't find a setting?
Tap the magnifying glass at the top of **Settings** and type a word of its name.
:::

![PipePipe Settings with the search button at the top right](/screenshots/pipepipe-settings-5.6.2-api36.png)

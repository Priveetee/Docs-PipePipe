# Settings reference

This visual reference complements the focused [Player](./settings-player),
[Behavior](./settings-behavior) and [Playback Gestures](./playback-gestures)
pages. The captures are examples, not a promise that your screens look
identical. Labels can move; use Settings search if yours differ.

## Player and gestures

The Player screen combines quality, format, opening action, app-switch, autoplay,
and queue controls. The Gestures screen controls player interactions separately.

<div class="screenshot-callout" role="img" aria-label="Player settings with preferred open action and minimize-on-app-switch highlighted">
  <img src="/screenshots/pipepipe-player-5.5.0-api36.png" alt="Player settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="1615" width="1056" height="195" rx="28" />
    <circle class="callout-number" cx="760" cy="1615" r="42" /><text x="760" y="1615">1</text>
    <rect class="callout-box" x="12" y="1820" width="1056" height="240" rx="28" />
    <circle class="callout-number" cx="760" cy="1820" r="42" /><text x="760" y="1820">2</text>
  </svg>
</div>

*Reference capture: Android 16/API 36. **1** is used for external links handed to PipePipe; **2** controls leaving the main player for another app.*

![Gesture settings](/screenshots/pipepipe-gestures-5.5.0-api36.png)

## Appearance, content, and feed

**Appearance** changes the theme, the grid and the tabs. These settings change what
you see; they do not repair a video that fails.

![Appearance settings](/screenshots/pipepipe-appearance-5.5.0-api36.png)

Lower on the screen:

- **Channel tabs** chooses the tabs shown on the page of a channel: Shorts, live,
  playlists, albums, podcasts, courses and others. A tab only appears when the channel
  has something in it.
- **Play buttons on list pages** chooses the pages that show the Background, Play All
  and Popup buttons above a list. All are enabled by default; restart the app after a
  change.
- **Show live chat and danmaku as chat** and **Danmaku Settings** are explained in
  [Live chat and danmaku](./core-features#live-chat-and-danmaku).

![Lower part of the Appearance settings with Play buttons on list pages, live chat and danmaku](/screenshots/pipepipe-appearance-end-5.5.0-api36.png)

**Content** changes the language of the app, the content country and the preferred
audio language. The list of PeerTube instances is there too, once the
[PeerTube plugin](./plugins#use-another-peertube-site) is installed.

![Content settings](/screenshots/pipepipe-content-5.6.2-api36.png)

**Feed** controls how "What's New" is updated; see
[Playlists, history, and subscriptions](/issues/library-and-feeds#what-s-new-does-not-update).

![Feed settings](/screenshots/pipepipe-feed-5.7.1-api36.png)

## Local data and filtering

History and cache, filters, and SponsorBlock each affect different data or
surfaces. Change one category at a time when diagnosing an unexpected result.

![History and cache settings](/screenshots/pipepipe-history-cache-5.5.0-api36.png)

### Content Filter

**Settings > Content Filter** has two parts. **Video filtering** hides videos,
playlists and channels; **Comment filtering** hides comments.

![Content Filter settings, video filtering](/screenshots/pipepipe-content-filter-5.5.0-api36.png)

- **Blocked keywords** hides items whose title contains one of your keywords.
  Matching ignores upper and lower case. Wrap an entry in slashes to use a
  regular expression: `/trailer|teaser/` hides every title that contains
  "trailer" or "teaser".
- **Blocked channels** hides items from channels by name; **Blocked channel
  IDs** does the same by channel ID, written as `Service:ID`, for example
  `YouTube:UCxxxxxxxxxxxxxxxxxxxxxx`, `BiliBili:12345` or `NicoNico:12345`.
  When you choose **Add channel to block list** from a video's long-press menu,
  PipePipe stores the channel ID when the service provides one, and the name
  otherwise.
- **Filter short videos** (YouTube only) and **Filter paid content** are off by
  default; **Filter upcoming items** (premieres and other scheduled items) is on.
- **Apply filters to** chooses where video filtering applies: search results,
  recommended videos, related items, channel videos and playlists. All are
  selected by default.

![Adding the regular expression /trailer|teaser/ as a blocked keyword](/screenshots/pipepipe-filter-add-regex-5.5.0-api36.png)

Under **Comment filtering**, **Blocked keywords** (with the same `/…/`
syntax), **Blocked usernames** and **Blocked channel IDs** hide matching
comments. **Minimum likes** only shows comments with at least that many likes;
`0` turns it off, and pinned comments are always shown.

![Content Filter settings, comment filtering](/screenshots/pipepipe-content-filter-end-5.5.0-api36.png)

![SponsorBlock settings](/screenshots/pipepipe-sponsorblock-5.5.0-api36.png)

## Advanced

Advanced contains compatibility and player-adjacent controls. Do not switch
several of them together: record the initial value, change one option, and
retest the same video. For decoder and surface workarounds, see
[Android playback and integration](/issues/android).

![Advanced settings on Android 16](/screenshots/pipepipe-advanced-5.5.0-api36.png)

### DeArrow

**Settings > Advanced > DeArrow** replaces clickbait YouTube titles and
thumbnails with ones submitted by the DeArrow community. It is off by default;
once **Enable DeArrow** is on, you can choose to replace titles, replace
thumbnails, use a frame from the video when nobody submitted a thumbnail, keep
the original thumbnail when no frame is available, and convert titles written in
capitals to normal case. **Clear DeArrow cache** downloads every title and
thumbnail again.

<div class="screenshot-callout" role="img" aria-label="DeArrow settings with Enable DeArrow highlighted">
  <img src="/screenshots/pipepipe-dearrow-5.5.0-api36.png" alt="DeArrow settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="630" width="1056" height="215" rx="28" />
    <circle class="callout-number" cx="760" cy="630" r="42" /><text x="760" y="630">1</text>
  </svg>
</div>

*Reference capture: Android 16/API 36. **1** turns DeArrow on; the options below
stay greyed out until you do.*

### Other useful options

| Setting in **Settings > Advanced** | What it is for |
| --- | --- |
| **YouTube extraction endpoint** | How PipePipe asks YouTube for a video: [which one to choose](/issues/youtube-playback#choose-the-extraction-endpoint) |
| **ExoPlayer settings** | Stuttering, black picture, time kept in memory: [Picture and sound](/issues/android), [Buffering](./settings-player#buffer-after-starting-or-seeking) |
| **Enable RSS feed for YouTube** | A faster "What's New": [Fast mode](/issues/library-and-feeds#fast-mode-or-normal-mode) |
| **Receive casts from other PipePipe devices** | Lets another PipePipe send a video here: [Casting](./casting) |
| **Keep web session on logout** | Keeps the login of the web page when you log out: [Accounts](/issues/accounts-and-services) |
| **Allow reporting all errors from the error panel** | Shows the **Report** button on every error: [Reporting a problem](/issues/reporting#the-report-button-is-missing) |

## More screens

- **Plugins**: [add SoundCloud, Bandcamp, PeerTube or media.ccc.de](./plugins).
- **Download**: [folders and retries](/issues/downloads).
- **Account**: [login and logout](/issues/accounts-and-services).
- **Updates**: [keep PipePipe up to date](./installation).
- **Backup**: [save and restore your data](./backup-and-restore).

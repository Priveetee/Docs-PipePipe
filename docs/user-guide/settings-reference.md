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

Appearance changes theme, grid, and tab layout. Content changes the app
language, the content country, the preferred audio language and the PeerTube
instances. Feed controls the subscribed-content experience. These are
presentation settings; they do not repair an extractor or playback failure.

![Appearance settings](/screenshots/pipepipe-appearance-5.5.0-api36.png)

Lower on the Appearance screen:

- **Play buttons on list pages** chooses the pages that show the Background,
  Play All and Popup buttons above a list: What's New, channel videos, remote
  playlists, local playlists and history. All are enabled by default; restart
  the app after a change.
- **Show live chat and danmaku as chat** and **Danmaku Settings** are explained
  in [Live chat and danmaku](./core-features#live-chat-and-danmaku).

![Lower part of the Appearance settings with Play buttons on list pages, live chat and danmaku](/screenshots/pipepipe-appearance-end-5.5.0-api36.png)

![Content settings](/screenshots/pipepipe-content-5.5.0-api36.png)

![Feed settings](/screenshots/pipepipe-feed-5.5.0-api36.png)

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

### YouTube extraction endpoint

This is the Advanced setting that decides which YouTube client PipePipe asks for
a video. Open **Settings → Advanced → YouTube extraction endpoint**:

<div class="screenshot-callout" role="img" aria-label="YouTube extraction endpoint picker with the VisionOS, TV (Samsung) and MWEB (SABR) choices highlighted">
  <img src="/screenshots/pipepipe-endpoint-picker-5.5.0-api36.png" alt="YouTube extraction endpoint picker on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="55" y="1005" width="970" height="428" rx="24" />
    <circle class="callout-number" cx="1025" cy="1005" r="42" /><text x="1025" y="1005">1</text>
  </svg>
</div>

*Reference capture: Android 16/API 36 on an anonymous installation. **1** is the
picker with its three choices. A signed-in installation lists MWEB only.*

| Value | What it is | When it fails |
| --- | --- | --- |
| **MWEB (SABR)** | The current session-based path, and the only one that can play SABR formats. A signed-in session is locked to it. | Needs `googleapis.com` and `google.com` reachable for the proof-of-origin token, so a DNS filter breaks it. YouTube can make you wait before playback starts. |
| **VisionOS** | The anonymous default, kept for installations without a session. | YouTube is retiring that client: playback can stop around 0:59 with `Response code: 403`. |
| **TV (Samsung)** | An anonymous alternative based on a YouTube TV client. Live streams still use MWEB. | It arrived the same day the maintainer wrote that a new no-wait workaround "will only last for some time" and that SABR is the long-term path ([#3007](https://github.com/InfinityLoop1308/PipePipe/issues/3007)); treat it as temporary. |

If a report shows `Endpoint: visionos` and playback stops around 0:59, switch to
**MWEB (SABR)**. The symptom and the checks around it are in [YouTube playback,
network, and sign-in](/issues/youtube-playback#playback-stops-around-1-minute-with-a-403).

![YouTube extraction endpoint entry set to MWEB (SABR) in Advanced settings on Android 16](/screenshots/pipepipe-advanced-endpoint-5.5.0-api36.png)

*Reference capture: the same entry in the Advanced list, here set to MWEB (SABR).
Your value may differ; that is the value to note in a report.*

## More task-specific screens

- [Downloads](/issues/downloads) shows destination and retry controls.
- [Accounts and services](/issues/accounts-and-services) shows service entries
  and WebView-cookie clearing.
- [Setup, updates, and backups](/issues/setup) highlights prereleases and the
  manual update check.
- [Backup and restore](./backup-and-restore) highlights export before import.
- [Playback, network, and sign-in](/issues/youtube-playback#endpoint-is-evidence-not-a-magic-switch)
  covers the endpoint choice and the 0:59 `403` case.

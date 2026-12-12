# Filters, comments, and subtitles

## A keyword does not hide anything

Open **Settings > Content Filter > Blocked keywords** and check these points:

1. **One entry per keyword.** Tap **+** for each one. A line such as `trailer, teaser`
   looks for exactly that text, with the comma.
2. **Apply filters to** must include the place where you still see the video: search,
   related videos, channels, playlists.
3. Refresh the list: what was already loaded does not change.

![Content Filter settings](/screenshots/pipepipe-content-filter-5.5.0-api36.png)

To block several words in one line, write them between slashes and separate them with
a vertical bar: `/trailer|teaser/`.

![Adding an entry that blocks two words at once](/screenshots/pipepipe-filter-add-regex-5.5.0-api36.png)

The keywords are compared with the title that PipePipe receives. When YouTube
[translates a title](./interface-and-language#video-titles-are-in-another-language),
the word you blocked may not be in it.

## Hide Shorts

Turn on **Settings > Content Filter > Filter short videos**. It works on YouTube. In
the subscription feed, Shorts can still get through with the
[fast mode](./library-and-feeds#fast-mode-or-normal-mode), which does not recognise
them.

## Blocking a channel

Long-press one of its videos, then choose **Add channel to block list**.

- **It does not unsubscribe you** and does not remove anything from your history. You
  can unblock the channel without losing anything.
- **The page of a blocked channel stays closed**, even if you removed every place from
  **Apply filters to**. To open it, remove the channel from **Blocked channels** or
  **Blocked channel IDs**.
- A channel you blocked by its name comes back if it changes its name. Blocking it from
  the long-press menu is safer: PipePipe then keeps its ID when it can.

## A channel shows only a few videos

When your filters hide most of the videos of a page, PipePipe may stop before loading
the rest. Remove **channel videos** from **Apply filters to**, then open the channel
again. If everything appears, one of your filters is too broad: turn them back on one
by one.

A filter cannot apply to a single channel only: the entries are the same everywhere.

## Comments

- **Some comments are missing.** Look at the second part of **Settings > Content
  Filter**: blocked keywords, blocked usernames, and **Minimum likes**, which must be
  `0` to show everything.
- **"Filtered X comments" appears.** Your filters hid all the comments of the page.
- **No comments at all.** The author may have turned them off. Check the page in a
  browser.

The comments that scroll over the video on BiliBili and NicoNico have their own
settings; see [Live chat and danmaku](/user-guide/core-features#live-chat-and-danmaku).

## Subtitles

- **Automatic translation is greyed out.** It needs a YouTube account; see
  [Accounts and services](./accounts-and-services).
- **No subtitles are offered.** The video may have none. Check it in a browser.
- **They are too small or hard to read.** Open **Settings > Player > Captions**, then
  restart the app.

## Report a filter problem

Copy the entry exactly as you typed it, and say where the video still appears. Add the
address of the video and whether **Apply filters to** includes that place.

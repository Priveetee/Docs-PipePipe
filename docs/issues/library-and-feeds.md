# Playlists, history, and subscriptions

## "What's New" does not update

### Some channels are not loaded

1. Wait for the update to finish: the counter is in the notification.
2. Refresh once more. A short connection failure is enough to skip a few channels.
3. If YouTube [limits your network](./youtube-playback#youtube-limits-your-network),
   the feed stops too.

### PipePipe closes during the update

Updating hundreds of channels needs memory, and Android closes the app when the phone
runs out of it. It mostly happens on phones with 2 or 3 GB.

1. Update PipePipe: recent versions use less memory.
2. Restart the phone, then let PipePipe open completely before you refresh.
3. Stay in PipePipe until the end.
4. Turn on the **fast mode**, described below.

### Fast mode or normal mode

The fast mode only exists for YouTube. It is **Settings > Advanced > Enable RSS feed for
YouTube**, off by default.

| | Normal mode | Fast mode |
| --- | --- | --- |
| Speed | Slower | Much faster |
| Duration of the videos | Shown | Missing |
| Shorts | Not loaded | Loaded |
| Live streams | Not loaded, unless you ask for them | Loaded, but shown as ordinary videos |

To see live streams in the normal mode, turn on **Check for livestreams when updating the
feed**, on the same screen. The update then takes twice as long, and YouTube may block you
sooner.

![Feed settings](/screenshots/pipepipe-feed-5.7.1-api36.png)

*In **Settings > Feed**, **Feed update threshold** is the time during which a channel is
not checked again.*

## A channel shows no video

1. Read the message at the bottom of the screen, if there is one.
2. Close PipePipe completely and open the channel again. This failure is often random.
3. If only a few videos appear, your
   [filters](./content-controls#a-channel-shows-only-a-few-videos) may be hiding the
   others.

## A channel tab is missing

Open **Settings > Appearance > Channel tabs** and choose the tabs to display:
Shorts, live, playlists, courses and others. **Courses** appears on the YouTube
channels that publish some. A tab only shows when the channel has something to put in
it.

## Subscriptions

- **Some disappeared after an update.** They probably belong to SoundCloud, Bandcamp,
  PeerTube or media.ccc.de. [Install the plugin](/user-guide/plugins): they are still
  there.
- **The import stops with errors.** The channels listed no longer exist, or YouTube
  refused the request. The other ones are imported. Import the same file again later
  for the missing ones.
- **Blocking a channel does not unsubscribe you.** See
  [Filters](./content-controls#blocking-a-channel).

## Playlists

PipePipe handles two kinds of playlists:

- a **local playlist** is stored on your device, and you can change it;
- an **online playlist** belongs to its service; PipePipe only displays it.

**Sorting by upload date does not exist.** YouTube only says "1 year ago", so PipePipe
cannot sort old videos correctly. You can sort by the original order, the duration or
the name; see [Sort a list](/user-guide/core-features#sort-a-list).

**An online playlist is incomplete.** Scroll to the end to load the rest, or turn on
**Settings > Advanced > Load full playlist**.

## History and positions

- **A video always starts from the beginning.** Check **Resume playback** in
  **Settings > History and cache**, and that **Always start play from beginning** is
  off in **Settings > Advanced**.
- **You cannot mark a whole channel as watched.** This does not exist in PipePipe.
- **To remove many entries,** open the history, then the **⋮** menu: you can filter by
  date, select several items, or clear everything.

## Report a problem with your library

```text
PipePipe version and device (with its memory):
Local playlist or online playlist? Address of the channel or playlist:
Number of subscriptions:
Fast mode on or off:
What you see, and the error report if there is one:
```

Do not publish your full list of subscriptions.

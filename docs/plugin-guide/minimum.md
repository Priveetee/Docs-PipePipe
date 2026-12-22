# A minimal plugin

**Goal:** open PipePipe, search for an artist, pick a recording and press Play.
For most services, that is a useful first release. One kind of result and one
playable source per recording are enough.

It is easiest to start with a shared link. Once that recording plays, search
just needs to return links that open the same way.

## Register one service

Choose **Use this template** in [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate).
The template already creates a service for you. Keep these pieces in sync:

- `plugin.json` identifies your plugin. Pick a permanent `pluginId`, set the
  author and make `entryClass` point to your renamed plugin class. Omit
  `legacyServiceId` for a new service.
- The entry class returns your service with the ID PipePipe assigns. The service
  name must match `name` in the manifest. Declare the media you offer, such as
  audio for a podcast or video for a concert recording.
- Give the service its site address. The template reads `base_url` from a
  setting. For a fixed site you can return its address directly and remove that
  setting. If the site requires an [account](./settings#which-features-need-an-account),
  include login from the start.

## Connect one link to one playable source

Take a real share link. Suppose it looks like `https://example.org/watch/42`.
The two parts that matter for playback are `getStreamLHFactory()` and
`getStreamExtractor()` in the service.

| Part | What to supply for this recording |
| --- | --- |
| Link recognition | Accept the site's recording links, extract `42` and turn it back into a stable page URL. Decline unrelated URLs. |
| Details | A title, the correct stream type and the applicable age limit. The default is unrestricted. For a recording, give its length in seconds so [resume](./playback#resume) works. |
| Media | One playable source, such as an MP4 with picture and sound, an audio track for a podcast, or an HLS or DASH manifest [in the right place](./playback#manifests). A video-only track by itself does not qualify. |

Use the documented empty values for unavailable artwork and author details,
and empty lists for stream types you do not supply. For example, a combined
MP4 can go in `getVideoStreams()` with no separate audio or video-only entries.
The app can play it without a channel page, comments, subtitles or playlists.

## Make recordings searchable

Start with one search box and one list of recordings. For example, a search
for **Alice** might return *Alice at the Hall* and *Alice Live in Berlin*.
The listener can discover both concerts without knowing their titles or URLs.

The template has two search placeholders to replace:

- `getSearchQHFactory()` describes the query. Provide one default **All** filter
  at ID `0`, which the app asks for when Search opens. The query can use the
  site's default order.
- `getSearchExtractor()` uses the listener's words to fetch matching recordings.
  Give each result a title, stream type and canonical page URL. For *Alice at
  the Hall*, return `https://example.org/watch/42` so tapping it opens the
  recording you already support. A thumbnail, artist and duration help listeners
  tell similar performances apart.

Get the playable source when the listener opens a result. This keeps a search
for twenty concerts from making twenty extra requests. If the site splits
results into pages, carry the query and cursor into the next page.

You can leave suggestions, advanced filters, channel results and playlists for
later. Keep the template's empty `KioskList` until you want a browsable list.

### What if the site has no search endpoint?

For a small catalogue, match the query against titles and artists locally.
If the site only exposes a rolling list, offer that list as a **Latest** kiosk
so people can still discover recordings. Describe the scope of any local search,
for example “Search recent concerts”.

If neither kind of search is possible, the app still shows Search. Keep the
default filter and have the search extractor return `InfoItemsPage.emptyPage()`
without making a request. That avoids an exception, but gives users no way to
find items by keyword. Tell them where they can browse instead.

## Use it

[Build and install the plugin](./testing#build-the-first-package), restart
PipePipe and select the service. Search for an artist and open a recording from
the results. If it plays, you have the basic experience most people need.

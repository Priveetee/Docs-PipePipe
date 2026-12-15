# A minimal plugin

**Goal:** someone finds a recording on the website, chooses **Share → PipePipe**
in their browser and presses Play. The website can handle all browsing. One
working source is enough, even if the site offers ten qualities.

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
| Media | One playable source, such as an MP4 with picture and sound, an audio track for a podcast, or an HLS or DASH manifest. A video-only track by itself does not qualify. |

Use the documented empty values for unavailable artwork and author details,
and empty lists for stream types you do not supply. For example, a combined
MP4 can go in `getVideoStreams()` with no separate audio or video-only entries.
The app can play it without a channel page, comments, subtitles or playlists.

## Can I leave out search and browsing?

Yes. Keep the template's empty `KioskList` if you have no lists to show. Leave
unsupported channel, playlist and comment link factories unset as in the
template. You do not need a website search endpoint.

**Search still has an entry in the app.** API 1.3 has no switch to hide it.
The [search screen](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/fragments/list/search/SearchFragment.java)
asks for a default filter when it opens, before anyone submits a query. Replace
the two search placeholders in the template if people will select your service:

- `getSearchQHFactory()` should supply a query handler with one default **All**
  filter at ID `0` and a valid URL for the query. No sort options are needed.
- `getSearchExtractor()` can return `InfoItemsPage.emptyPage()` for its results,
  with no next page and no network request. The app then shows an empty result
  instead of an exception. Suggestions can stay disabled.

Describe the plugin as **playback from shared links** so people know where to
start. If the site has a short catalogue, filtering those titles locally is
another option.

## Use it

[Build and install the plugin](./testing#build-the-first-package), restart
PipePipe and share a recording from the browser. If it opens and plays, you
have a usable plugin. Publishing it in a public repository is optional.

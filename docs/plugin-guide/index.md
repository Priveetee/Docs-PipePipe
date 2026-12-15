# Developing a PipePipe plugin

A plugin adds one service to PipePipe. You decide what people can find, play and
follow. PipePipe supplies the screens, player, downloads and local library.

With AI coding tools now widely available, this guide leaves the step-by-step
implementation to the [template](https://github.com/InfinityLoop1308/PipePipePluginTemplate)
and [extractor reference](/extractor/adding-a-service). It explains which features
make sense for your site, what PipePipe expects from them and how to tell whether
they work together.

## What should people be able to do?

Suppose you are adding a concert archive. A listener shares a concert, leaves
halfway through the second set, then finishes it on the train. They follow the
artist and expect next week's recording to appear in their feed.

That gives you four tests before you have written any code:

1. **Share a concert.** The mobile link and the search result open the same recording.
2. **Come back tomorrow.** History still works after the original media URL expires.
3. **Continue the second set.** Starting playback actually resumes at the saved position.
4. **Follow the artist.** A new recording appears after refreshing subscriptions.

One working Play button proves very little about the last three. For example,
[an early Twitch integration](https://github.com/InfinityLoop1308/PipePipeExtractor/issues/130)
showed the correct progress on screen but started from zero because the recording
had no duration in its details.

## Map the site to PipePipe

Start with what people **play**, **follow** and **play in order**. Those are a
*stream*, a *channel* and a *playlist*. A *kiosk* is a browseable list such as a
chart that someone can open without searching. A channel tab groups one creator's
content, such as concerts or albums.

| Site | Stream | Channel | Playlist | Kiosk |
| --- | --- | --- | --- | --- |
| Concert archive | Recording | Artist | Tour | New recordings |
| Podcast directory | Episode | Show | Season | Top shows' episodes |
| Live platform | Live room, replay or clip | Broadcaster | Highlights | Live now |
| Music catalogue | Track | Artist | Album | Charts |

A show can be both a channel and a collection of seasons. If listeners want the
next episode in their subscription feed, expose the show as a channel. Give each
season a playlist if people also want to play it from the beginning. The channel
can put the newest episode first while the playlist keeps episode order.

For the concert archive, ask one more question: does each song have its own
playable page? If the site publishes a single two-hour recording with a set list,
use chapters. Each song then gets a jump target without creating a dozen history
entries for the same recording.

## Choose a first release

| If people come to… | Get this working first | Then consider |
| --- | --- | --- |
| Watch a link someone sent | [Shared links, playback and resume](./playback) | Subtitles, chapters, audio tracks, related items |
| Find something to play | [Search or a useful kiosk](./discovery) | Suggestions, filters, multiple result types |
| Follow a creator | [Channel, dated uploads and feed refresh](./subscriptions) | Live tab, playlists, subscription import |
| Listen away from the screen | [Audio playback and a tested download](./playback#downloads) | Language choices, album order, artwork |
| Use a particular site or account | [Instance selection or account support](./settings) | Site-specific preferences and theme |

For a live service, test a broadcaster who is offline as well as one who is live.
For an archive, include a recording old enough to have a different link format.
For a music service, make the last track of a long album part of your test.

## What the plugin owns

The plugin recognises links and supplies information about the site. An
*extractor* reads one detail page or list. An *item* is the smaller description
shown in a list. PipePipe can display an item without ever opening its details.
This distinction matters for [duration](./playback#resume), dates and author links.

PipePipe stores local subscriptions, history and local playlists. Following an
artist locally does not follow them on the website. Likewise, reading comments
does not add a screen for posting them. Check the existing service features before
promising a new interaction that would require changes to the app.

## Start a project

Use **Use this template** in [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate).
Choose a permanent `pluginId`, rename the package and entry class together, and
make the service name match `name` in `plugin.json`. Leave `legacyServiceId` out
for a new site. See the [manifest reference](/extractor/plugins#plugin-json) for
what each field means.

This guide covers **plugin API 1.3**. Keep a list of real links and expected
results alongside your project. The [test and release guide](./testing) shows
how to try a build locally, reproduce problems and distribute an update.

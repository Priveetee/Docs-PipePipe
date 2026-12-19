# Developing a PipePipe plugin

A plugin adds one service to PipePipe. For most sites, start with **search and
playback**. Someone who has never visited the site should be able to find a
recording in PipePipe and play it without leaving the app.

With AI coding tools now widely available, this guide focuses on what PipePipe
can do, which features your site needs and how the app uses the data you provide.
For implementation details, start with the [plugin template](https://github.com/InfinityLoop1308/PipePipePluginTemplate)
and the [extractor reference](/extractor/adding-a-service). This guide covers plugin API 1.3.

## How much do you want to support?

Imagine a listener searches for an artist, spots a concert they haven't heard
and taps it to listen. [A minimal plugin](./minimum) can do that with one search
category and one playable source per recording.

What if the listener has no artist in mind? A **Latest concerts** kiosk can
show recent recordings using [the same search API](./discovery#kiosks).
If they want to follow an artist and see next week's concert in their feed,
add channels.

| What would you like to do? | Where to start |
| --- | --- |
| Find a recording and play it | [A minimal plugin](./minimum) |
| Resume a recording, choose quality or jump to a song | [Links and playback](./playback) |
| Browse recent releases, filter results or play an album in order | [Search, lists and playlists](./discovery) |
| Follow a creator and see new uploads | [Channels and subscriptions](./subscriptions) |
| Use a site that requires a login or lets people choose a server | [Settings and accounts](./settings) |
| Install your build or share it with others | [Build, install and release](./testing) |

## Map the site to PipePipe

Start with what people **play**, **follow** and **play in order**. Those are a
*stream*, a *channel* and a *playlist*. A *kiosk* is a list people can browse
without searching, such as a chart. A channel tab groups one creator's content.

| Site | Stream | Channel | Playlist | Kiosk |
| --- | --- | --- | --- | --- |
| Concert archive | Recording | Artist | Tour | New recordings |
| Podcast directory | Episode | Show | Season | Latest episodes |
| Live platform | Live room, replay or clip | Broadcaster | Highlights | Live now |
| Music catalogue | Track | Artist | Album | Charts |

A podcast can have a channel for the show and a playlist for each season.
The channel can put the newest episode first while each playlist starts with
episode one. If a concert is one continuous recording, use chapters for the set
list. That gives each song a jump target while keeping one entry in history.

## What does PipePipe handle?

PipePipe provides the player, download interface, history, local playlists and
subscriptions. The plugin recognises links and supplies the site's data. An
*extractor* reads one detail page or list. An *item* is the smaller description
shown in a list. PipePipe can display an item without ever opening its details.
That distinction matters for [duration](./playback#resume), dates and author links.

Following an artist in PipePipe saves a local subscription. It does not change
who you follow on the website. Similarly, displaying comments gives people a
way to read them; posting would need a separate interaction in the app.

# Channels and subscriptions

Add a channel when people want to follow a creator or browse their work. PipePipe
stores the subscription locally. The plugin supplies a stable channel link and
the creator's recent items.

## What does a refresh read?

When PipePipe refreshes subscriptions through a channel, it opens the saved
channel URL and reads the **main list**. If the initial list is empty and has a
continuation, it requests the next page. The [feed loader](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/local/feed/service/FeedLoadManager.kt)
does not visit every channel tab looking for uploads.

Suppose an artist's main page contains a biography, with recent concerts under
**Recordings** and tours under **Playlists**. Browsing the channel works, yet
subscribers may see no new recordings. Put recent concerts in the main list as
well. The tab can still offer the full archive.

## How do live broadcasts appear?

When users enable the live check, PipePipe also looks for a tab whose first
content filter is `ChannelTabs.LIVESTREAMS`. Naming a tab “Live” only changes
what people see. The filter identifies it to the app. PipePipe combines its
stream items with the main list and removes duplicates by URL.

If a broadcaster is offline, keep their channel available. People may still
want to subscribe or browse past broadcasts. A replay should link to that
particular recording, even after the broadcaster starts another show.

## Which links and dates matter?

- **Channel URL:** use the same link from search results and recording details.
  A change of display name should leave existing subscriptions usable.
- **Recording URL:** use the same canonical link wherever the concert appears.
  A different share parameter on each refresh can make one recording look like
  several.
- **Publication date:** list recent items first and include the correct time
  zone. Leave an unknown date unknown. Using the refresh time makes old concerts
  appear new. Scheduled events can be hidden by the user's filter for future items.

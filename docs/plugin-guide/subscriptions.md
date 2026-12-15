# Channels and subscriptions

A listener can browse an artist's recordings on the channel page, subscribe and
still see nothing in the feed. Open the channel and refresh subscriptions as two
separate tests. They do not necessarily request the same lists.

## What does a refresh read?

The [client's feed loader](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/local/feed/service/FeedLoadManager.kt)
starts with the URL saved for each subscription.

1. **Dedicated feed.** If the user has enabled this mode and the service offers
   a `FeedExtractor`, PipePipe uses its items. A lightweight feed can save a
   full channel request for every subscription. Check which kinds of release it
   includes before relying on it.
2. **Channel path.** Otherwise PipePipe loads the channel's main list. If the
   initial list is empty but has a continuation, it requests the next page.
   It does not crawl every tab for uploads.
3. **Live check on the channel path.** When enabled, PipePipe looks for a tab
   whose first content filter is `ChannelTabs.LIVESTREAMS`. It combines those
   stream items with the main list and removes duplicates by URL. A tab with
   the visible title “Live” alone is insufficient.

For example, suppose the concert archive puts the artist biography on the main
page, the newest concerts under **Recordings** and tours under **Playlists**.
Everything looks right when browsing. On the channel path the feed sees no
recordings. Put recent recordings in the channel's main list as well. A dedicated
feed alone would only help people using that mode.

## What counts as an update?

Use the same canonical channel link in author links and search results. A display
name can change. An artist switching from a stage name to a real name should not
cause a second subscription. Keep older saved links working when the site moves.

Return recent items first and supply a real publication date, including the
correct offset, when the site provides one. Using the refresh time for an unknown
date makes old concerts appear new. A scheduled event can be hidden by the user's
filter for future items. The loader also excludes round-the-clock replay streams
marked as such. Do not mark a normal replay as a looping broadcast.

## Test with a real subscription

| Action | Expected result | If it fails, inspect |
| --- | --- | --- |
| Tap the artist in a search result, then in the player. | Both lead to the same subscription. | Channel link and instance. |
| Subscribe to an artist with recent recordings and refresh. | Recent recordings appear with sensible dates. | Main list, dates and feed mode. |
| Arrange a new upload on a test channel and refresh twice. | The upload appears once. | Stable URL across refreshes. |
| Check a live broadcaster, then an offline one. | Live items have the correct status; the offline channel still opens. | Live tab identity, live check setting and offline metadata. |
| Switch feed modes if a dedicated feed is supported. | The expected release types are available in each. | Compare feed items with the main list directly. |

## Do I need subscription import?

No. Local subscriptions work independently of an importer. `SubscriptionExtractor`
is for bringing an existing list of follows into PipePipe, for example from a
site export. `FeedExtractor` supplies updates for channels the user already
follows. Neither action follows or unfollows the creator on the website.

See [subscriptions and feeds](/extractor/subscriptions-and-feeds) for the extractor
interfaces and the [built-in plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins)
for examples of channel layouts.

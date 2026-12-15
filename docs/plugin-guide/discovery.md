# Search, lists and playlists

Give people a way to reach their first item without knowing its URL. For an
archive, start with search. For a live service, a **Live now** kiosk may be more
useful than a search box that requires knowing a broadcaster's name.

## Choose the right entry point

| What people ask for | Feature | What to return |
| --- | --- | --- |
| What's on today? | Kiosk | A list such as **Live now** or **Latest concerts**. |
| Where is this artist? | Channel results | A link to the artist, even when offline. |
| Which shows feature this song? | Stream results | Links to the matching recordings. |
| Can I hear a whole album? | Playlist results | Tracks in the site's intended order. |
| What should I watch next? | Related items | Other recordings, excluding alternate links to the current one. |

If the site has no search endpoint, you can offer a kiosk or rely entirely on
shared links. PipePipe still shows Search, so provide a default **All** filter
and return an empty page without making a request. The [minimal plugin](./minimum#can-i-leave-out-search-and-browsing)
explains how to handle the two template placeholders.

## Keep names separate from links

A search response might contain a display name `Riot Games`, an account slug
`riotgames` and a numerical ID. Show the first and build the channel link from
the identifier the site actually accepts. Escaping the space cannot turn a
display name into an account slug. A [real search failure](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins/pull/1#issuecomment-6671995710)
exposed this distinction.

A query containing `&` or `+` needs to reach the site as the user typed it.
A name in the response may contain spaces or non-Latin characters even when the
query is ASCII. If one item has no usable link, skip that entry and keep the
others. If the whole response is unreadable, report the failure so the user can
distinguish it from a search with no matches.

## Give each row enough information

A list can appear in search, a playlist or the subscription feed without the
user opening a detail page. Return the stable link, type and title. Include the
thumbnail, author link, duration and publication date when available. A formatted
label like “yesterday” cannot replace a date the app can compare.

Prefer the data already available in the listing. If a page of 30 results needs
31 requests, check whether a batch endpoint exists or whether a missing optional
field can wait until the user opens the item.

## Keep the same search across pages

Suppose someone chooses **Recordings → Oldest first**. The second page should
continue that query in the same order. Carry the query, filters, order and any
server cursor with the page. A cursor stored on the shared service can be
overwritten when someone opens a second search.

A repeated first page usually means the next request lost its cursor. A sudden
switch to popular results suggests a missing filter or sort order. When there
is no continuation, end the list. A short page alone may mean that some items
were filtered out.

Search suggestions are optional. They offer completions while the user types,
before the app submits a full search.

## Playlists, comments and replies

An album or tour is an ordered collection. Preserve track order across page
boundaries. A repeated song may be intentional, so deduplicating by title can
silently remove an encore. Open the last track and verify that it plays the
version listed on the album.

Replies need their own continuation for each thread. Loading more under one
comment should leave the other threads alone. A failure to load comments should
leave the recording playable.

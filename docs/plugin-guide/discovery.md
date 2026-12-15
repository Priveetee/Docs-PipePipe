# Search, lists and playlists

Give people a way to reach their first item without knowing its URL. For an
archive, start with search. For a live service, a **Live now** kiosk may be more
useful than a search box that requires knowing a broadcaster's name.

## Choose the right entry point

| What people ask for | Feature | Check in the app |
| --- | --- | --- |
| What's on today? | Kiosk | Open the list when it is empty as well as at peak time. |
| Where is this artist? | Channel results | Tapping the name opens a channel, even if the artist is offline. |
| Which shows feature this song? | Stream results | Results open the matching recording. |
| Can I hear a whole album? | Playlist results | Play all in the site's intended order. |
| What should I watch next? | Related items | The current item does not recommend itself under another URL. |

A kiosk is a list the service offers to the app. Choose names that explain the
selection, such as **Latest concerts** or **Live now**. Keep the identity stable
when translating a title. If the site cannot search, check what happens when a
user opens Search on your target client: the template's search placeholders
throw an exception. A working kiosk does not exercise them.

## Keep names separate from links

A search response might contain a display name `Riot Games`, an account slug
`riotgames` and a numerical ID. Show the first and build the channel link from
the identifier the site actually accepts. Escaping the space cannot turn a
display name into an account slug. A [real search failure](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins/pull/1#issuecomment-6671995710)
exposed this distinction.

Try a display name with spaces, a non-Latin name and a query containing `&` or
`+`. Check the **returned items** as well as the query. One malformed item should
leave the rest of the list usable. If every item fails, report the failure rather
than telling the user there are no matches.

## Give each row enough information

A list can appear in search, a playlist or the subscription feed without the
user opening a detail page. Return the stable link, type and title. Include the
thumbnail, author link, duration and publication date when available. A formatted
label like “yesterday” cannot replace a date the app can compare.

Prefer the data already available in the listing. If a page of 30 results needs
31 requests, check whether a batch endpoint exists or whether a missing optional
field can wait until the user opens the item. Reading the [list extractor
reference](/extractor/list-extractors) helps distinguish an item failure from a
whole-page failure.

## Test the second and last pages

1. Search for a common term. Pick a category and a sort order that visibly change
   the results. For example, choose **Recordings → Oldest first**.
2. Scroll past the first page. The next request needs the original query,
   category, order and any cursor the site supplied. A repeated first page or a
   sudden switch to popular results usually points to missing state.
3. Open another search, then return. A cursor kept only on a shared service
   object can now belong to the wrong list. Keep continuation data with its page.
4. Reach the last item. End the list when the site has no continuation. Avoid
   handing back the same cursor indefinitely. A page can be short because some
   items were filtered out, even when the server has more.

Search suggestions are a separate feature. Typing a partial title should offer
completions without running a full search for each keystroke. See [filters](/extractor/search-and-filters)
and [paging](/extractor/paging).

## Playlists, comments and replies

An album or tour is an ordered collection. Preserve track order across page
boundaries. A repeated song may be intentional, so deduplicating by title can
silently remove an encore. Open the last track and verify that it plays the
version listed on the album.

For comments, test an item with comments disabled, one with no comments yet and
one with multiple pages of replies. Replies need their own continuation for each
thread. Open two threads in turn and check that loading more in one leaves the
other alone. A failure to load comments should not prevent playback. See
[comments and replies](/extractor/comments) for how the extractor represents them.

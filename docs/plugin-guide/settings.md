# Settings, accounts and errors

Before adding a setting, write down what changes when the user switches it.
“Show festival recordings in Latest” changes a site query and belongs in the
plugin. “Prefer 720p” is usually a decision the [player can already make](./playback#which-qualities-should-i-expose).

## What can the app display?

PipePipe builds the settings page from `plugin.json`. Give each choice a stable
stored value and a title people can recognise. Changing a title then leaves the
saved choice intact.

| Site preference | Setting type | Example |
| --- | --- | --- |
| Include festival recordings | `boolean` | Off by default |
| Catalogue region | `select` | One of the site's region codes |
| Types of release | `multiselect` | Albums and singles, but no previews |
| Custom catalogue address | `string` | A URL the site supports |

`select` and `multiselect` require API 1.2 or later. Their defaults are one
allowed value and an array of allowed values, respectively. Read them with
`getString` and `getStringSet`. The manifest supplies the defaults; API 1.3's
`getString(key)` needs no second copy in Java. Values removed from the allowed
list are ignored. Try an upgrade with a saved choice that no longer exists.

A custom address is useful for one endpoint. For a service like PeerTube where
people switch between multiple servers, look at `ServiceInstances`. The app
supplies the picker and the service handles its instance list. Switch sites, then
reopen a saved item from the first one: it must still resolve on the original site.

For branding, supply a square, transparent, single-colour icon that still reads
when tinted. The theme can set light and dark primary colours. Black mode uses
the dark colour. Check all three before release. See the [manifest examples](https://github.com/InfinityLoop1308/PipePipePluginTemplate#pluginjson).

## Which features need an account?

Test the site anonymously first. A public concert may play in full even though
an anonymous search returns only five results. Keep that public path available.
PipePipe provides a web login for cookie-based accounts and, since API 1.2, a
manual token input for services that support it. The latter does not obtain,
validate or renew a token for the user.

If the site has independent uses for an account, declare `login.functions` with
clear titles, for example **Search** and **Recordings**. All uses start enabled.
PipePipe provides the effective account state and selected functions when the
service starts and when the account changes. A service can outlive a login.
Update any cached client when the user changes these choices or logs out.

| Try this | What to check |
| --- | --- |
| Stay signed out. | Public recordings work. The reason for a restricted recording is clear. |
| Enable the account for search only. | Search changes as expected. Playback retains its anonymous behaviour. |
| Enable recordings for an account entitled to a test item. | Open details, start playback and seek. A title and poster alone prove only that details loaded. |
| Log out, then open a different recording. | The new request reflects the signed-out state without a restart. |

This distinction came up in [Twitch's playback discussion](https://github.com/MohrJonas/TwitchPipePipePlugin/issues/9).
The account page existed, but the playback path behaved differently from other
requests. Document exactly which features you tested. See the [account declarations](https://github.com/InfinityLoop1308/PipePipePluginTemplate#account-declarations)
for the available controls.

## What should a failure mean?

If a user opens a subscriber-only concert, they need to know whether signing in
would help. A generic parsing error makes a normal restriction look like a broken
plugin. In API 1.3, choose the most specific reason the site actually supplies.

| What happened | Signal |
| --- | --- |
| The site explicitly requires login | `NeedLoginException` |
| The item is private, paid, age-limited or region-limited | The corresponding `AccessRestrictedException` subtype, such as `PaidContentException` |
| The recording was removed | `ContentNotAvailableException` |
| The broadcast has not started | `LiveNotStartException` |
| The site returned a different structure and required data cannot be read | `ParsingException`, with the failing operation and cause |
| An optional field is absent | The documented empty value for that field; keep the rest of the item usable |

In API 1.3 a catch for `ParsingException` no longer covers content restrictions
or unavailability. A missing WebView is an environment problem. Keep these cases
separate when deciding whether another attempt could help.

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

A `select` default is one allowed value; a `multiselect` default is an array of
allowed values. Read them with `getString` and `getStringSet`. The manifest
supplies the defaults, so `getString(key)` needs no second copy in Java. If a
later release removes an option, PipePipe ignores that stored value.

A custom address is useful for one endpoint. For a service like PeerTube where
people switch between multiple servers, look at `ServiceInstances`. The app
supplies the picker and the service handles its instance list. Switch sites, then
reopen a saved item from the first one: it must still resolve on the original site.

For branding, supply a square, transparent, single-colour icon that still reads
when tinted. The theme can set light and dark primary colours. Black mode uses
the dark colour.

## Which features need an account?

If the catalogue or playback is unusable without an account, make sign-in the
first step. A members-only archive can require login for the entire service.
A public archive may need no account support at all. For a mixed catalogue,
explain which recordings or actions require login.

Declare `login` in `plugin.json` for the account screen. PipePipe supports web
login for cookie-based accounts and manual token input. If a service only needs
one account mode, leave `login.functions` out. Declare separate choices only if
users have a reason to enable account access for one feature but not another.

**PipePipe updates the service automatically** at startup and when account
settings change, including logout. A plugin that reads the service's current
account state when it makes a request needs no extra change listener. If the
plugin creates a separate API client that copies those values once, only that
copy needs refreshing. The [app's account update](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/plugin/PluginManager.kt)
updates the service, not private objects created by the plugin.

## What should a failure mean?

If a user opens a subscriber-only concert, they need to know whether signing in
would help. A generic parsing error makes a normal restriction look like a broken
plugin. Choose the most specific reason the site actually supplies.

| What happened | Signal |
| --- | --- |
| The site explicitly requires login | `NeedLoginException` |
| The item is private, paid, age-limited or region-limited | The corresponding `AccessRestrictedException` subtype, such as `PaidContentException` |
| The recording was removed | `ContentNotAvailableException` |
| The broadcast has not started | `LiveNotStartException` |
| The site returned a different structure and required data cannot be read | `ParsingException`, with the failing operation and cause |
| An optional field is absent | The documented empty value for that field; keep the rest of the item usable |

A catch for `ParsingException` does not cover content restrictions
or unavailability. A missing WebView is an environment problem. Keep these cases
separate when deciding whether another attempt could help. The full hierarchy is in
[Errors and exceptions](/extractor/errors).

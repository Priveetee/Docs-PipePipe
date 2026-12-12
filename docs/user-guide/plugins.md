# Plugins

PipePipe comes with YouTube, BiliBili and NicoNico. The other services are
plugins: small additions that you install from inside the app.

**SoundCloud, Bandcamp, PeerTube and media.ccc.de are plugins.** If one of them
disappeared from your app after an update, install its plugin and it comes back,
with your subscriptions and your history.

## Install a plugin

1. Open **Settings > Plugins** and turn on **Allow plugins**.
2. Read the warning, then tap **Enable**.
3. Under **Available**, tap the service you want, then **Install**.
4. Tap **Restart** when PipePipe offers it. The plugin only works after that.

<div class="screenshot-callout" role="img" aria-label="Plugins settings with Allow plugins and the Available list highlighted">
  <img src="/screenshots/pipepipe-plugins-5.6.2-api36.png" alt="Plugins settings on Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="322" width="1056" height="236" rx="28" />
    <circle class="callout-number" cx="900" cy="322" r="42" /><text x="900" y="322">1</text>
    <rect class="callout-box" x="12" y="1150" width="1056" height="1140" rx="28" />
    <circle class="callout-number" cx="900" cy="1150" r="42" /><text x="900" y="1150">2</text>
  </svg>
</div>

***1** allows plugins. **2** lists the ones you can install.*

Then open the side menu (**☰**) and tap the name of the current service, at the
top: the new service is in the list.

<div class="screenshot-callout" role="img" aria-label="Service list in the side menu, with the PeerTube instance highlighted">
  <img src="/screenshots/pipepipe-services-5.6.2-api36.png" alt="Side menu showing YouTube, BiliBili, NicoNico and a PeerTube instance">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="935" width="745" height="120" rx="28" />
    <circle class="callout-number" cx="697" cy="935" r="42" /><text x="697" y="935">1</text>
  </svg>
</div>

***1** is a PeerTube plugin, shown under the name of its site.*

If your subscriptions or playlists need a plugin that is missing, PipePipe offers
it when it starts (**Plugins needed**).

::: warning Only install what you trust
A plugin has the same access as PipePipe itself, including your logins. The
plugins listed at first come from the PipePipe project. The ones you add from
another repository are not checked by PipePipe.
:::

## Open a link from a plugin service

A SoundCloud or PeerTube link does not open PipePipe directly from your browser.
Use **Share** instead, then choose PipePipe.

## Use another PeerTube site

PeerTube is made of many independent sites, called instances. The plugin starts
with one. To add yours:

1. Open **Settings > Content > PeerTube instances**. The entry appears once the
   plugin is installed.
2. Tap the add button and type the address of the site, which must start with
   `https://`.
3. In the side menu, the small arrow next to the PeerTube site lets you switch
   from one to another.

## Add more plugins

Under **Repositories**, at the bottom of the Plugins screen:

- **Add awesome-pipepipe-plugins** adds a list maintained by the community;
- **Add repository** accepts the address of any other repository, if it starts
  with `https://`.

A repository only fills the **Available** list. Nothing is installed until you
tap it. Plugins marked as adult content stay hidden unless you turn on **Show
NSFW plugins**.

## Update or remove a plugin

Open **Settings > Plugins** and tap the plugin under **Installed**. **Update**
appears when a new version exists; **Uninstall** removes it and keeps your
subscriptions and history for that service. Restart PipePipe afterwards.

## When something goes wrong

| What you see | What to do |
| --- | --- |
| The plugin is installed, but the service is not in the menu | Restart PipePipe completely. |
| **Requires a newer PipePipe** | Update PipePipe, then install the plugin. |
| **The plugin is now signed with a different key** | Its publisher changed. If you trust the new one, uninstall the plugin, then install it again. |
| **Withdrawn by the repository maintainers** | Uninstall it. |
| PipePipe crashes when you switch service, or the service list is wrong | Update the plugins and PipePipe, then restart. If it goes on, uninstall the last plugin you added. |
| Some SoundCloud tracks never play | They are protected by SoundCloud (DRM). PipePipe cannot play them; other tracks work. |

For a problem with one plugin only, report it to the author of that plugin: the
error screen offers **Report to plugin author**. For the four services above,
report it to PipePipe.

Do you want to write a plugin? See [Plugins](/extractor/plugins) in the extractor
documentation.

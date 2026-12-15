# Test and release a plugin

Use a **debug build of PipePipe** and the standard Android emulator to test a
package on your computer. The emulator can reach a local repository without a
public release. A regular PipePipe build requires an HTTPS repository.

## Build the first package

Start in the root of your copy of [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate#requirements).
Use JDK 25 and the Android SDK packages `build-tools;37.0.0` and
`platforms;android-36`. Point `ANDROID_HOME` or `sdk.dir` in `local.properties` at
the SDK. For a sibling extractor checkout, set `extractorDir=../PipePipeExtractor`
in `local.properties`; the default build follows the extractor's `main` branch.

```sh
./gradlew :tools:genKey   # First time only, if you do not have signing.key
./gradlew :tools:index
python3 -m http.server 8000 --bind 127.0.0.1 --directory build/repo
```

Keep `signing.key` private and backed up. Run the server from the project root
with **only `build/repo`** as its served directory. That directory should contain
`index.json` and the `.ppp` it references. Check for packages left from older
builds: the indexing task includes every `.ppp` in that directory.

## Install on the emulator

1. In the emulator's browser, open `http://10.0.2.2:8000/index.json`. You should
   receive the index. `10.0.2.2` is the emulator's alias for the development
   computer's loopback interface. `localhost` would point back at the emulator.
2. In the debug app, enable **Settings → Plugins → Allow plugins**. Choose
   **Add repository** and enter the same URL including `index.json`.
3. Find the service under **Available**, install it and restart PipePipe. Open
   the service menu and select it. See the [installation screenshots](/user-guide/plugins).
4. For the next build, increase `versionCode`, rerun `./gradlew :tools:index`
   in another terminal and refresh the repository. Install the update and restart.
   Verify the installed version before retesting.

If the browser gets the index but PipePipe rejects its address, check the build
variant. The HTTP exception is in the [debug client](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/settings/PluginSettingsFragment.kt).
A plugin compiled locally does not turn a release client into a debug one.

## Separate build problems from device problems

There are three different version checks to keep in mind:

- **Plugin API.** The host accepts the same major and a minor no higher than its
  own. A plugin targeting `1.3` needs a host supporting at least `1.3` within
  major version 1. Lowering the number cannot supply missing classes.
- **Extractor and libraries.** The template compiles against the extractor,
  nanojson, jsoup, commons-lang3 and spotbugs annotations supplied by PipePipe.
  A library visible to Gradle is not necessarily present on the phone. Use
  stable APIs and check the host you plan to support.
- **Android runtime.** JDK 25 builds the project. Android runs it. A method
  overload present on the desktop can be missing on Android 7 (API 24), the
  template's minimum. [URL encoding in Twitch search](https://github.com/MohrJonas/TwitchPipePipePlugin/issues/3)
  was one such case. Test both the oldest supported emulator and a recent device.

## Reproduce a failure

Record the client build, Android API level, installed plugin version, account
mode and the smallest action that fails. Use Android Studio's Logcat with the
running PipePipe process selected. Clear the view, repeat the action once and
look for the first cause and the first frame belonging to the plugin. API 1.3's
`PluginContext` provides preferences and the plugin ID, not a dedicated logger.

| Symptom | First comparison |
| --- | --- |
| A link works from search but not from Share | Compare the original URL and the [canonical link](./playback#which-url-should-i-return). |
| Playback fails only on the second visit | Reopen after the [media URL expires](./playback#why-does-it-only-work-the-first-time). |
| Progress is visible but playback restarts | Check the [detail duration](./playback#resume) on a long replay. |
| Only one search category fails | Compare the [query and continuation](./discovery#test-the-second-and-last-pages) with the unfiltered search. |
| Channel works but the feed is empty | Compare the [main list and dedicated feed](./subscriptions#what-does-a-refresh-read). |
| Works on a desktop or newer phone only | Check the first missing class or method against the oldest Android version. |

## Rehearse an upgrade

In version one, subscribe to a channel, save a recording to a local playlist,
watch part of it and change a plugin setting. Update in place. Reopen the saved
recording, resume, refresh subscriptions and check the setting. A fresh install
cannot exercise those paths. Keep `pluginId`, signing key and saved links stable.
Increase `versionCode` on each release; `versionName` is the label users see.

## How will users get the update?

**Your own repository.** Host the index and packages over HTTPS. Users add the
URL of `index.json`. If `package` is relative, keep the package at the matching
path beside the index. Verify the address from another device.

**The community repository.** Follow the [submission rules](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins#submit-your-plugin).
Use an absolute HTTPS package URL, link the public source, set the content label
accurately and add the table row. The first listing needs maintainer review.
For later releases submit the new entry there too. A GitHub release alone leaves
that index pointing to the old package. Eligible version updates merge once the
repository checks pass; this does not install the update on users' devices.

Enable the project's issue tracker and set `issueUrl` to its HTTPS address.
PipePipe can then direct reports to the plugin author. For problems that require
a client or extractor change, include a minimal reproduction and the versions
that exhibited the behaviour. Remove private account information from reports.

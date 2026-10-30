# Building the extractor

## Layout

`PipePipeExtractor` is a Gradle build with two modules: `:extractor` (the library) and `:timeago-parser`. Java toolchain 25, Gradle 9.5. Plugins: `java-library`, `maven-publish`, and `com.squareup.wire` (protobuf code generation, used by SABR). Key dependencies: `nanojson`, `jsoup`, `okhttp`, `protobuf-java`, `commons-lang3`, `brotli`, `Java-WebSocket`, `autolink`, and `bcprov` (Bouncy Castle). There is no JavaScript engine: YouTube deciphering goes through the app's WebView or the PipePipe API, see [Inside YouTube](./youtube-service#signatures-and-the-n-parameter).

## Composite build

You rarely build the extractor in isolation. PipePipeClient's `settings.gradle` includes it as a composite build:

```gradle
includeBuild('../PipePipeExtractor')
```

The app declares `com.github.InfinityLoop1308.PipePipeExtractor:extractor`, and Gradle substitutes the included `:extractor` project for it. So the client compiles the extractor **working tree** directly, uncommitted changes included. Edit the extractor, build the app, and your changes are in, with no publish or version bump.

## Commands

```bash
# compile the library
./gradlew :extractor:compileJava
```

Gradle needs JDK 17+ to launch; the toolchain pulls JDK 25 for compilation. The `test` and `check` tasks are disabled in the build, and checkstyle was removed, so compilation is the only build-time gate.

## No tests

This fork has no automated tests. There is no `src/test`, no JUnit, no mock `Downloader`, no recorded fixtures. You validate changes by running against the live services, through the app or a small `main()` that calls `NewPipe.init(...)` with a real downloader and then drives `StreamInfo.getInfo(url)` (or the matching list extractor). Compilation is the only automated gate.

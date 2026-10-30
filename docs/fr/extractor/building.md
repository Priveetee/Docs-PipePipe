# Construire l'extracteur

## Disposition

`PipePipeExtractor` est un build Gradle avec deux modules : `:extractor` (la bibliothèque) et `:timeago-parser`. Toolchain Java 25, Gradle 9.5. Plugins : `java-library`, `maven-publish` et `com.squareup.wire` (génération de code protobuf, utilisée par SABR). Dépendances principales : `nanojson`, `jsoup`, `okhttp`, `protobuf-java`, `commons-lang3`, `brotli`, `Java-WebSocket`, `autolink` et `bcprov` (Bouncy Castle). Il n'y a pas de moteur JavaScript : le déchiffrement YouTube passe par la WebView de l'application ou par l'API PipePipe, voir [Dans YouTube](./youtube-service#signatures-et-le-parametre-n).

## Build composite

Vous construisez rarement l'extracteur seul. Le `settings.gradle` de PipePipeClient l'inclut comme build composite :

```gradle
includeBuild('../PipePipeExtractor')
```

L'application déclare `com.github.InfinityLoop1308.PipePipeExtractor:extractor`, et Gradle lui substitue le projet `:extractor` inclus. Le client compile donc directement l'**arbre de travail** de l'extracteur, modifications non commitées comprises. Modifiez l'extracteur, compilez l'application, et vos changements y sont, sans publication ni changement de version.

## Commandes

```bash
# compiler la bibliothèque
./gradlew :extractor:compileJava
```

Gradle a besoin de JDK 17+ pour démarrer ; la toolchain tire JDK 25 pour la compilation. Les tâches `test` et `check` sont désactivées dans le build, et checkstyle a été retiré : la compilation est le seul contrôle au moment du build.

## Pas de tests

Ce fork n'a aucun test automatisé. Il n'y a pas de `src/test`, pas de JUnit, pas de `Downloader` mock, pas de fixtures enregistrées. Vous validez les changements en les exécutant contre les services en direct, via l'app ou un petit `main()` qui appelle `NewPipe.init(...)` avec un vrai downloader puis pilote `StreamInfo.getInfo(url)` (ou l'extracteur de liste correspondant). La compilation est le seul garde-fou automatisé.

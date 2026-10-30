# Compilar el extractor

## Estructura

`PipePipeExtractor` es una compilación de Gradle con dos módulos: `:extractor` (la biblioteca) y `:timeago-parser`. Toolchain de Java 25, Gradle 9.5. Plugins: `java-library`, `maven-publish` y `com.squareup.wire` (generación de código protobuf, usada por SABR). Dependencias clave: `nanojson`, `jsoup`, `okhttp`, `protobuf-java`, `commons-lang3`, `brotli`, `Java-WebSocket`, `autolink` y `bcprov` (Bouncy Castle). No hay motor de JavaScript: el descifrado de YouTube pasa por la WebView de la app o por la API de PipePipe, consulta [Dentro de YouTube](./youtube-service#firmas-y-el-parametro-n).

## Compilación compuesta

Rara vez compilas el extractor por separado. El `settings.gradle` de PipePipeClient lo incluye como compilación compuesta:

```gradle
includeBuild('../PipePipeExtractor')
```

La app declara `com.github.InfinityLoop1308.PipePipeExtractor:extractor`, y Gradle lo sustituye por el proyecto `:extractor` incluido. Así que el cliente compila directamente el **árbol de trabajo** del extractor, incluidos los cambios sin commit. Edita el extractor, compila la app y tus cambios están dentro, sin publicar ni subir de versión.

## Comandos

```bash
# compilar la biblioteca
./gradlew :extractor:compileJava
```

Gradle necesita JDK 17+ para arrancar; la toolchain trae el JDK 25 para la compilación. Las tareas `test` y `check` están desactivadas en la compilación y checkstyle se eliminó, así que compilar es la única comprobación en tiempo de build.

## Sin tests

Este fork no tiene tests automatizados. No hay `src/test`, ni JUnit, ni un `Downloader` simulado, ni fixtures grabados. Validas los cambios ejecutándolos contra los servicios en vivo, a través de la app o de un pequeño `main()` que llame a `NewPipe.init(...)` con un downloader real y luego ejecute `StreamInfo.getInfo(url)` (o el extractor de lista correspondiente). Compilar es la única barrera automatizada.

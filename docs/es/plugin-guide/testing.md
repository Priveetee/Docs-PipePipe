# Compilar, instalar y publicar un plugin

Usa una **versión debug de PipePipe** y el emulador estándar de Android para instalar un paquete desde tu ordenador. El emulador puede acceder a un repositorio local sin publicar nada. Una versión normal de PipePipe exige un repositorio HTTPS.

## Compila el primer paquete {#build-the-first-package}

Empieza en la raíz de tu copia de [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate#requirements). Usa el JDK 25 y los paquetes `build-tools;37.0.0` y `platforms;android-36` del SDK de Android. Indica dónde está el SDK con `ANDROID_HOME` o con `sdk.dir` en `local.properties`. Si tienes el extractor clonado al lado, pon `extractorDir=../PipePipeExtractor` en `local.properties`; si no, la compilación sigue la rama `main` del extractor.

```sh
./gradlew :tools:genKey   # Solo la primera vez, si no tienes signing.key
./gradlew :tools:index
python3 -m http.server 8000 --bind 127.0.0.1 --directory build/repo
```

Mantén `signing.key` en privado y con copia de seguridad. Lanza el servidor desde la raíz del proyecto y sirve **solo `build/repo`**. Esa carpeta debe contener `index.json` y el `.ppp` al que apunta. Comprueba que no queden paquetes de compilaciones anteriores: la tarea de índice incluye todos los `.ppp` de la carpeta.

## Instala en el emulador {#install-on-the-emulator}

1. En el navegador del emulador, abre `http://10.0.2.2:8000/index.json`. Deberías recibir el índice. `10.0.2.2` es el ordenador de desarrollo visto desde el emulador; `localhost` sería el propio emulador.
2. En la app debug, activa **Configuraciones > Plugins > Permitir plugins**. Elige **Añadir repositorio** y escribe la misma URL, con `index.json`.
3. Busca el servicio en **Disponibles**, instálalo y reinicia PipePipe. Abre el menú de servicios y selecciónalo. Consulta las [capturas de la instalación](/es/user-guide/plugins).
4. Para la siguiente compilación, aumenta `versionCode`, vuelve a ejecutar `./gradlew :tools:index` en otra terminal y actualiza el repositorio. Instala la actualización, reinicia y comprueba la versión instalada.

Si el navegador recibe el índice pero PipePipe rechaza la dirección, revisa la variante de la app. La excepción para HTTP está en la [app debug](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/settings/PluginSettingsFragment.kt). Compilar un plugin en local no convierte una versión publicada en una debug.

## Separa los problemas de compilación de los del dispositivo {#separate-build-problems-from-device-problems}

Hay tres comprobaciones de versión distintas:

- **La API de plugins.** El host acepta la misma versión mayor con una menor que no supere la suya. Un plugin para `1.3` necesita un host que admita al menos `1.3` dentro de la versión mayor 1. Bajar el número no hace aparecer las clases que faltan.
- **El extractor y las bibliotecas.** La plantilla compila con el extractor, nanojson, jsoup, commons-lang3 y las anotaciones de spotbugs que aporta PipePipe. Una biblioteca visible para Gradle no está necesariamente en el teléfono. Usa API estables y comprueba el host que piensas admitir.
- **El sistema Android.** El JDK 25 compila el proyecto, pero lo ejecuta Android. Una variante de un método que existe en el ordenador puede faltar en Android 7 (API 24), el mínimo de la plantilla. La [codificación de URL en la búsqueda de Twitch](https://github.com/MohrJonas/TwitchPipePipePlugin/issues/3) fue uno de esos casos.

## Si algo va mal {#if-something-goes-wrong}

Anota la versión de la app, el nivel de API de Android, la versión instalada del plugin, el modo de cuenta y la acción más pequeña que falla. En Android Studio, abre Logcat con el proceso de PipePipe en ejecución. Limpia la vista, repite la acción una vez y busca la primera causa y la primera línea que pertenezca al plugin. En la API 1.3, `PluginContext` da las preferencias y el id del plugin, no un registro propio.

| Síntoma | Primera comparación |
| --- | --- |
| Un enlace funciona desde la búsqueda, pero no desde Compartir | Compara la URL original con el [enlace canónico](./playback#which-url-should-i-return). |
| La reproducción solo falla en la segunda visita | Vuelve a abrir cuando [caduque la URL del medio](./playback#why-does-it-only-work-the-first-time). |
| La página se abre, pero una grabación se detiene enseguida en una pantalla negra | Comprueba [dónde va el manifiesto](./playback#manifests). |
| Se ve el progreso, pero la reproducción empieza de nuevo | Comprueba la [duración en la página de detalle](./playback#resume) de una repetición larga. |
| Solo falla una categoría de búsqueda | Compara la [consulta y su continuación](./discovery#keep-the-same-search-across-pages) con la búsqueda sin filtro. |
| El canal funciona, pero el feed está vacío | Compara la [lista principal y las pestañas](./subscriptions#what-does-a-refresh-read). |
| Solo funciona en el ordenador o en un teléfono más nuevo | Busca la primera clase o el primer método que falta en la versión de Android más antigua. |

## Compartir el plugin es opcional {#sharing-the-plugin-is-optional}

Para uso personal puedes parar después de la instalación. Para una actualización, conserva el mismo `pluginId`, la misma clave de firma y los mismos enlaces guardados. Aumenta `versionCode` en cada publicación; `versionName` es la etiqueta que se muestra.

**Tu propio repositorio.** Aloja el índice y los paquetes en HTTPS. La gente añade la URL de `index.json`. Si `package` es relativo, deja el paquete en la ruta correspondiente junto al índice. Comprueba la dirección desde otro dispositivo.

**El repositorio de la comunidad.** Sigue las [reglas de envío](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins#submit-your-plugin). Usa una URL de paquete absoluta en HTTPS, enlaza el código fuente público, indica con exactitud el tipo de contenido y añade la fila de la tabla. La primera inscripción la revisa un mantenedor. En las versiones siguientes, envía allí también la nueva entrada: una release de GitHub por sí sola deja ese índice apuntando al paquete antiguo. Las actualizaciones que cumplen los requisitos se fusionan cuando pasan las comprobaciones del repositorio; eso no instala nada en los dispositivos.

Activa el seguimiento de incidencias del proyecto y pon su dirección HTTPS en `issueUrl`. Así PipePipe puede dirigir los informes al autor del plugin. Si un problema exige un cambio en la app o en el extractor, incluye una reproducción mínima y las versiones donde ocurre. Quita de los informes la información privada de la cuenta.

# Dentro del servicio de YouTube

YouTube es el servicio más grande y volátil, y el que con más probabilidad te llevará al código. Este es el mapa.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/es/youtube-service.svg-->
</div>

## Clientes InnerTube

Aquí no hay una API pública de YouTube. El extractor habla **InnerTube**, el
RPC interno propio de YouTube, enviando el contexto que espera un cliente
oficial. Ese contexto contiene nombre/versión, plataforma o dispositivo, idioma,
país y endpoint.

Las rutas del reproductor se seleccionan en `YoutubeStreamExtractor`:

```java
fetchConfiguredJsonPlayer(...)     // VisionOS o TV (Samsung), sin sesión
fetchMwebJsonPlayer(...)           // MWEB: SABR para vídeos y directos terminados
fetchMwebHlsManifest(...)          // manifiesto MWEB de directos para TV (Samsung)
fetchAndroidReelMuxedFormats(...)  // respaldo usado solo con VisionOS
```

| Endpoint en la app | Valor interno | Sin sesión | Con sesión | Vídeo normal | Directo terminado | Directo |
| --- | --- | --- | --- | --- | --- | --- |
| **VisionOS** | `visionos` | Por defecto | No | URLs directas | HLS | HLS |
| **MWEB (SABR)** | `mweb` | Sí | Única opción | SABR | SABR | HLS |
| **TV (Samsung)** | `tv_samsung` | Sí | No | URLs directas | HLS | HLS, a través de MWEB |

### La retirada de VisionOS

**VisionOS** es el endpoint por defecto en modo anónimo. El cliente Android lo
elige cuando no hay cookies guardadas, y **MWEB (SABR)** en cuanto existe una
sesión (`App.reconcileYoutubePlayerClient` en PipePipeClient). Durante mucho
tiempo fue la ruta que funcionaba sin cuenta; YouTube está retirándola.

Lo que falla son las peticiones de medios, no la extracción. La respuesta del
player se sigue leyendo y sigue listando formatos; es un chunk de medios más
tarde en la reproducción el que vuelve con HTTP 403. En los informes de
usuarios aparece como **Source error**, `ERROR_CODE_IO_BAD_HTTP_STATUS` y, casi
siempre, una parada hacia 0:59.

La salida es poner **Configuraciones > Avanzado > Endpoint de extracción de YouTube** en
**MWEB (SABR)**. MWEB es además la única ruta que construye flujos SABR, así que es la
que sigue recibiendo trabajo. No es gratis: MWEB necesita que `googleapis.com` y
`google.com` sean accesibles para el token proof-of-origin, así que un filtrado DNS lo
rompe de otra forma.

Un detalle útil al leer el código: `NewPipe.setYoutubePlayerClient()` solo acepta
`mweb`, `visionos` y `tv_samsung`. Cualquier otro valor, incluida una preferencia que
dejó una versión antigua, recae en `visionos`.

Los ids y versiones de cliente viven en `ClientsConstants` y los helpers de
peticiones. Las peticiones hacen POST a `youtubei/v1/<endpoint>` (`player`,
`next`, `browse`, `search`) a través de los helpers JSON correspondientes.
Distintos clientes exponen distintos conjuntos de flujos y chocan con distintos
muros, así que una obtención suele consultar varias respuestas y fusionarlas,
mediante el reparto paralelo `CancellableCall` del [Flujo de extracción](./extraction-flow).

## Firmas y el parámetro `n`

YouTube protege las URLs de flujo de dos formas: una **firma** revuelta, y un **parámetro `n`** de throttling que lastra la velocidad de reproducción si no se transforma. La forma habitual de resolver ambos es descargar el `base.js` del player y ejecutar su JavaScript.

Este fork lo hace de otra manera, y es la mayor divergencia respecto a upstream.
Ya no hay motor de JavaScript en el extractor. `YoutubeApiDecoder` consulta un
decodificador en dos pasos:

1. **El decodificador local que registra la app.** PipePipe registra
   `WebViewJavaScriptDecoder` al arrancar con `YoutubeApiDecoder.setLocalDecoder()`;
   ejecuta el código del player en la WebView de Android. Para encontrar el player
   actual, lee una página web de YouTube; cuando YouTube responde a esa página con una
   comprobación antibots, los metadatos del player vienen de la API de decodificación:
   una dirección saturada pierde la decodificación local pero mantiene la
   reproducción.
2. **La API de decodificación de PipePipe**, usada cuando no hay decodificador
   local o cuando falla. Un decodificador local que falla se descarta y se vacía
   la caché, así que las peticiones siguientes van directas a la API:

```java
// petición de respaldo, un valor cada vez
GET https://api.pipepipe.dev/decoder/decode?player=<playerId>&sig=<value>
GET https://api.pipepipe.dev/decoder/decode?player=<playerId>&n=<value>
```

`YoutubeJavaScriptPlayerManager` es la puerta de entrada (`getSignatureTimestamp`,
`deobfuscateSignature`, `getUrlWithThrottlingParameterDeobfuscated`,
`deobfuscateBatch`), con resultados en caché. Ten en cuenta los dos caminos en
escenarios sin conexión o de auto-alojamiento: con una WebView que funcione, el
descifrado se queda en el dispositivo; sin ella, depende de que la API sea
accesible.

## `ItagItem`: de itag a formato

YouTube identifica cada formato con un **itag** entero. `ItagItem` es la tabla de búsqueda: una lista estática que asigna a cada itag su `ItagType` (`AUDIO`, `VIDEO`, `VIDEO_ONLY`), `MediaFormat` y resolución/fps o bitrate. `getItag(id)` resuelve uno; el extractor de flujo lo usa para rellenar el códec, la resolución y los rangos de bytes init/index que necesita un manifiesto DASH.

## Creadores de manifiestos DASH

Algunos formatos de YouTube no llegan como un manifiesto listo, así que el paquete `dashmanifestcreators` sintetiza uno:

- **`YoutubeProgressiveDashManifestCreator`**: envuelve una URL progresiva como DASH usando rangos de bytes.
- **`YoutubeOtfDashManifestCreator`**: flujos de secuencia OTF ("on the fly"), obtenidos como `sq=0`, `sq=1`, ...
- **`YoutubePostLiveStreamDvrDashManifestCreator`**: directos finalizados (DVR).

`DeliveryType` (`PROGRESSIVE`, `OTF`, `LIVE`) selecciona cuál aplica.

## SABR

La ruta de delivery más reciente es **SABR**, el protocolo de sesión de YouTube,
y tiene su propio paquete (`services/youtube/sabr`, incluidos
`YoutubeSabrSession`, `YoutubeSabrRequest`, `YoutubeSabrRequestHelper`,
`YoutubeSabrResponse`, `SabrResponseDecoder` y `UmpReader`). MWEB la usa para
los vídeos normales y para los directos terminados, cuando la respuesta del reproductor
contiene una URL de streaming SABR; un directo en curso usa HLS.
El extractor de flujo
expone los formatos SABR y el driver de sesión devuelve segmentos de medios
completados. La [Guía SABR](/es/developer-guide/introduction) dedicada cubre ese
protocolo de principio a fin.

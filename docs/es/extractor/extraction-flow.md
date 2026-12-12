# Flujo de extracción

Aquí tienes una petición de principio a fin: una URL de visualización de YouTube convertida en un `StreamInfo`. El esqueleto es el mismo para cada servicio y cada tipo de contenido. Solo cambian `onFetchPage` y los getters.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/es/extraction-flow.svg-->
</div>

## De la URL al extractor

`StreamInfo.getInfo(String url)` es el punto de entrada público. Resuelve el servicio y luego construye el extractor:

```java
getInfo(url)
  -> getInfo(NewPipe.getServiceByUrl(url), url)
  -> getInfo(service.getStreamExtractor(url));
```

`getStreamExtractor(url)` pasa la URL por `getStreamLHFactory().fromUrl(url)`. La fábrica acepta la URL, extrae el id y produce una URL canónica. Todavía no hay red: el resultado es solo un `LinkHandler` validado, y el extractor que alimenta conoce su id y su URL antes de haber descargado nada.

## La descarga

`getInfo(extractor)` llama a `extractor.fetchPage()` una vez, que delega en el `onFetchPage(Downloader)` concreto. Aquí es donde vive la E/S.

Toma `YoutubeStreamExtractor.onFetchPage` como caso concreto. Primero llama a `NewPipe.checkWebViewAvailable()`, que detiene la extracción de inmediato cuando la app no puede crear un WebView. Después lee el `videoId` de `getId()` y dispara varias peticiones InnerTube en paralelo a través de la API asíncrona del downloader (`CancellableCall`):

- una respuesta del player **web**,
- el endpoint **next** para los metadatos, que es obligatorio,
- la respuesta del player del endpoint elegido: **VisionOS** por defecto sin sesión, **MWEB** cuando la cuenta tiene cookies, o **TV (Samsung)**,
- una respuesta **Android Reel**, solo con VisionOS, usada como respaldo para algunos fallos,
- el número de dislikes, solo cuando la opción está activa; nada lo espera.

En un directo con **TV (Samsung)**, una petición MWEB más obtiene el manifiesto HLS.

El endpoint viene de `NewPipe.getYoutubePlayerClient()`. Los valores posibles, y por qué VisionOS está desapareciendo, se describen en
[Dentro del servicio de YouTube](./youtube-service#la-retirada-de-visionos) y, para los usuarios, en la
[guía de reproducción](/es/issues/youtube-playback#la-reproduccion-se-detiene-hacia-el-minuto-1-con-un-403).

```java
public void onFetchPage(@Nonnull final Downloader downloader) {
    NewPipe.checkWebViewAvailable();
    final String videoId = getId();
    ...
    final CancellableCall webPageCall = YoutubeParsingHelper.getWebPlayerResponse(...);
    final CancellableCall nextDataCall = getJsonPostResponseAsync(NEXT, body, ...);
    final CancellableCall jsonPlayerCall;
    switch (NewPipe.getYoutubePlayerClient()) {
        case "visionos":
        case "tv_samsung":
            jsonPlayerCall = fetchConfiguredJsonPlayer(...);
            break;
        default:
            jsonPlayerCall = fetchMwebJsonPlayer(...);
            break;
    }
    ...
}
```

El JSON parseado aterriza en campos del extractor (`nextResponse`, las respuestas del player, etc.). No se devuelve nada: `fetchPage()` solo prepara el objeto. Por eso exactamente los getters llaman a `assertPageFetched()` antes de tocar nada.

Por qué varios clientes a la vez: distintos clientes InnerTube exponen distintos conjuntos de flujos y disparan distintas restricciones. El extractor saca lo que necesita de cada uno y los fusiona.

## Construir el modelo

Una vez descargada la página, `getInfo` ejecuta tres pasadas. Las dos primeras deben tener éxito; la última recoge sus errores en el `StreamInfo`:

```java
streamInfo = extractImportantData(extractor); // url, type, id, name, age limit
extractStreams(streamInfo, extractor);        // audio / video / video-only / subtitles
extractOptionalData(streamInfo, extractor);   // duration, description, uploader, ...
```

- **`extractImportantData`** construye el `StreamInfo` a partir de los campos imprescindibles. El camino de YouTube aquí también distingue entre contenido restringido por edad y bloqueado por país, y lanza `ContentNotAvailableException` con el mensaje real del servidor en lugar de uno engañoso.
- **`extractStreams`** saca los formatos reproducibles, y falla si no hay ninguno. Esto es lo que el reproductor consume al final, y donde se decide el `DeliveryMethod` (progressive, DASH, HLS, SABR). Ese es el tema de [Flujos y delivery](./streams-and-delivery).
- **`extractOptionalData`** es en el mejor de los casos. Una descripción o una miniatura que falte degrada un campo, no hace fallar el vídeo.

SponsorBlock va aparte: `getInfo` lanza su petición en su propio hilo antes de `fetchPage()`, y la espera como mucho tres segundos más al final. Consulta [SponsorBlock](./sponsorblock).

## El mismo esqueleto en todas partes

Las listas siguen la forma idéntica con un paso extra. En lugar de un único `getInfo`, un `ListExtractor` devuelve `getInitialPage()`, y recorres `getPage(nextPage)` mientras `hasNextPage()` sea verdadero. La descarga, los campos cacheados y la recolección tolerante a errores son todos iguales. Cambia `StreamExtractor` por `ChannelExtractor` o `SearchExtractor` y lo único que cambia de verdad son `onFetchPage` y cómo se parsean los campos.

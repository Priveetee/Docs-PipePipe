# Añadir un servicio

Un servicio es una subclase de `StreamingService` más una carpeta de extractores y manejadores de enlaces (link handlers). Los servicios nuevos se escriben como [plugins](./plugins): un paquete aparte que la app carga en tiempo de ejecución, creado a partir de [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate). Solo YouTube, BiliBili y NicoNico están integrados en el extractor. El código del servicio es el mismo en ambos casos; aquí está la lista completa, con los métodos exactos que estás obligado a implementar.

## 1. Regístralo

Un plugin no toca `ServiceList`. Su `PipePipePlugin.createService(serviceId, context)` devuelve el servicio, y la app lo registra con un id a partir de 1000. Pasa ese `serviceId` sin cambios al constructor de `StreamingService`:

```java
public final class MyServicePlugin implements PipePipePlugin {
    @Nonnull
    @Override
    public StreamingService createService(final int serviceId,
                                          @Nonnull final PluginContext context) {
        return new MyService(serviceId, context.getPreferences());
    }
}
```

Un servicio integrado va en la lista `BUILT_IN` de `ServiceList`, con el siguiente id libre por debajo de 1000. Los ids se persisten en suscripciones, historial y marcadores, así que nunca los reutilices ni los reordenes:

```java
YouTube  = new YoutubeService(0),
BiliBili = new BilibiliService(5),
NicoNico = new NiconicoService(6)
// ids 1 to 4 stay reserved for the former built-in services, now plugins
```

## 2. El `StreamingService`

Hereda de `StreamingService(id, name, capabilities)` e implementa `getBaseUrl()` más las dos familias de factorías.

Factorías de LinkHandler:

```java
getStreamLHFactory(); getChannelLHFactory(); getChannelTabLHFactory();
getPlaylistLHFactory(); getSearchQHFactory(); getCommentsLHFactory();
```

Factorías de extractores:

```java
getStreamExtractor(LinkHandler);      getChannelExtractor(ListLinkHandler);
getChannelTabExtractor(ListLinkHandler); getPlaylistExtractor(ListLinkHandler);
getSearchExtractor(SearchQueryHandler);  getCommentsExtractor(ListLinkHandler);
getSuggestionExtractor(); getSubscriptionExtractor(); getKioskList();
```

Declara tu conjunto de `MediaCapability` (`AUDIO`, `VIDEO`, `LIVE`, `COMMENTS`, ...) para que la app solo ofrezca lo que soportas. Sobrescribe `getSupportedLocalizations()` / `getSupportedCountries()` si haces algo más que `en-GB`.

## 3. Manejadores de enlaces

Para cada tipo de contenido, una factoría que implemente `getId`, `getUrl`, `onAcceptUrl` (y el `getUrl` filtrado para listas). Mantén estables el id y la [URL canónica](/es/plugin-guide/playback#which-url-should-i-return): la app guarda los flujos por id de servicio y URL.

## 4. Extractores

Cada uno extiende la base correspondiente y hace su E/S en `onFetchPage(Downloader)`. Los métodos abstractos que debes rellenar, por base:

- **`StreamExtractor`**: `getName`, `getThumbnailUrl`, `getUploaderUrl`, `getUploaderName`, `getAudioStreams`, `getVideoStreams`, `getVideoOnlyStreams`, `getStreamType`. Da la [duración necesaria para reanudar](/es/plugin-guide/playback#resume) en las grabaciones, aunque `getLength()` tenga un valor por defecto.
- **`ChannelExtractor`**: `getAvatarUrl`, `getSubscriberCount`, `getDescription` (más `getInitialPage` / `getPage` de `ListExtractor`).
- **`PlaylistExtractor`**: `getUploaderUrl`, `getUploaderName`, `getUploaderAvatarUrl`, `isUploaderVerified`, `getStreamCount`.
- **`SearchExtractor`**: `getInitialPageInternal`, `getPageInternal`.
- **`SuggestionExtractor`**: `suggestionList(query)`. **`SubscriptionExtractor`**: `getRelatedUrl`. **`KioskExtractor`**: `getName`.

`getFeedExtractor`, los bullet comments y la importación de suscripciones son opcionales: la base devuelve null o lanza `UnsupportedOperationException` hasta que los sobrescribas.

## 5. Replica una estructura existente

Usa un servicio actual como plantilla, en el extractor o en [PipePipe-builtin-plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins):

```
<name>/
  <Name>Service.java
  extractors/    <Name>StreamExtractor, ChannelExtractor, PlaylistExtractor, SearchExtractor, ...
  linkHandler/   <Name>StreamLinkHandlerFactory, ChannelLinkHandlerFactory, ...
  search/filter/ (only if you expose filters)
```

Para un plugin, compila y firma el paquete con las tareas de Gradle de la plantilla y luego instálalo desde un repositorio; consulta [Plugins](./plugins#escribir-un-plugin). Un servicio integrado se compila a través de la compilación compuesta (ver [Compilar el extractor](./building)); el cliente lo recoge de inmediato, sin paso de publicación.

# Un plugin mínimo

**Objetivo:** abrir PipePipe, buscar a un artista, elegir una grabación y reproducirla. Para la mayoría de los servicios, eso ya es una primera versión útil. Basta con un tipo de resultado y una fuente reproducible por grabación.

Lo más fácil es empezar por un enlace compartido. Cuando esa grabación se reproduce, la búsqueda solo tiene que devolver enlaces que se abran igual.

## Registra un servicio {#register-one-service}

Elige **Use this template** en [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate). La plantilla ya crea un servicio. Mantén coherentes estas piezas:

- `plugin.json` identifica tu plugin. Elige un `pluginId` definitivo, pon el autor y haz que `entryClass` apunte a tu clase renombrada. No incluyas `legacyServiceId` en un servicio nuevo.
- La clase de entrada devuelve tu servicio con el id que asigna PipePipe. El nombre del servicio debe coincidir con `name` en el manifiesto. Declara los medios que ofreces, por ejemplo audio para un pódcast o vídeo para un concierto grabado.
- Da al servicio la dirección de su sitio. La plantilla lee `base_url` de un ajuste. Si el sitio es fijo, puedes devolver su dirección directamente y quitar ese ajuste. Si el sitio exige una [cuenta](./settings#which-features-need-an-account), incluye el inicio de sesión desde el principio.

## Conecta un enlace con una fuente reproducible {#connect-one-link-to-one-playable-source}

Toma un enlace real para compartir. Supongamos que es `https://example.org/watch/42`. Las dos partes del servicio que importan para la reproducción son `getStreamLHFactory()` y `getStreamExtractor()`.

| Parte | Qué dar para esta grabación |
| --- | --- |
| Reconocimiento del enlace | Aceptar los enlaces de grabaciones del sitio, extraer `42` y volver a convertirlo en una URL de página estable. Rechazar las URL ajenas. |
| Detalles | Un título, el tipo de flujo correcto y el límite de edad si lo hay. Por defecto no hay restricción. En una grabación, da su duración en segundos para que funcione la [reanudación](./playback#resume). |
| Medio | Una fuente reproducible: un MP4 con imagen y sonido, una pista de audio para un pódcast, o un manifiesto HLS o DASH [en el lugar correcto](./playback#manifests). Una pista de solo vídeo no basta. |

Usa los valores vacíos documentados cuando no haya imagen ni datos del autor, y listas vacías para los tipos de flujo que no ofreces. Por ejemplo, un MP4 completo puede ir en `getVideoStreams()` sin ninguna entrada de solo audio o solo vídeo. La app puede reproducirlo sin página de canal, comentarios, subtítulos ni listas.

## Haz que se puedan buscar las grabaciones {#make-recordings-searchable}

Empieza con un campo de búsqueda y una lista de grabaciones. Por ejemplo, al buscar **Alice** podrían salir *Alice at the Hall* y *Alice Live in Berlin*. Así se descubren los dos conciertos sin saber su título ni su URL.

La plantilla tiene dos huecos de búsqueda que hay que rellenar:

- `getSearchQHFactory()` describe la consulta. Ofrece un filtro por defecto **Todo** con el id `0`, que es el que pide la app al abrir la búsqueda. La consulta puede usar el orden por defecto del sitio.
- `getSearchExtractor()` usa las palabras escritas para obtener las grabaciones que coinciden. Da a cada resultado un título, un tipo de flujo y la URL canónica de su página. Para *Alice at the Hall*, devuelve `https://example.org/watch/42`, y al tocarlo se abrirá la grabación que ya manejas. Una miniatura, el artista y la duración ayudan a distinguir actuaciones parecidas.

Obtén la fuente reproducible cuando se abra un resultado. Así, buscar veinte conciertos no provoca veinte peticiones más. Si el sitio divide los resultados en páginas, pasa la consulta y el cursor a la página siguiente.

Las sugerencias, los filtros avanzados, los resultados de canales y las listas pueden esperar. Deja la `KioskList` vacía de la plantilla hasta que quieras una lista para explorar.

### ¿Y si el sitio no tiene búsqueda? {#what-if-the-site-has-no-search-endpoint}

En un catálogo pequeño, compara la consulta con los títulos y los artistas en local. Si el sitio solo ofrece una lista que se va renovando, ponla en un kiosco **Lo último** para que se puedan descubrir grabaciones. Explica el alcance de una búsqueda local, por ejemplo «Buscar en conciertos recientes».

Si no es posible ninguna búsqueda, la app sigue mostrando el buscador. Conserva el filtro por defecto y haz que el extractor de búsqueda devuelva `InfoItemsPage.emptyPage()` sin hacer ninguna petición. Eso evita una excepción, pero no deja forma de buscar por palabra clave: indica dónde se puede explorar el contenido.

## Úsalo {#use-it}

[Compila e instala el plugin](./testing#build-the-first-package), reinicia PipePipe y selecciona el servicio. Busca a un artista y abre una grabación desde los resultados. Si se reproduce, ya tienes lo básico que necesita la mayoría.

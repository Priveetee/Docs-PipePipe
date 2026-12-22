# Enlaces, reproducción y reanudación

Imagina que alguien abre una grabación desde la búsqueda, la guarda en una lista local y la vuelve a abrir la semana siguiente. Para entonces, el sitio puede haber dado tres URL distintas del medio. PipePipe necesita un solo enlace estable para esa grabación.

## ¿Qué URL debo devolver? {#which-url-should-i-return}

La **URL recibida** es el enlace que le llega a PipePipe, por ejemplo al elegir PipePipe en el menú Compartir del navegador. Puede ser un enlace móvil, un enlace corto o un enlace a un momento concreto. El plugin decide a qué apunta.

Toma `https://m.example.org/v/42?share=xyz&t=90`. Aquí, `42` identifica el concierto, `share=xyz` le dice al sitio de dónde viene la visita y `t=90` pide empezar en la segunda canción. Cada valor tiene su función:

- **Conserva el enlace original para esta visita.** Lee en él el momento de inicio y devuelve `90` segundos con `getTimeStamp()` si admites enlaces con marca de tiempo.
- **Devuelve una sola URL de página canónica**, como `https://example.org/watch/42`, para la grabación. Úsala en las listas y en los detalles. Un enlace a la segunda canción y otro a la primera deben referirse al mismo concierto en el historial.
- **Resuelve la dirección del medio al abrir la grabación.** Una URL como `https://cdn.example.org/file.mp4?expires=…` pertenece a la fuente reproducible. Puede haber caducado en la próxima visita.

En otro sitio, el id de la grabación puede ser un parámetro de la consulta, como en `/watch?v=42`. Conserva las partes que identifican la grabación antes de descartar los parámetros de seguimiento.

La [tabla de flujos](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamEntity.kt) usa **el id del servicio y la URL** como clave única. Dos URL pueden crear dos registros aunque el extractor devuelva el mismo id. Sigue reconociendo los enlaces que guardaron las versiones anteriores. En un servicio con instancias independientes, conserva la instancia en la identidad cuando dos servidores puedan tener cada uno una grabación número `42`.

PipePipe comprueba los enlaces de flujos antes que los de canales y listas. En un sitio de directos donde `/alice` es a la vez la página del emisor y su sala en directo, decide adónde lleva un enlace compartido. Da al otro destino un enlace distinto y reconocible. Una repetición necesita su propio enlace permanente: abrir el concierto de la semana pasada nunca debería iniciar el de esta noche.

## ¿Por qué la reanudación empieza desde cero? {#resume}

PipePipe guarda el progreso. Antes de reanudar, comprueba si la grabación ya se terminó. El [reproductor](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/player/PlayerHistoryController.kt) usa la duración del elemento que va a reproducir. La [comprobación de final](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamStateEntity.java) exige **las dos cosas**: al menos tres cuartas partes reproducidas y un minuto restante como mucho.

| Posición guardada | Duración indicada | Decisión |
| --- | --- | --- |
| 30 minutos | 2 horas | Reanudar en el minuto 30. |
| 119 minutos y 30 segundos | 2 horas | Se considera terminada. |
| 30 minutos | 0 | Se cumplen las dos condiciones. Empieza de nuevo. |

`StreamInfoItemExtractor.getDuration()` da la duración del elemento de la lista. Que sea correcta en la búsqueda no dice nada de `StreamExtractor.getLength()` en la página de detalle: ese método devuelve `0` por defecto. Da la duración de la grabación en **segundos** en los dos sitios, también en repeticiones y clips. Un directo sin final previsto puede tener duración cero sin problema.

## ¿Qué calidades debo ofrecer? {#which-qualities-should-i-expose}

Un directo y una grabación pueden usar HLS. Elige el tipo de contenido según lo que se está reproduciendo, y el método de entrega según cómo lo sirve el sitio.

| Lo que ofrece el sitio | Lo que necesita PipePipe |
| --- | --- |
| Un archivo con imagen y sonido | Un flujo de vídeo completo, con su formato y su resolución reales. |
| Imagen y sonido por separado | Flujos de solo vídeo y flujos de audio compatibles. Marcar la imagen como completa puede dejar el vídeo sin sonido. |
| Audio en varios idiomas | Pistas distintas, con su idioma y su identidad cuando se conozcan. Dos pistas pueden tener la misma tasa de bits. |
| HLS o DASH | Para una grabación, un flujo cuyo contenido es el manifiesto. Para un directo, la URL del manifiesto. Consulta [Archivos y manifiestos](#manifests). Comprueba el desplazamiento en las grabaciones y el borde del directo en las emisiones. |

Ofrece las opciones disponibles antes de añadir un ajuste de resolución al plugin. El [selector de calidad de la app](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/util/VideoStreamSelector.java) solo puede elegir entre lo que recibe. Si tu plugin escoge de antemano un único archivo 720p, cambiar la preferencia de la app no hará volver el 1080p. Un manifiesto adaptativo también puede contener variantes sin que cada una tenga su entrada en el menú.

### Archivos y manifiestos {#manifests}

Con un archivo progresivo, el reproductor lee el medio directamente de una URL. Un archivo por calidad puede dar una opción por calidad. Con HLS o DASH, el reproductor lee primero un manifiesto que describe pistas o segmentos. Devolver el primer segmento como si fuera el archivo solo reproduciría unos segundos.

Dónde va el manifiesto depende de lo que se reproduce:

| Qué se reproduce | Dónde poner el manifiesto |
| --- | --- |
| Un directo | `getHlsUrl()` para una lista HLS principal, `getDashMpdUrl()` para un manifiesto DASH. |
| Una grabación, una repetición o un clip | Un flujo en `getVideoStreams()`, o en `getAudioStreams()` si es solo audio. |

Para una grabación, da al flujo la URL del manifiesto y su método de entrega:

```java
new VideoStream.Builder()
        .setId("hls")
        .setContent(manifestUrl, true)
        .setDeliveryMethod(DeliveryMethod.HLS)   // o DeliveryMethod.DASH
        .setIsVideoOnly(false)
        .setResolution("")                       // vacío si el manifiesto contiene varias
        .build();
```

El [reproductor](https://github.com/InfinityLoop1308/PipePipeClient/blob/994c63ddd3596e713557ba0db6caec796c705f24/app/src/main/java/org/schabi/newpipe/player/resolver/MediaSourceBuilder.kt#L121-L133) solo lee `getHlsUrl()` y `getDashMpdUrl()` cuando el tipo de flujo es un directo. Una grabación que no da nada más abre su página con normalidad y se detiene enseguida en una pantalla negra.

### Subtítulos {#subtitles}

PipePipe lee en `getSubtitlesDefault()` las pistas de subtítulos disponibles. Da el idioma, el formato real (por ejemplo, WebVTT) y la fuente de cada una. Marca como tales los subtítulos generados automáticamente. Si el sitio ofrece subtítulos en inglés y subtítulos automáticos en inglés, mantenerlos separados permite elegir. El texto ya incrustado en la imagen no se puede desactivar como una pista de subtítulos.

### Capítulos {#chapters}

En una grabación larga, `getStreamSegments()` da el título y el inicio de cada capítulo en **segundos desde el principio**. Un repertorio con *Opening* en `00:00`, *Overture* en `01:30` y *Encore* en `1:02:00` se convierte en `0`, `90` y `3720`. Al elegir un capítulo se salta dentro de la misma grabación. Usa una lista de reproducción cuando las canciones sean elementos separados.

## ¿Por qué solo funciona la primera vez? {#why-does-it-only-work-the-first-time}

La app puede reutilizar la información extraída. El valor por defecto de `getInfoCacheExpirationMillis()` es una hora. Si los enlaces del medio duran diez minutos, elige un plazo más corto, con margen para empezar a reproducir. Esto controla cuándo pide PipePipe los detalles de nuevo. `Stream.setCacheable()` controla si el reproductor puede guardar en caché los datos del medio.

Las imágenes, los manifiestos y el medio son peticiones distintas. Un sitio puede exigir un `Referer` para sus imágenes y ninguno para la reproducción. Usa `getImageRequestHeaders(url)` para las imágenes, `getManifestRequestHeaders()` para los manifiestos y las cabeceras del flujo para el medio.

## Descargas {#downloads}

El [diálogo de descarga](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/download/DownloadDialog.java) construye sus opciones con los flujos y los subtítulos que puede usar. Que un manifiesto se reproduzca no demuestra que haya un archivo o una pista de audio descargable.

Por ejemplo, la lista de descarga de audio excluye el audio HLS entregado como texto de la lista. Un flujo de audio HLS con una URL sí puede aparecer. Por eso, que funcione la reproducción en segundo plano no garantiza una descarga de audio.

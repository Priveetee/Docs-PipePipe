# Desarrollar un plugin de PipePipe

Un plugin añade un servicio a PipePipe. Para la mayoría de los sitios, empieza por **la búsqueda y la reproducción**. Alguien que nunca ha visitado el sitio debería poder encontrar una grabación en PipePipe y reproducirla sin salir de la app.

Las herramientas de IA para programar ya son habituales, así que esta guía se centra en lo que PipePipe puede hacer, qué funciones necesita tu sitio y cómo usa la app los datos que das. Para los detalles de implementación, parte de la [plantilla de plugin](https://github.com/InfinityLoop1308/PipePipePluginTemplate) y de la [referencia del extractor](/es/extractor/adding-a-service). Esta guía cubre la API de plugins 1.3.

## ¿Hasta dónde quieres llegar? {#how-much-do-you-want-to-support}

Imagina que alguien busca a un artista, ve un concierto que no conoce y lo toca para escucharlo. [Un plugin mínimo](./minimum) ya permite eso, con una sola categoría de búsqueda y una fuente reproducible por grabación.

¿Y si no tiene ningún artista en mente? Un kiosco **Últimos conciertos** puede mostrar grabaciones recientes con [la misma API de búsqueda](./discovery#kiosks). Si quiere seguir a un artista y ver su próximo concierto en su feed, añade canales.

| ¿Qué quieres hacer? | Por dónde empezar |
| --- | --- |
| Encontrar una grabación y reproducirla | [Un plugin mínimo](./minimum) |
| Reanudar una grabación, elegir la calidad o saltar a una canción | [Enlaces y reproducción](./playback) |
| Explorar novedades, filtrar resultados o escuchar un álbum en orden | [Búsqueda, listas y listas de reproducción](./discovery) |
| Seguir a un creador y ver lo nuevo | [Canales y suscripciones](./subscriptions) |
| Usar un sitio que exige iniciar sesión o deja elegir servidor | [Ajustes y cuentas](./settings) |
| Instalar tu versión o compartirla | [Compilar, instalar y publicar](./testing) |

## Relaciona el sitio con PipePipe {#map-the-site-to-pipepipe}

Empieza por lo que la gente **reproduce**, **sigue** y **reproduce en orden**. Son un *flujo*, un *canal* y una *lista de reproducción*. Un *kiosco* es una lista que se puede explorar sin buscar, como una lista de éxitos. Una pestaña de canal agrupa el contenido de un creador.

| Sitio | Flujo | Canal | Lista | Kiosco |
| --- | --- | --- | --- | --- |
| Archivo de conciertos | Grabación | Artista | Gira | Nuevas grabaciones |
| Directorio de pódcast | Episodio | Programa | Temporada | Últimos episodios |
| Plataforma de directos | Directo, repetición o clip | Emisor | Mejores momentos | En directo |
| Catálogo musical | Pista | Artista | Álbum | Listas de éxitos |

Un pódcast puede tener un canal para el programa y una lista para cada temporada. El canal puede mostrar primero el episodio más nuevo, mientras que cada lista empieza por el primero. Si un concierto es una sola grabación continua, usa capítulos para el repertorio: cada canción se convierte en un punto al que saltar y el historial conserva una sola entrada.

## ¿De qué se ocupa PipePipe? {#what-does-pipepipe-handle}

PipePipe pone el reproductor, la interfaz de descargas, el historial, las listas locales y las suscripciones. El plugin reconoce los enlaces y aporta los datos del sitio. Un *extractor* lee una página de detalle o una lista. Un *elemento* es la descripción más corta que aparece en una lista. PipePipe puede mostrar un elemento sin abrir nunca su página de detalle, y esa diferencia importa para la [duración](./playback#resume), las fechas y los enlaces al autor.

Seguir a un artista en PipePipe guarda una suscripción local y no cambia a quién sigues en el sitio. Del mismo modo, mostrar los comentarios permite leerlos; publicar necesitaría otra interfaz en la app.

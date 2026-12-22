# Canales y suscripciones

Añade un canal cuando la gente quiera seguir a un creador o explorar su trabajo. PipePipe guarda la suscripción en local. El plugin aporta un enlace de canal estable y los elementos recientes del creador.

## ¿Qué lee una actualización? {#what-does-a-refresh-read}

Cuando PipePipe actualiza las suscripciones a través de un canal, abre la URL guardada del canal y lee la **lista principal**. Si la primera lista está vacía y tiene continuación, pide la página siguiente. El [cargador del feed](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/local/feed/service/FeedLoadManager.kt) no recorre todas las pestañas del canal en busca de novedades.

Supón que la página principal de un artista contiene una biografía, con los conciertos recientes en **Grabaciones** y las giras en **Listas**. Explorar el canal funciona, pero quienes están suscritos pueden no ver ninguna grabación nueva. Pon también los conciertos recientes en la lista principal. La pestaña puede seguir ofreciendo el archivo completo.

## ¿Cómo aparecen los directos? {#how-do-live-broadcasts-appear}

Cuando la comprobación de directos está activada, PipePipe busca además una pestaña cuyo primer filtro de contenido sea `ChannelTabs.LIVESTREAMS`. Llamar «Live» a una pestaña solo cambia lo que se ve: es el filtro el que la identifica para la app. PipePipe une sus flujos con la lista principal y quita los duplicados por URL.

Si un emisor no está en directo, mantén su canal disponible. Puede que alguien quiera suscribirse o ver emisiones anteriores. Una repetición debe llevar a esa grabación concreta, aunque el emisor empiece otro directo.

## ¿Qué enlaces y fechas importan? {#which-links-and-dates-matter}

- **URL del canal:** usa el mismo enlace en los resultados de búsqueda y en los detalles de una grabación. Un cambio de nombre visible no debe romper las suscripciones existentes.
- **URL de la grabación:** usa el mismo enlace canónico en todos los sitios donde aparece el concierto. Un parámetro para compartir distinto en cada actualización puede hacer que una grabación parezca varias.
- **Fecha de publicación:** pon primero lo más reciente e incluye la zona horaria correcta. Si no conoces una fecha, déjala como desconocida: usar la hora de la actualización hace que conciertos antiguos parezcan nuevos. Los eventos programados se pueden ocultar con el filtro de elementos próximos.

# Referencia de ajustes

Esta referencia visual complementa las páginas de [Reproductor](./settings-player),
[Comportamiento](./settings-behavior) y [Gestos de reproducción](./playback-gestures).
Son ejemplos, no una promesa de que tus pantallas sean idénticas. Las etiquetas
pueden cambiar; usa la búsqueda de ajustes si hace falta.

## Reproductor y gestos

La pantalla Reproductor reúne calidad, formatos, acción de abrir, cambio de app,
autoplay y cola. La pantalla Gestos configura por separado las interacciones del
reproductor.

<div class="screenshot-callout" role="img" aria-label="Ajustes de reproductor con acción abrir preferida y minimizar resaltados">
  <img src="/screenshots/pipepipe-player-5.5.0-api36.png" alt="Ajustes de reproductor en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="1615" width="1056" height="195" rx="28" />
    <circle class="callout-number" cx="760" cy="1615" r="42" /><text x="760" y="1615">1</text>
    <rect class="callout-box" x="12" y="1820" width="1056" height="240" rx="28" />
    <circle class="callout-number" cx="760" cy="1820" r="42" /><text x="760" y="1820">2</text>
  </svg>
</div>

*Captura de referencia: Android 16/API 36. **1** se usa para los enlaces externos que recibe PipePipe; **2** decide qué pasa al salir del reproductor principal hacia otra aplicación.*

![Ajustes de gestos](/screenshots/pipepipe-gestures-5.5.0-api36.png)

## Apariencia, contenido y feed

**Apariencia** cambia el tema, la cuadrícula y las pestañas. Estos ajustes cambian lo
que ves; no reparan un vídeo que falla.

![Ajustes de apariencia](/screenshots/pipepipe-appearance-5.5.0-api36.png)

Más abajo en la pantalla:

- **Pestañas del canal** elige las pestañas que se muestran en la página de un canal:
  Shorts, directos, listas, álbumes, podcasts, cursos y otras. Una pestaña solo aparece
  si el canal tiene algo en ella.
- **Botones de reproducción en páginas de listas** elige las páginas que muestran los
  botones Segundo plano, Reproducir todo y Popup encima de una lista. Todas están
  activadas por defecto; reinicia la aplicación después de un cambio.
- **Mostrar chat en vivo y danmaku como chat** y **Configuración de danmaku** se
  explican en [Chat en vivo y danmaku](./core-features#chat-en-vivo-y-danmaku).

![Parte inferior de los ajustes de apariencia con botones de reproducción en páginas de listas, chat en vivo y danmaku](/screenshots/pipepipe-appearance-end-5.5.0-api36.png)

**Contenido** cambia el idioma de la aplicación, el país del contenido y el idioma de
audio preferido. La lista de instancias de PeerTube también está ahí, una vez instalado
el [plugin de PeerTube](./plugins#usar-otro-sitio-peertube).

![Ajustes de contenido](/screenshots/pipepipe-content-5.6.2-api36.png)

**Feed** controla cómo se actualiza "Novedades"; consulta
[Listas, historial y suscripciones](/es/issues/library-and-feeds#novedades-no-se-actualiza).

![Ajustes del feed](/screenshots/pipepipe-feed-5.7.1-api36.png)

## Datos locales y filtrado

Historial y caché, filtros y SponsorBlock afectan a datos o pantallas distintos.
Cambia una categoría cada vez cuando busques la causa de un resultado inesperado.

![Ajustes de historial y caché](/screenshots/pipepipe-history-cache-5.5.0-api36.png)

### Filtro de Contenido

**Configuraciones > Filtro de Contenido** tiene dos partes. **Filtrado de vídeos** oculta
vídeos, listas y canales; **Filtrado de comentarios** oculta comentarios.

![Ajustes del Filtro de Contenido, filtrado de vídeos](/screenshots/pipepipe-content-filter-5.5.0-api36.png)

- **Palabras clave bloqueadas** oculta los elementos cuyo título contiene una de
  tus palabras clave, sin distinguir mayúsculas. Rodea una entrada con barras
  para usar una expresión regular: `/trailer|teaser/` oculta todos los títulos
  que contienen «trailer» o «teaser».
- **Canales bloqueados** oculta los elementos de canales elegidos por nombre;
  **ID de canales bloqueados** hace lo mismo por identificador, escrito
  `Servicio:ID`, por ejemplo `YouTube:UCxxxxxxxxxxxxxxxxxxxxxx`,
  `BiliBili:12345` o `NicoNico:12345`. Cuando eliges **Añadir canal a la lista
  de bloqueos** en el menú de pulsación larga de un vídeo, PipePipe guarda el
  identificador del canal si el servicio lo proporciona, y si no, su nombre.
- **Filtrar vídeos cortos** (solo YouTube) y **Filtrar contenido de pago**
  están desactivados por defecto; **Filtrar próximos elementos** (estrenos y
  otros elementos programados) está activado.
- **Aplicar filtros a** elige dónde se aplica el filtrado de vídeos: resultados
  de búsqueda, vídeos recomendados, elementos relacionados, vídeos de canales y
  listas. Todo está seleccionado por defecto.

![Añadir la expresión regular /trailer|teaser/ como palabra clave bloqueada](/screenshots/pipepipe-filter-add-regex-5.5.0-api36.png)

En **Filtrado de comentarios**, **Palabras clave bloqueadas** (con la misma
sintaxis `/…/`), **Nombres de usuario bloqueados** e **ID de canales
bloqueados** ocultan los comentarios que coinciden. **Me gusta mínimos** solo
muestra los comentarios con al menos esa cantidad de me gusta; `0` lo desactiva,
y los comentarios fijados siempre se muestran.

![Ajustes del Filtro de Contenido, filtrado de comentarios](/screenshots/pipepipe-content-filter-end-5.5.0-api36.png)

![Ajustes de SponsorBlock](/screenshots/pipepipe-sponsorblock-5.5.0-api36.png)

## Avanzado

Avanzado contiene controles de compatibilidad cercanos al reproductor. No cambies
varias opciones a la vez: anota valor inicial, cambia una y vuelve a probar el
mismo vídeo. Para workarounds de decodificador/superficie, consulta
[Reproducción e integración Android](/es/issues/android).

![Ajustes avanzados en Android 16](/screenshots/pipepipe-advanced-5.5.0-api36.png)

### DeArrow

**Configuraciones > Avanzado > DeArrow** sustituye los títulos y miniaturas de YouTube
pensados para el clic por los que propone la comunidad de DeArrow. Está
desactivado por defecto; una vez activado **Habilitar DeArrow**, puedes elegir
reemplazar títulos, reemplazar miniaturas, usar un fotograma del vídeo cuando
nadie ha propuesto miniatura, mantener la miniatura original cuando no hay
fotograma, y pasar a formato normal los títulos escritos en mayúsculas. **Borrar
caché de DeArrow** vuelve a descargar todos los títulos y miniaturas.

<div class="screenshot-callout" role="img" aria-label="Ajustes de DeArrow con Enable DeArrow resaltado">
  <img src="/screenshots/pipepipe-dearrow-5.5.0-api36.png" alt="Ajustes de DeArrow en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="630" width="1056" height="215" rx="28" />
    <circle class="callout-number" cx="760" cy="630" r="42" /><text x="760" y="630">1</text>
  </svg>
</div>

*Captura de referencia: Android 16/API 36. **1** activa DeArrow; las opciones de
debajo siguen en gris hasta que lo hagas.*

### Otras opciones útiles

| Ajuste en **Configuraciones > Avanzado** | Para qué sirve |
| --- | --- |
| **Endpoint de extracción de YouTube** | La forma en que PipePipe pide un vídeo a YouTube: [cuál elegir](/es/issues/youtube-playback#elegir-el-endpoint-de-extraccion) |
| **Configuraciones de ExoPlayer** | Saltos, imagen negra, tiempo guardado en memoria: [Imagen y sonido](/es/issues/android), [Búfer](./settings-player#bufer-tras-iniciar-o-buscar) |
| **Habilitar feed RSS para YouTube** | Unas "Novedades" más rápidas: [Modo rápido](/es/issues/library-and-feeds#modo-rapido-o-modo-normal) |
| **Recibir transmisiones de otros dispositivos PipePipe** | Permite que otro PipePipe envíe un vídeo aquí: [Enviar a otro dispositivo](./casting) |
| **Mantener sesión web al cerrar sesión** | Conserva la sesión de la página web cuando cierras sesión: [Cuentas](/es/issues/accounts-and-services) |
| **Permitir informar de todos los errores desde el panel de errores** | Muestra el botón **Reportar** en cada error: [Informar un problema](/es/issues/reporting#no-aparece-el-boton-reportar) |

## Otras pantallas

- **Plugins**: [añadir SoundCloud, Bandcamp, PeerTube o media.ccc.de](./plugins).
- **Descargar**: [carpetas y reintentos](/es/issues/downloads).
- **Cuenta**: [iniciar y cerrar sesión](/es/issues/accounts-and-services).
- **Actualizaciones**: [mantener PipePipe al día](./installation).
- **Respaldar**: [guardar y restaurar tus datos](./backup-and-restore).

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

Apariencia cambia el tema, la cuadrícula y la disposición de las pestañas.
Contenido cambia el idioma de la aplicación, el país del contenido, el idioma de
audio preferido y las instancias de PeerTube. Feed controla la experiencia de las
suscripciones. Son ajustes de presentación; no reparan un fallo de extracción ni
de reproducción.

![Ajustes de apariencia](/screenshots/pipepipe-appearance-5.5.0-api36.png)

Más abajo en la pantalla Apariencia:

- **Botones de reproducción en páginas de listas** elige las páginas que
  muestran los botones Segundo plano, Reproducir todo y Popup encima de una
  lista: What's New, los vídeos de un canal, las listas remotas, las listas
  locales y el historial. Todas están activadas por defecto; reinicia la
  aplicación después de un cambio.
- **Mostrar chat en vivo y danmaku como chat** y **Configuración de danmaku**
  se explican en [Chat en vivo y danmaku](./core-features#chat-en-vivo-y-danmaku).

![Parte inferior de los ajustes de apariencia con botones de reproducción en páginas de listas, chat en vivo y danmaku](/screenshots/pipepipe-appearance-end-5.5.0-api36.png)

![Ajustes de contenido](/screenshots/pipepipe-content-5.5.0-api36.png)

![Ajustes del feed](/screenshots/pipepipe-feed-5.5.0-api36.png)

## Datos locales y filtrado

Historial y caché, filtros y SponsorBlock afectan a datos o pantallas distintos.
Cambia una categoría cada vez cuando busques la causa de un resultado inesperado.

![Ajustes de historial y caché](/screenshots/pipepipe-history-cache-5.5.0-api36.png)

### Filtro de Contenido

**Ajustes > Filtro de Contenido** tiene dos partes. **Filtrado de vídeos** oculta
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

**Ajustes > Avanzado > DeArrow** sustituye los títulos y miniaturas de YouTube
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

### Endpoint de extracción de YouTube

Es el ajuste de Avanzado que decide qué cliente de YouTube consulta PipePipe para
un vídeo. Abre **Ajustes → Avanzado → Endpoint de extracción de YouTube**:

<div class="screenshot-callout" role="img" aria-label="Selector del endpoint de extracción de YouTube con las opciones VisionOS, TV (Samsung) y MWEB (SABR) resaltadas">
  <img src="/screenshots/pipepipe-endpoint-picker-5.5.0-api36.png" alt="Selector del endpoint de extracción de YouTube en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="55" y="1005" width="970" height="428" rx="24" />
    <circle class="callout-number" cx="1025" cy="1005" r="42" /><text x="1025" y="1005">1</text>
  </svg>
</div>

*Captura de referencia: Android 16/API 36 en una instalación anónima. **1** es
el selector con sus tres opciones. Una instalación con sesión iniciada solo
muestra MWEB.*

| Valor | Qué es | Cuándo falla |
| --- | --- | --- |
| **MWEB (SABR)** | La ruta actual basada en sesiones, y la única que reproduce formatos SABR. Una sesión iniciada está limitada a ella. | Necesita `googleapis.com` y `google.com` accesibles para el token proof-of-origin, así que un filtrado DNS la rompe. YouTube puede hacerte esperar antes de que empiece la reproducción. |
| **VisionOS** | El endpoint por defecto en modo anónimo, mantenido para instalaciones sin sesión. | YouTube está retirando ese cliente: la reproducción puede pararse hacia 0:59 con `Response code: 403`. |
| **TV (Samsung)** | Una alternativa anónima basada en un cliente de YouTube para televisores. Los directos siguen usando MWEB. | Llegó el mismo día en que el mantenedor escribió que un nuevo apaño sin espera «solo durará un tiempo» y que SABR es el camino a largo plazo ([#3007](https://github.com/InfinityLoop1308/PipePipe/issues/3007)); tómalo como algo temporal. |

Si un informe muestra `Endpoint: visionos` y la reproducción se detiene hacia
0:59, cambia a **MWEB (SABR)**. El síntoma y las comprobaciones asociadas están
en [Reproducción, red e inicio de sesión](/es/issues/youtube-playback#la-reproduccion-se-detiene-hacia-el-minuto-1-con-un-403).

![Fila Endpoint de extracción de YouTube ajustada a MWEB (SABR) en los ajustes Avanzado en Android 16](/screenshots/pipepipe-advanced-endpoint-5.5.0-api36.png)

*Captura de referencia: la misma fila en la lista Avanzado, aquí ajustada a
MWEB (SABR). Tu valor puede ser distinto; ese es el que hay que anotar en un
informe.*

## Pantallas relacionadas con tareas

- [Descargas](/es/issues/downloads): destino y reintentos.
- [Cuentas y servicios](/es/issues/accounts-and-services): servicios y cookies WebView.
- [Configuración, actualizaciones y copias](/es/issues/setup): preliminares y comprobación manual.
- [Copia de seguridad y restauración](./backup-and-restore): exportar antes de importar.
- [Reproducción, red e inicio de sesión](/es/issues/youtube-playback#el-endpoint-es-evidencia-no-un-boton-magico):
  la elección de endpoint y el caso del 403 a 0:59.

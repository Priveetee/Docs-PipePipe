# Qué puedes hacer con PipePipe

PipePipe reúne varios servicios de vídeo y audio en una sola app Android. Lo
que puedes ver o descargar depende del servicio y de lo que ofrezca en ese
momento.

## Privacidad, explicado sin rodeos

No necesitas una cuenta de PipePipe y PipePipe no sincroniza tu biblioteca con
una nube propia. Las suscripciones, el historial, las listas locales y los
ajustes se guardan en tu dispositivo.

Eso no hace anónima la conexión: al buscar, abrir o reproducir algo, PipePipe
tiene que contactar con el servicio que elegiste. Ese servicio puede ver las
peticiones que llegan desde tu conexión. El inicio de sesión opcional y las
funciones que usan WebView también generan sus propias peticiones. Consulta
[WebView y la reproducción protegida](/es/issues/webview) para el caso de
YouTube.

## Servicios

YouTube, BiliBili y NicoNico están incluidos. SoundCloud, Bandcamp, PeerTube y
media.ccc.de son [plugins](./plugins) que añades desde los ajustes. Cada servicio tiene
sus propios menús, y un cambio en una web no rompe los demás.

En la página de un canal de YouTube, las pestañas muestran los vídeos, los Shorts, los
directos, las listas y los **Cursos** cuando el canal los publica. La pestaña
**Releases** de YouTube se llama **Álbumes**. Elige las pestañas en **Configuraciones >
Apariencia > Pestañas del canal**.

## Ver y escuchar

- Sigue escuchando en segundo plano o mira el vídeo en una ventana flotante.
- Cambia la calidad [durante la reproducción](./settings-player#cambiar-la-calidad-durante-la-reproduccion),
  y consulta [qué resolución obtienes](./settings-player#que-resolucion-obtienes).
- Envía un vídeo del teléfono a tu TV: consulta [Reproducir en tu TV](./casting).
- Elige la calidad de audio que prefiere PipePipe, de la tasa de bits más alta
  a la más ligera; consulta [Calidad de audio preferida](./settings-player#calidad-de-audio-preferida).
- Los formatos de vídeo disponibles dependen del servicio y de tu dispositivo.
  Activar AV1, VP9 u otro formato avanzado no garantiza que Android pueda
  decodificarlo; la [guía de ajustes del reproductor](./settings-player) explica
  qué probar si la imagen va a tirones o no arranca.
- En pantalla completa, pellizca para hacer zoom y bloquea los controles
  táctiles; consulta [Gestos de reproducción](./playback-gestures).
- Haz que los botones de la notificación y de los auriculares Bluetooth
  retrocedan o avancen en lugar de cambiar de vídeo; consulta
  [Rebobinar/avanzar rápido en lugar de anterior/siguiente](./settings-player#rebobinar-avanzar-rapido-en-lugar-de-anterior-siguiente).

### Chat en vivo y danmaku

En un directo de YouTube con chat, la pestaña **Chat** bajo el vídeo muestra los
mensajes a medida que llegan.

![La pestaña Chat de un directo, con los mensajes difuminados](/screenshots/pipepipe-chat-tab-5.5.0-api36.png)

*Captura de referencia: Android 16/API 36. Los mensajes están difuminados porque
pertenecen a otros espectadores.*

**Configuraciones > Apariencia > Mostrar chat en vivo y danmaku como chat** decide cómo
se muestran los comentarios. Activado (por defecto), el chat de YouTube y los
danmaku aparecen en ese panel de chat. Desactivado, todo se desplaza sobre el
vídeo como danmaku, al estilo de BiliBili y NicoNico. **Configuración de
danmaku**, justo debajo, cambia el aspecto de los comentarios en movimiento, sea
cual sea el modo. También puedes ocultar la pestaña Chat en **Configuraciones >
Apariencia > Pestañas de video**.

## Personaliza la app

- Usa SponsorBlock para saltar segmentos enviados por la comunidad, como los
  mensajes patrocinados. Cuando marcas tú un segmento, puedes escribir sus
  tiempos de inicio y fin en lugar de pausar justo en el fotograma correcto;
  consulta [SponsorBlock: escribir un tiempo](#sponsorblock-escribir-un-tiempo).
- Usa DeArrow para sustituir los títulos y miniaturas de YouTube pensados para
  el clic; consulta [DeArrow](./settings-reference#dearrow).
- Elige el idioma de audio preferido en **Configuraciones > Contenido**; **Original**
  conserva la pista original cuando un vídeo ofrece varias.
- Oculta Shorts, contenido de pago, próximos estrenos o vídeos que coincidan con
  tus filtros. Los filtros por palabras clave aceptan expresiones regulares, los
  canales se pueden bloquear por identificador y los comentarios también se
  pueden filtrar; consulta [Filtro de Contenido](./settings-reference#filtro-de-contenido).
- Organiza tus suscripciones en grupos locales y crea listas locales.

### Seleccionar varios elementos a la vez

Listas como los vídeos de un canal, las listas de reproducción, tus listas
locales, el historial y los resultados de búsqueda tienen una entrada
**Selección múltiple** en su menú **⋮**. Toca los elementos que quieras y usa la
barra superior: **Seleccionar todo**, **Agregar a la lista de reproducción**, y
en el menú **⋮** **Descargar**, **Agregar a la cola**, **Comenzar reproducción
en segundo plano** o **Invertir selección**.

![Entrar en selección múltiple en un canal, seleccionar tres vídeos y abrir el menú de acciones](/screenshots/pipepipe-multiselect-5.5.0-api36.gif)

En una de tus listas locales, el menú también ofrece **Eliminar**, **Mover a la
parte superior** y **Mover a la parte inferior**. Mover elementos solo funciona
si la lista está ordenada en su orden **Original**.

![Acciones de selección múltiple en una lista local, con Mover a la parte superior y Mover a la parte inferior](/screenshots/pipepipe-local-playlist-multiselect-5.5.0-api36.png)

### Ordenar una lista

El botón **Ordenar** de una lista local ofrece el orden original (y su inverso),
la duración y el nombre, en orden ascendente o descendente.

![Opciones de orden de una lista local](/screenshots/pipepipe-sort-5.5.0-api36.png)

La comparación de nombres depende de **Configuraciones > Avanzado > Orden de
clasificación por nombre**: inglés (sin distinguir mayúsculas, por defecto),
chino (pinyin), japonés o coreano.

### Pulsación larga sobre un vídeo

Mantén pulsado un vídeo de una lista para abrir su menú. Además de las acciones
de reproducción, descarga y listas, permite **Suscribirse al canal** o **Añadir
canal a la lista de bloqueos** sin abrir el canal.

![Menú de pulsación larga de un vídeo con Suscribirse al canal y Añadir canal a la lista de bloqueos](/screenshots/pipepipe-item-menu-5.5.0-api36.png)

### SponsorBlock: escribir un tiempo

En la pestaña **SponsorBlock** bajo un vídeo, los dos tiempos entre **Iniciar** y
**Finalizar** forman el segmento que estás marcando. Toca un tiempo todavía vacío para
escribirlo; una vez definido, un toque salta a ese punto y una pulsación larga
permite escribirlo de nuevo. Usa el formato `[[h:]m:]s`, por ejemplo
`1:23:45.5`. El campo empieza con la posición actual de reproducción.

![Diálogo Introducir hora de inicio en la pestaña SponsorBlock](/screenshots/pipepipe-sponsorblock-enter-time-5.5.0-api36.png)

## Descargas y biblioteca

Descarga los formatos de audio o vídeo disponibles, elige dónde guardarlos y
descarga listas o contenido de un canal cuando el servicio lo permita. Las
opciones de descarga pueden ser distintas de las de reproducción normal; si
falla una descarga, consulta la [guía de descargas](/es/issues/downloads).

Tus suscripciones, listas e historial se pueden guardar automáticamente, cada día o cada
semana; consulta [Copia de seguridad y restauración](./backup-and-restore#hacer-copias-automaticas).

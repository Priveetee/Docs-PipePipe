# Ajustes del Reproductor

Abre **Ajustes > Reproductor** para elegir la calidad, los formatos y el
comportamiento del reproductor. Algunas opciones de reproducción están en otras
pantallas; aparecen al final de esta página, con su ruta exacta.

![Ajustes de reproductor PipePipe en Android 16](/screenshots/pipepipe-player-5.5.0-api36.png)

*Captura de referencia: Android 16/API 36. El orden y las opciones pueden cambiar; usa la búsqueda de Ajustes si tu pantalla es distinta.*

## Resolución por defecto

Establece la calidad de vídeo preferida para los vídeos reproducidos en el reproductor principal.

- **Opciones:** Mejor resolución, 2160p, 1440p, 1080p, 720p, 480p, 360p, 240p, 144p.
- **Por defecto:** 720p

::: tip
Elegir una resolución más baja como 720p puede ayudar a ahorrar datos móviles y reducir el almacenamiento en búfer en conexiones lentas.
:::

## Resolución por defecto del popup

Establece la calidad de vídeo preferida para los vídeos reproducidos en el reproductor popup.

- **Opciones:** Las mismas que la resolución por defecto.
- **Por defecto:** 480p

::: info
Una resolución más baja suele bastar para la pequeña ventana del popup y consume menos recursos.
:::

## Calidad de audio preferida

Cuando un vídeo ofrece varias pistas de audio de distinta calidad, este ajuste
decide cuál elige PipePipe.

- **Opciones:** Alta (mayor tasa de bits), Media (~128 kbps), Baja (menor tasa de bits, ahorra datos).
- **Por defecto:** Alta (mayor tasa de bits)

Cuando [Limitar resolución al usar datos móviles](#limitar-resolucion-al-usar-datos-moviles)
está activo, PipePipe siempre toma la pista de audio más ligera, elijas lo que
elijas aquí.

## Calidad durante un directo

Algunos directos ofrecen varias calidades de vídeo. Mientras se reproduce uno,
toca el control de calidad para elegir una resolución o **Auto** para que
PipePipe se adapte. El control solo aparece cuando el directo ofrece varias
opciones. Este ajuste no cambia la resolución por defecto de los vídeos
normales.

## Activar formatos avanzados

**Ruta:** menú lateral de PipePipe > Ajustes > Reproductor > Activar formatos avanzados

Controla los formatos modernos de vídeo y audio que PipePipe puede usar.

- **VP9**: un códec de vídeo abierto con amplia compatibilidad en Android.
- **AV1**: un códec de vídeo reciente y eficiente. Puede exigir muchos recursos
  cuando Android debe decodificarlo por software.
- **HEVC**: un códec de vídeo cuya compatibilidad varía según tu dispositivo.
- **EC-3**: audio Dolby Digital Plus, útil solo si tu dispositivo lo admite.

VP9 y HEVC están habilitados por defecto. AV1 y EC-3 están deshabilitados por
defecto. Habilitar un formato permite que sus streams aparezcan en la lista de
calidad, pero no garantiza que el decodificador de tu dispositivo sea estable
durante la reproducción. Para una misma resolución, PipePipe ordena actualmente
los formatos habilitados así: AV1, VP9, HEVC y AVC. Habilitar AV1 puede hacer que
sea la opción automática.

VP9/WebM o AV1 debe estar habilitado para mostrar streams de YouTube en 2K/4K.
AV1 por sí solo no es obligatorio.

::: tip
Si el vídeo se entrecorta pero el audio continúa normalmente, prueba primero
VP9 y baja la resolución. Cada códec usa un decodificador Android diferente, por
lo que un cambio puede ayudar en un dispositivo y empeorar la reproducción en
otro. Consulta [#2085](https://github.com/InfinityLoop1308/PipePipe/issues/2085)
y [#2045](https://github.com/InfinityLoop1308/PipePipe/issues/2045).
:::

::: warning
Si un informe contiene `video/av01` o `c2.android.av1-dav1d.decoder`, desmarca
**AV01**, vuelve a abrir completamente el vídeo y prueba VP9 con la misma
resolución o una inferior. Si VP9 también falla, desmarca VP9 y HEVC para dejar
AVC disponible y prueba 720p. Sigue la [guía completa de MediaCodec](/es/issues/android#el-video-se-detiene-al-cabo-de-un-rato-con-un-error-av1).
:::

## Fijar video en la parte superior

Mantiene el vídeo arriba de la pantalla mientras te desplazas por los
comentarios, la descripción o los elementos relacionados.

- **Por defecto:** Activado

## Temporizador de sueño

Define cuánto dura el temporizador cuando lo inicias desde la página del vídeo o
desde el reproductor. La reproducción se detiene al terminar el tiempo.

- **Opciones:** 5, 10, 15, 20, 30 minutos, 1 hora.
- **Por defecto:** 15 minutos

## Subtítulos

Abre la pantalla de estilo de los subtítulos: tamaño del texto y fondo. El
cambio se aplica al reiniciar la aplicación. Las pistas de subtítulos normales
las proporcionan el servicio y el vídeo; esta pantalla solo cambia su aspecto.

La traducción automática es una función aparte de YouTube y requiere iniciar
sesión en YouTube. Sus dos ajustes están en **Ajustes > Avanzado**: **Mostrar
subtítulos traducidos automáticamente** y **Traducir subtítulos automáticamente
a** (inglés por defecto). Un control de traducción en gris significa que no hay
ninguna sesión de YouTube activa, no que falten subtítulos.

![Ajustes del reproductor con Subtítulos y Rebobinar/avanzar rápido en lugar de anterior/siguiente en Android 16](/screenshots/pipepipe-player-end-5.5.0-api36.png)

Al informar de un problema con los subtítulos, indica qué caso tienes: no se
ofrece ninguna pista normal; una pista normal no se muestra; no se puede elegir
una traducción automática; o la traducción elegida es incorrecta. Incluye la URL
del vídeo, los idiomas de origen y destino, la pista elegida, el estado de la
sesión y la versión de la aplicación. No incluyas nunca cookies ni credenciales.

## Rotación y pantalla completa

- **Rotar pantalla completa a la orientación del video** gira la pantalla a
  vertical u horizontal según el vídeo cuando estás en pantalla completa.
  **Por defecto:** Activado
- **Cambiar automáticamente a pantalla completa al girar** entra en pantalla
  completa al girar el teléfono en horizontal y sale al volver a vertical. Solo
  funciona si el giro automático de Android está activado. **Por defecto:**
  Activado

## Rebobinar/avanzar rápido en lugar de anterior/siguiente

Sustituye los botones anterior y siguiente de la notificación de reproducción
por rebobinar y avanzar rápido (Android 13 y posteriores), y hace que las teclas
anterior y siguiente de los dispositivos Bluetooth y los auriculares retrocedan
o avancen en el vídeo en lugar de pasar a otro.

- **Por defecto:** Desactivado

El tamaño de cada salto es la **Duración de avance/retroceso rápido** de
[Gestos de reproducción](./playback-gestures#duracion-de-avance-retroceso-rapido).

## Opciones de reproducción en otras pantallas

Estas opciones también cambian cómo se comporta la reproducción, pero no están
en la pantalla Reproductor.

### Limitar resolución al usar datos móviles

**Ruta:** Ajustes > Avanzado > Limitar resolución al usar datos móviles

Limita la resolución del vídeo cuando no estás en Wi-Fi.

- **Opciones:** Sin límite, 2160p, 1440p, 1080p, 720p, 480p, 360p, 240p, 144p.
- **Por defecto:** Sin límite

### Requiere enfoque de audio

**Ruta:** Ajustes > Avanzado > Requiere enfoque de audio

Garantiza que PipePipe sea la única aplicación que reproduce sonido: las demás,
como un reproductor de música, se pausan cuando empieza un vídeo de PipePipe.

- **Por defecto:** Activado

### Reanudar la reproducción tras una interrupción

**Ruta:** Ajustes > Avanzado > Reanudar reproducción

Continúa la reproducción después de una interrupción, como una llamada.

- **Por defecto:** Desactivado

::: warning
En algunas versiones, entrar en pantalla completa puede reanudar un vídeo en pausa. Si ocurre, anota el modo de reproducción elegido y la secuencia exacta (pausa, pantalla completa, rotación, volver, etc.) para el informe; no es el mismo ajuste que reanudar tras una interrupción.
:::

### Reanudar en la última posición y Siempre empieza desde el principio

**Reanudar reproducción** en **Ajustes > Historial y caché** (activado por
defecto) vuelve a abrir un vídeo ya empezado donde lo dejaste. **Siempre empieza
a reproducir desde el principio** en **Ajustes > Avanzado** (desactivado por
defecto) ignora esa posición, y cada vídeo empieza en 00:00. Los dos ajustes
«Reanudar reproducción» tienen el mismo nombre en español: el de Historial y
caché trata la posición, el de Avanzado trata las interrupciones.

### Usar búsqueda rápida inexacta

**Ruta:** Ajustes > Avanzado > Usar búsqueda rápida inexacta

Avanza o retrocede más rápido, pero con menos precisión. Con este ajuste, los
saltos de 5, 15 o 25 segundos no caen exactamente.

- **Por defecto:** Desactivado

### Tiempo de espera de carga de video

**Ruta:** Ajustes > Avanzado > Tiempo de espera de carga de video

Cuánto espera PipePipe la información del vídeo. Cuando se agota el tiempo, la
carga se detiene y ves un error claro en lugar de una carga sin fin.

- **Opciones:** 5, 10, 15, 20, 25, 30 segundos.
- **Por defecto:** 10 segundos

### Forzar fin al exceder el tiempo

**Ruta:** Ajustes > Avanzado > Forzar fin al exceder el tiempo

Termina la reproducción cuando la posición supera la duración del vídeo, para
sortear los streams que nunca terminan solos.

- **Por defecto:** Desactivado

### Gestos, chat y danmaku

Los gestos de deslizamiento, pellizcar para hacer zoom, el botón de bloqueo, la
duración de los saltos y la velocidad de la pulsación larga están en **Ajustes >
Configuración de gestos**: consulta [Gestos de reproducción](./playback-gestures).
El chat en vivo y los comentarios en movimiento (danmaku) están en **Ajustes >
Apariencia**: consulta [Chat en vivo y danmaku](./core-features#chat-en-vivo-y-danmaku).

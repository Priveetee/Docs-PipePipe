# Imagen, sonido y Android Auto

## La imagen va a saltos, se congela o se queda negra

El sonido suele continuar con normalidad. A tu dispositivo le cuesta decodificar
este vídeo, o mostrarlo. Prueba estos pasos de uno en uno y abre el vídeo de nuevo
después de cada cambio:

1. Actualiza PipePipe. Una versión anterior mostraba una imagen a saltos y sin
   sonido, y ya está corregido.
2. Baja la
   [calidad durante la reproducción](/es/user-guide/settings-player#cambiar-la-calidad-durante-la-reproduccion),
   por ejemplo a 720p.
3. Abre **Configuraciones > Reproductor > Habilitar formatos avanzados** y desmarca
   **AV01**. Si no basta, desmarca **HEVC** y después **VP9**.
4. Abre **Configuraciones > Avanzado > Configuraciones de ExoPlayer** y activa
   **Deshabilitar túnel de medios**.
5. Reinicia el teléfono. Android puede bloquear su propio decodificador de vídeo
   hasta entonces.

Si uno de ellos no cambia nada, déjalo como estaba antes de probar el siguiente.

### Solo a gran velocidad

Por encima de 2x, con una resolución superior a 720p, algunos dispositivos no dan
abasto. Baja la resolución, o desmarca **AV01** y **VP9** como se explica arriba.

### No hay sonido

Comprueba el volumen multimedia de Android y después el botón de silencio del
reproductor. Si solo un vídeo está mudo, abre el menú del reproductor y mira la
pista de audio: puede que se haya elegido otro idioma.

En BiliBili, desmarca **HEVC** si el vídeo no empieza; consulta [Cuentas y
servicios](./accounts-and-services#bilibili-y-niconico).

En una TV o una caja de TV, consulta [PipePipe en una TV](./tv).

## Tienes un informe de error

Abre el informe y busca `MediaCodec`. Si la palabra está ahí, el problema viene
del decodificador de vídeo de tu dispositivo, no de tu conexión ni de YouTube.
Busca en tu informe uno de los textos siguientes y prueba solo la solución de esa
fila. En un teléfono, desliza la tabla para ver la última columna.

| Evidencia del informe | Qué significa | Primera prueba |
| --- | --- | --- |
| `video/av01` o un códec que empieza por `av01` | El flujo seleccionado usa AV1. | Desactiva **AV01** en **Configuraciones > Reproductor > Habilitar formatos avanzados**, vuelve a abrir el vídeo y prueba VP9 o AVC. |
| `video/x-vnd.on2.vp9` | El flujo seleccionado usa VP9. | Prueba AVC o una resolución inferior. |
| `video/avc` | El flujo seleccionado usa H.264/AVC. | Prueba una resolución inferior y después el ajuste MediaCodec correspondiente si su marcador aparece en la traza. |
| `format_supported=NO_EXCEEDS_CAPABILITIES` | El flujo supera las capacidades que Android declaró para ese decodificador. | Selecciona una resolución inferior u otro códec. |
| `format_supported=YES` seguido de `MediaCodecVideoDecoderException` | Android declaró compatibilidad, pero el decodificador falló durante la ejecución. | Cambia primero de códec; `YES` no garantiza una decodificación estable. |
| `The surface has been released` o `setOutputSurface` | Android perdió o cambió la superficie de vídeo al configurar el decodificador. | Activa el ajuste de superficie indicado abajo. |
| `AsynchronousMediaCodecAdapter` o `AsynchronousMediaCodecBufferEnqueuer` | El fallo pasó por la cola asíncrona de MediaCodec. | Prueba el ajuste de cola asíncrona indicado abajo. |
| `InvalidResponseCodeException: Response code: 403` | YouTube rechazó una petición multimedia antes de que llegara al decodificador. | Sigue [Reproducción y extracción de YouTube](./youtube-playback); cambiar de códec no corrige este error. |

### El vídeo se detiene al cabo de un rato con un error AV1

Si el informe contiene las tres líneas siguientes, estás en el lugar correcto.
Es exactamente el caso de
[#2727](https://github.com/InfinityLoop1308/PipePipe/issues/2727):

```text
video/av01, av01.0.08M.08
format_supported=YES
Decoder failed: c2.android.av1-dav1d.decoder
```

En pocas palabras, PipePipe eligió la versión AV1 1080p del vídeo. Android
empezó a reproducirla con su decodificador por software
`c2.android.av1-dav1d.decoder`, pero este se detuvo durante la reproducción. La
solución más sencilla es pedirle a PipePipe que use VP9.

No te preocupes: desactivar AV1 no borra vídeos, suscripciones ni ajustes.
Podrás seguir viendo los mismos vídeos; PipePipe solo evitará su versión AV1.

#### Desactivar AV1 paso a paso

1. En la pantalla principal de PipePipe, busca el botón **☰** de la esquina
   superior izquierda y púlsalo. Las capturas muestran los nombres en inglés
   porque la aplicación utilizada para esta guía está configurada en inglés.

<div class="screenshot-callout" role="img" aria-label="Pantalla principal de PipePipe con el botón del menú resaltado">
  <img src="/screenshots/pipepipe-home-5.5.0-api36.png" alt="Pantalla principal de PipePipe mostrando el botón del menú en la esquina superior izquierda en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="8" y="140" width="146" height="146" rx="24" />
    <path class="callout-arrow" d="M 280 380 L 120 260 M 183 270 L 120 260 L 151 315" />
    <circle class="callout-number" cx="280" cy="380" r="42" /><text x="280" y="380">1</text>
  </svg>
</div>

2. Se abre el menú lateral. Pulsa **Configuraciones**, al final de la lista.

<div class="screenshot-callout" role="img" aria-label="Menú lateral de PipePipe con Configuraciones resaltado">
  <img src="/screenshots/pipepipe-drawer-settings-5.5.0-api36.png" alt="Menú lateral de PipePipe mostrando Settings en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="30" y="1365" width="710" height="145" rx="28" />
    <path class="callout-arrow" d="M 840 1440 L 750 1437 M 790 1405 L 750 1437 L 792 1470" />
    <circle class="callout-number" cx="840" cy="1440" r="42" /><text x="840" y="1440">2</text>
  </svg>
</div>

3. En la pantalla Configuraciones, pulsa **Reproductor** o **Player**.

<div class="screenshot-callout" role="img" aria-label="Pantalla Configuraciones de PipePipe con Reproductor resaltado">
  <img src="/screenshots/pipepipe-settings-5.6.2-api36.png" alt="Pantalla Configuraciones de PipePipe mostrando Player en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="295" width="1056" height="140" rx="28" />
    <path class="callout-arrow" d="M 900 540 L 980 440 M 930 470 L 980 440 L 968 500" />
    <circle class="callout-number" cx="900" cy="540" r="42" /><text x="900" y="540">3</text>
  </svg>
</div>

4. Pulsa toda la fila **Habilitar formatos avanzados**. Es un botón aunque la
   fila no parezca un interruptor.

<div class="screenshot-callout" role="img" aria-label="Ajustes del Reproductor con Habilitar formatos avanzados resaltado">
  <img src="/screenshots/pipepipe-player-5.5.0-api36.png" alt="Ajustes del Reproductor de PipePipe mostrando Enable advanced formats en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="895" width="1056" height="470" rx="28" />
    <path class="callout-arrow" d="M 890 1440 L 990 1370 M 932 1385 L 990 1370 L 968 1428" />
    <circle class="callout-number" cx="890" cy="1440" r="42" /><text x="890" y="1440">4</text>
  </svg>
</div>

5. Busca **AV01**. Una casilla roja marcada significa que AV1 está activado.
   Pulsa **AV01** una vez para dejar su casilla vacía. Mantén **VP9** marcado para
   la primera prueba.

<div class="screenshot-callout" role="img" aria-label="Ventana Formatos avanzados con AV01 activado y resaltado">
  <img src="/screenshots/pipepipe-advanced-formats-av01-on-5.5.0-api36.png" alt="Ventana Formatos avanzados de PipePipe con AV01 marcado en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="60" y="1085" width="960" height="142" rx="24" />
    <path class="callout-arrow" d="M 935 1310 L 900 1235 M 889 1283 L 900 1235 L 930 1275" />
    <circle class="callout-number" cx="935" cy="1310" r="42" /><text x="935" y="1310">5</text>
  </svg>
</div>

6. Comprueba que la casilla junto a **AV01** esté vacía y pulsa **OK**. No pulses
   **Cancelar** o **Cancel**, porque descartaría el cambio.

<div class="screenshot-callout" role="img" aria-label="Ventana Formatos avanzados con AV01 desactivado y OK resaltado">
  <img src="/screenshots/pipepipe-advanced-formats-av01-off-5.5.0-api36.png" alt="Ventana Formatos avanzados de PipePipe con AV01 desmarcado y el botón OK en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="60" y="1085" width="960" height="142" rx="24" />
    <path class="callout-arrow" d="M 940 1000 L 900 1075 M 940 1040 L 900 1075 L 910 1030" />
    <circle class="callout-number" cx="940" cy="1000" r="42" /><text x="940" y="1000">6</text>
    <rect class="callout-box" x="790" y="1490" width="195" height="162" rx="24" />
    <path class="callout-arrow" d="M 730 1730 L 820 1655 M 768 1670 L 820 1655 L 800 1705" />
    <circle class="callout-number" cx="730" cy="1730" r="42" /><text x="730" y="1730">7</text>
  </svg>
</div>

7. Sal del vídeo afectado con el botón Atrás hasta que su reproductor se cierre
   y después vuelve a abrir ese vídeo. No necesitas borrar la caché, eliminar
   datos ni reinstalar PipePipe.

Prueba otra vez con 1080p o 720p. Si el decodificador sigue fallando, vuelve a
la misma lista, desmarca también VP9 y HEVC, deja AV01 desmarcado, pulsa **OK** y
prueba AVC en 720p. Si el fallo continúa, adjunta el nuevo informe. Su códec y
formato mostrarán si realmente cambió el decodificador afectado.

#### Por qué funciona

AV1 no está activado por defecto. Si lo activas, PipePipe prefiere actualmente
AV1 a VP9, HEVC y AVC para la misma resolución. PipePipe también
activa el fallback de decodificadores de ExoPlayer, pero solo prueba otro
decodificador del mismo formato cuando falla la inicialización. No sustituye un
flujo AV1 activo por VP9 o AVC después de un fallo durante la reproducción.

### Dos ajustes para casos raros

En **Configuraciones > Avanzado > Configuraciones de ExoPlayer**, dos opciones evitan
defectos de ciertos dispositivos. Activa una sola cada vez, y solo si tu informe
contiene el texto correspondiente de la tabla anterior.

- **Desactivar la cola asíncrona de MediaCodec** puede hacer la reproducción menos fluida.
- **Siempre use adaptación de configuración de superficie de salida de vídeo de
  ExoPlayer** es para errores cuando la imagen cambia de sitio: pantalla completa,
  rotación, ventana emergente.

Cierra el reproductor y abre el vídeo de nuevo después de cada cambio. Desactiva la
opción si no ayudó.

## Android Auto

Android Auto oculta las aplicaciones que no vienen de Google Play.

1. En tu teléfono, abre los ajustes de Android Auto.
2. Toca **Versión** varias veces hasta que se ofrezca el modo desarrollador, y
   acepta.
3. En el menú **⋮**, abre **Ajustes de desarrollador** y activa **Fuentes
   desconocidas**.
4. Vuelve a conectar el teléfono al coche.
5. Si PipePipe sigue sin aparecer, comprueba que **Configuraciones > Avanzado > Desactivar
   Android Auto**
   está desactivado en PipePipe.

## Informar de un problema de imagen

Da el modelo del dispositivo, la versión de Android, la resolución, y adjunta el
informe de error. Di si el mismo vídeo se reproduce a 480p: ayuda mucho.

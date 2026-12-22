# Reproducción YouTube, red e inicio de sesión

Busca primero tu mensaje en este esquema. Cada caso tiene su sección más abajo.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/es/playback-help.svg-->
</div>

## Primeros pasos

1. **Actualiza PipePipe.** YouTube cambia a menudo, y una actualización
   corrige la mayoría de los fallos. Compara tu versión con
   [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases).
2. Toca **Reintentar** una vez. Algunos fallos duran un solo intento.
3. Cierra PipePipe por completo y ábrelo de nuevo.
4. Prueba otro vídeo. Si solo falla uno, ve a
   [Falla un vídeo](#falla-un-video-o-unos-pocos-mientras-los-demas-funcionan).

| Lo que ves | Dónde mirar |
| --- | --- |
| YouTube "está limitando las peticiones desde tu red" o "marcó las peticiones desde tu red como inusuales" | [YouTube limita tu red](#youtube-limita-tu-red) |
| "Sign in to confirm you're not a bot", `AntiBotException`, "got HTML, expected JSON" | [YouTube limita tu red](#youtube-limita-tu-red) |
| **Error de red** en todos los vídeos | [Filtrado DNS](#fallan-todos-los-videos-de-youtube-comprueba-el-filtrado-dns) |
| Una cuenta atrás antes del vídeo | [Aparece una cuenta atrás](#aparece-una-cuenta-atras-antes-del-video) |
| La reproducción se detiene hacia 0:59 | [La reproducción se detiene con un 403](#la-reproduccion-se-detiene-hacia-el-minuto-1-con-un-403) |
| "Could not get any stream" en todos los vídeos | [YouTube cambió su cifrado](#could-not-get-any-stream-en-todos-los-videos) |
| "Android WebView no se pudo inicializar" o "Se requiere Android WebView" | [WebView](./webview) |

## YouTube limita tu red

YouTube decide a veces que las peticiones que salen de tu conexión parecen las de un
robot. Puede afectar a toda una calle o a todos los usuarios de una VPN. No es un
defecto de PipePipe, y reinstalar la aplicación no cambia nada.

<div class="screenshot-callout" role="img" aria-label="Pantalla que dice que YouTube marcó la red, con los botones Iniciar sesión, Reintentar y Reportar numerados">
  <img src="/screenshots/pipepipe-network-flagged-5.6.2-api36.png" alt="Mensaje de PipePipe cuando YouTube marca tu red">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="395" y="1170" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1235" r="42" /><text x="740" y="1235">1</text>
    <rect class="callout-box" x="395" y="1313" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1378" r="42" /><text x="740" y="1378">2</text>
    <rect class="callout-box" x="395" y="1456" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1521" r="42" /><text x="740" y="1521">3</text>
  </svg>
</div>

***1** inicia tu sesión en YouTube. **2** lo intenta de nuevo. **3** abre el informe
de error.*

Prueba, en este orden:

1. Espera unos minutos y toca **Reintentar**. El límite suele ser temporal.
2. **Cambia de red.** Pasa del Wi-Fi a los datos móviles, o al revés. Si usas una
   VPN, elige otro servidor o desactívala.
3. Si PipePipe muestra **Verificar**, tócalo y completa la comprobación que pide
   YouTube.
4. Si nada ayuda, toca **Iniciar sesión**. YouTube acepta más peticiones de una
   cuenta. Lee antes
   [¿Necesitas una cuenta?](./accounts-and-services#necesitas-una-cuenta), porque
   tiene inconvenientes.

Si el mensaje apareció después de dejar un vídeo abierto durante horas, basta con
reiniciar PipePipe.

Las versiones antiguas mostraban el mismo problema como "Sign in to confirm you're
not a bot", `AntiBotException` o "got HTML, expected JSON". Actualiza para tener el
mensaje claro y los botones.

## Fallan todos los vídeos de YouTube: comprueba el filtrado DNS

Un bloqueador de anuncios, un DNS privado, una VPN o tu router pueden bloquear una
dirección que PipePipe necesita. Entonces todos los vídeos de YouTube fallan casi de
inmediato, mientras los demás servicios funcionan.

### Paso 1: comprueba que la causa es un filtro

La prueba rápida: desactiva el Wi-Fi y abre el mismo vídeo con los datos móviles. Si
se reproduce, el filtro está en tu red Wi-Fi. Si no, mira el informe de error.

PipePipe oculta el informe en un error de red. Ve al final de **Configuraciones >
Avanzado**, activa **Permitir informar de todos los errores desde el panel de errores** y
abre el vídeo otra vez. En la pantalla de error, toca **Reportar** (**Report**):

<div class="screenshot-callout" role="img" aria-label="Botón Report resaltado en la pantalla Network error de PipePipe">
  <img src="/screenshots/pipepipe-network-error-5.7.1-api36.png" alt="Pantalla Network error de PipePipe con los botones Retry y Report">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="400" y="1256" width="280" height="140" rx="28" />
    <path class="callout-arrow" d="M 830 1200 C 790 1230, 750 1270, 700 1305" />
    <circle class="callout-number" cx="850" cy="1180" r="42" /><text x="850" y="1180">1</text>
  </svg>
</div>

En la página siguiente, toca el icono de compartir y copia el texto en una nota:

<div class="screenshot-callout" role="img" aria-label="Botón de compartir resaltado en la pantalla Error report de PipePipe">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="Pantalla Error report de PipePipe con el botón de compartir">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="940" y="140" width="135" height="145" rx="24" />
    <path class="callout-arrow" d="M 815 600 C 870 480, 940 360, 990 290" />
    <circle class="callout-number" cx="800" cy="640" r="42" /><text x="800" y="640">2</text>
  </svg>
</div>

Busca `googleapis.com` y `google.com` en ese texto. Si ves una de estas formas, un
filtro está bloqueando la dirección:

```text
jnn-pa.googleapis.com/0.0.0.0:443
jnn-pa.googleapis.com/127.0.0.1:443
localhost/127.0.0.1:...
```

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/es/dns-filtering.svg-->
</div>

### Paso 2: encuentra el filtro responsable

Comprueba estos lugares uno por uno:

1. **El DNS privado de Android.** Abre los ajustes de Android y luego **Redes e
   Internet > DNS privado**. En Samsung: **Conexiones > Más ajustes de conexión >
   DNS privado**.
2. **Una VPN, un bloqueador de anuncios o un cortafuegos** instalado en el
   dispositivo. Mira su lista de peticiones bloqueadas.
3. **El router**, o un servicio como Pi-hole, AdGuard Home o NextDNS. Mira su
   registro.
4. **El archivo hosts**, si tu dispositivo está rooteado.

<div class="screenshot-callout" role="img" aria-label="Fila DNS privado resaltada en los ajustes de Redes e Internet de Android">
  <img src="/screenshots/android-network-private-dns-api36.png" alt="Ajustes de Redes e Internet de Android con la fila DNS privado">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="35" y="1700" width="1010" height="225" rx="28" />
    <path class="callout-arrow" d="M 970 1640 C 925 1670, 900 1710, 865 1760" />
    <circle class="callout-number" cx="985" cy="1620" r="42" /><text x="985" y="1620">3</text>
  </svg>
</div>

**3.** Abre **DNS privado**. Esta página también muestra si hay una VPN activa.

<div class="screenshot-callout" role="img" aria-label="Diálogo del modo DNS privado de Android resaltado">
  <img src="/screenshots/android-private-dns-api36.png" alt="Diálogo del modo DNS privado de Android">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="105" y="805" width="860" height="410" rx="28" />
    <path class="callout-arrow" d="M 965 705 C 920 730, 900 775, 865 835" />
    <circle class="callout-number" cx="980" cy="690" r="42" /><text x="980" y="690">4</text>
  </svg>
</div>

**4.** Elige el modo automático para la prueba. Si los vídeos se reproducen, el
servicio escrito en esta ventana los estaba bloqueando.

### Paso 3: permite las direcciones necesarias

En el filtro que encontraste, añade estas dos direcciones **y todos sus
subdominios** a la lista de direcciones permitidas:

- `googleapis.com`
- `google.com`

Algunas herramientas esperan `*.googleapis.com`. No hace falta desactivar el resto
del filtrado. PipePipe usa estas direcciones para obtener la prueba que YouTube pide
antes de enviar el vídeo; no necesita los servicios de Google Play.

### Paso 4: comprueba que funciona

1. Activa y desactiva el modo avión, para olvidar las respuestas antiguas.
2. Cierra PipePipe por completo, ábrelo y reproduce el mismo vídeo.

El mantenedor guarda la lista de direcciones necesarias en
[#2757](https://github.com/InfinityLoop1308/PipePipe/issues/2757).

### Wi-Fi público, escuela o trabajo

Algunas redes bloquean YouTube por completo. No puedes cambiar su filtro: usa los
datos móviles, o una VPN que lleve todo el tráfico del teléfono.

### "Unable to resolve host" o tiempo agotado

Tu conexión se cortó un momento. Comprueba que se abre una página web y toca
**Reintentar**. Si se repite en una sola red, reinicia el router.

## Aparece una cuenta atrás antes del vídeo

YouTube hace esperar a veces a PipePipe antes de enviar el vídeo. PipePipe muestra
los segundos que faltan y la reproducción empieza sola. La espera puede durar unos
segundos o llegar hasta medio minuto aproximadamente.

Depende de tu red, de tu cuenta y del vídeo, así que cambia de un día a otro. No hay
nada que reparar:

- deja que termine la cuenta atrás: abrir el vídeo de nuevo puede reiniciarla;
- si es larga cada vez, prueba otra red;
- mira también [Elegir el endpoint de extracción](#elegir-el-endpoint-de-extraccion).

En segundo plano, te avisa de esta espera una notificación.

## La reproducción se detiene hacia el minuto 1 con un 403

El vídeo empieza bien y se detiene hacia 0:59. El informe de error contiene
`Response code: 403` y `Endpoint: visionos`.

YouTube está retirando el acceso que PipePipe llama **VisionOS**, que se usa de forma
predeterminada cuando no has iniciado sesión. Cámbialo:

1. Abre **Configuraciones > Avanzado > Endpoint de extracción de YouTube**.
2. Elige **MWEB (SABR)**. PipePipe se reinicia.
3. Abre el vídeo de nuevo.

La misma elección ayuda cuando un vídeo se detiene más tarde, por ejemplo después de
uno o dos minutos, con un 403.

Si todos los vídeos fallan después del cambio, mira el
[filtrado DNS](#fallan-todos-los-videos-de-youtube-comprueba-el-filtrado-dns): MWEB
necesita las direcciones que se indican allí.

## "Could not get any stream" en todos los vídeos

YouTube cambió la forma de cifrar sus vídeos y PipePipe tiene que aprender la nueva.
Normalmente afecta a todo el mundo al mismo tiempo.

1. Actualiza PipePipe.
2. Si aún no hay una versión nueva, prueba unas horas más tarde. PipePipe usa también
   un servicio en línea que el mantenedor puede corregir sin actualización.
3. Si solo ocurre de vez en cuando, basta con **Reintentar**.

## Falla un vídeo (o unos pocos) mientras los demás funcionan

- **Es un directo que no ha empezado.** PipePipe puede mostrar una página de error en
  lugar de la página de espera. Vuelve cuando empiece el directo.
- **Está reservado a miembros, tiene límite de edad o es privado.** Tienes que
  [iniciar sesión](./accounts-and-services) con una cuenta que pueda verlo.
- **Está bloqueado en tu país.** Compruébalo en un navegador.
- **Va a saltos o la imagen está negra.** Consulta
  [Imagen, sonido y Android Auto](./android).

Si no, toca **Reintentar** una vez y prueba otro
[endpoint](#elegir-el-endpoint-de-extraccion) con el mismo vídeo. Si sigue fallando,
informa del problema con su dirección.

## Elegir el endpoint de extracción

Este ajuste decide cómo pide PipePipe un vídeo a YouTube. Abre **Configuraciones > Avanzado >
Endpoint de extracción de YouTube**. Cambiarlo reinicia la aplicación.

<div class="screenshot-callout" role="img" aria-label="Selector del endpoint de YouTube con sus tres opciones resaltadas">
  <img src="/screenshots/pipepipe-endpoint-picker-5.5.0-api36.png" alt="Selector del endpoint de YouTube en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="55" y="1005" width="970" height="428" rx="24" />
    <circle class="callout-number" cx="1025" cy="1005" r="42" /><text x="1025" y="1005">1</text>
  </svg>
</div>

***1** muestra las tres opciones. Con la sesión iniciada, solo está disponible MWEB.*

| Opción | Cuándo usarla |
| --- | --- |
| **VisionOS** | Predeterminada cuando no has iniciado sesión. Empieza rápido, pero YouTube la está retirando: puede detenerse hacia 0:59. |
| **MWEB (SABR)** | La opción más duradera, y la única con la sesión iniciada. Puede aparecer una cuenta atrás antes del vídeo. |
| **TV (Samsung)** | Otra opción para probar cuando fallan las dos primeras. Puede dejar de funcionar algún día. |

Cambia una sola cosa cada vez y prueba siempre con el mismo vídeo.

## Con la sesión iniciada

Una cuenta puede desbloquear una red limitada, pero trae restricciones: consulta
[Cuentas y servicios](./accounts-and-services). Si un problema empieza justo después
de iniciar sesión, ciérrala y prueba de nuevo.

## Informar de un problema de reproducción

Usa **Reportar** en la pantalla de error: el texto generado ya contiene la versión,
el endpoint y la dirección del vídeo. Añade lo que probaste:

```text
Informe de error:
¿Se reproduce otro vídeo?
¿Funciona con datos móviles, o sin la VPN?
Endpoints probados:
Cuándo se detiene (inicio, tiempo, tras un salto, al volver a la aplicación):
```

No publiques nunca tu dirección IP, una cookie ni un nombre de cuenta.

# Reproducir en tu TV u otro dispositivo

PipePipe puede enviar un vídeo desde tu teléfono a otro dispositivo que también
use PipePipe, por ejemplo una TV. Tu teléfono se convierte entonces en el mando a
distancia.

Solo funciona de PipePipe a PipePipe. Chromecast, DLNA y Kodi no son compatibles.

## Qué necesitas

- PipePipe instalado en los dos dispositivos, y abierto en el que recibe.
- Los dos dispositivos en la misma red doméstica. Un Wi-Fi de invitados o una VPN
  suele impedir que se vean.
- Para un vídeo de un servicio con plugin, como PeerTube, el mismo plugin en el
  dispositivo que recibe.

En una TV, la recepción ya está permitida. En un teléfono o una tableta, actívala
primero: **Configuraciones > Avanzado > Recibir transmisiones de otros dispositivos
PipePipe**.

## Enviar un vídeo

1. En tu teléfono, abre el vídeo.
2. Toca la pequeña flecha junto al título para mostrar todos los botones.
3. Toca **Transmitir a PipePipe**.

<div class="screenshot-callout" role="img" aria-label="Página de vídeo con la flecha junto al título y el botón Transmitir a PipePipe resaltados">
  <img src="/screenshots/pipepipe-video-actions-5.6.2-api36.png" alt="Botones bajo el título de un vídeo">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="960" y="742" width="110" height="118" rx="28" />
    <circle class="callout-number" cx="1015" cy="742" r="42" /><text x="1015" y="742">1</text>
    <rect class="callout-box" x="800" y="1210" width="268" height="145" rx="28" />
    <circle class="callout-number" cx="934" cy="1210" r="42" /><text x="934" y="1210">2</text>
  </svg>
</div>

***1** muestra u oculta los botones. **2** busca los demás dispositivos.*

4. Elige el dispositivo en la lista.
5. La primera vez, el dispositivo que recibe muestra un código de cuatro cifras
   durante unos segundos. Escríbelo en tu teléfono. Después ya no se pide.

En pantalla completa, el mismo botón está en el menú que se abre con la flecha de
arriba a la derecha del reproductor.

## Controlar la reproducción

![Mando a distancia en el teléfono mientras el otro dispositivo reproduce el vídeo](/screenshots/pipepipe-cast-remote-5.6.2-api36.png)

Desde tu teléfono puedes pausar, moverte por el vídeo, pasar al anterior o al
siguiente, cambiar la velocidad y repetir. Para el volumen, usa el mando de la TV
o los botones del dispositivo que recibe.

- **Cerrar** oculta el mando; el vídeo continúa. Para abrirlo de nuevo, abre la
  cola de reproducción y elige **Control remoto de PipePipe** en su menú.
- **Desconectar** deja de controlar el dispositivo.

## Si no funciona

| Lo que ves | Qué hacer |
| --- | --- |
| El dispositivo no está en la lista | Abre PipePipe en él. Comprueba que los dos están en el mismo Wi-Fi, desactiva la VPN y, en un teléfono o una tableta, comprueba que la recepción está activada. |
| El código es incorrecto | Vuelve a intentarlo y lee el código nuevo en el dispositivo que recibe. |
| Demasiados códigos incorrectos | Cierra PipePipe por completo en el dispositivo que recibe, ábrelo y prueba otra vez. |
| El dispositivo no tiene el plugin | Instala el [plugin](./plugins) también en el dispositivo que recibe. |
| El dispositivo no pudo cargar el vídeo | Intenta abrir el vídeo directamente en ese dispositivo. Si también falla, el problema es la [reproducción](/es/issues/youtube-playback), no la transmisión. |
| Se perdió la conexión | Toca **Reconectar**. |

La recepción mantiene un pequeño servicio activo mientras PipePipe está abierto, lo
que gasta algo de batería. Desactiva el ajuste en los dispositivos que nunca
reciben nada.

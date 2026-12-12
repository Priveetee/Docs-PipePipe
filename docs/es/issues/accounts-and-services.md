# Cuentas y servicios

## ¿Necesitas una cuenta? {#necesitas-una-cuenta}

Normalmente no. PipePipe funciona sin ninguna cuenta y tus suscripciones se quedan
en tu dispositivo. Inicia sesión en YouTube solo por una de estas razones:

- YouTube bloquea tu red y te pide que inicies sesión;
- quieres ver un vídeo con límite de edad;
- quieres ver vídeos reservados a los miembros de un canal;
- quieres la traducción automática de subtítulos de YouTube.

Tener la sesión iniciada tiene inconvenientes en YouTube: solo formatos de vídeo
AVC, sin descarga de solo audio, sin retroceder en un directo en curso y una
reproducción algo menos fiable. Si un problema empieza justo después de iniciar
sesión, ciérrala y prueba de nuevo.

## Iniciar y cerrar sesión

Abre **Configuraciones > Cuenta**, elige el servicio y luego **Iniciar sesión** o **Cerrar
sesión**.

<div class="screenshot-callout" role="img" aria-label="Ajustes de Cuenta con la lista de servicios y el borrado de cookies resaltados">
  <img src="/screenshots/pipepipe-account-5.6.2-api36.png" alt="Ajustes de Cuenta en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="304" width="1056" height="430" rx="28" />
    <circle class="callout-number" cx="900" cy="304" r="42" /><text x="900" y="304">1</text>
    <rect class="callout-box" x="12" y="888" width="1056" height="212" rx="28" />
    <circle class="callout-number" cx="900" cy="888" r="42" /><text x="900" y="888">2</text>
  </svg>
</div>

***1** abre cada servicio. **2** cierra la sesión en todas partes y lo olvida
todo.*

### La sesión se cerró sola

PipePipe comprueba tu sesión una vez al día. Si el sitio la cerró, PipePipe muestra
un mensaje que dice que la sesión ha caducado y la cierra. Iníciala de nuevo.

### Cambiar de cuenta

Cierra la sesión e iníciala con la otra cuenta. Si el sitio vuelve a entrar
enseguida con la anterior:

1. Comprueba que **Configuraciones > Avanzado > Mantener sesión web al cerrar sesión** está
   desactivado. Esta opción conserva a propósito la sesión del sitio para que
   volver a entrar sea más rápido.
2. Toca **Configuraciones > Cuenta > Borrar cookies de WebView y cerrar sesión** e inicia
   sesión de nuevo. Se cerrará la sesión de **todos** los servicios.

### Un vídeo para miembros o con límite de edad no se reproduce

1. Comprueba que la sesión está iniciada y que el vídeo se reproduce en un
   navegador con la misma cuenta.
2. Cierra la sesión, toca **Borrar cookies de WebView y cerrar sesión** e iníciala
   de nuevo. Una sesión antigua es la causa habitual.

## YouTube te pide iniciar sesión o verificar

Los mensajes sobre tu red, y qué hacer con ellos, se explican en
[Reproducción de YouTube](./youtube-playback#youtube-limita-tu-red).

Si resolviste un reCAPTCHA y vuelve a aparecer sin parar, abre **Configuraciones >
Historial y caché** y toca **Borrar cookies de reCAPTCHA**. No cierra tu sesión.

## Falta SoundCloud, Bandcamp, PeerTube o media.ccc.de

Estos servicios ahora son plugins. [Instala el plugin](/es/user-guide/plugins) y el
servicio vuelve con tus suscripciones. Una pista protegida por SoundCloud (DRM) no
se puede reproducir, con o sin el plugin.

## BiliBili y NicoNico

- **BiliBili: sin imagen, o un error al empezar el vídeo.** Abre **Configuraciones >
  Reproductor > Habilitar formatos avanzados** y desmarca **HEVC**. PipePipe usa
  entonces AVC, que todos los dispositivos saben reproducir.
- **NicoNico: no funciona nada.** El propio sitio a veces está caído. Compruébalo
  en un navegador antes de informar de un problema.

El endpoint de extracción de YouTube no tiene ningún efecto en estos servicios.

## Informar de un problema de cuenta

Indica el servicio, si la sesión está iniciada y el mensaje exacto. No publiques
nunca una contraseña, una cookie, una dirección de correo ni una grabación de la
página de inicio de sesión.

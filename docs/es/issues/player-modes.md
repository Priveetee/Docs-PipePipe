# Segundo plano, emergente, pantalla completa y cola

## Añadir un vídeo a la cola

Mantén pulsado el vídeo en una lista y elige **Agregar a la cola**. La entrada
aparece cuando ya se está reproduciendo algo.

![Menú que se abre al mantener pulsado un vídeo](/screenshots/pipepipe-item-menu-5.5.0-api36.png)

Mantener pulsados los botones **Fondo** y **Ventana emergente** ya no añade a la
cola: este atajo se quitó a propósito.

Mientras escuchas en segundo plano, toca la notificación, o el botón de cola del
pequeño reproductor, para abrir la cola. Allí están también la velocidad, la
repetición y el orden aleatorio.

## La reproducción en segundo plano se detiene

- **Al cabo de un rato, con la pantalla apagada.** Android cierra aplicaciones para
  ahorrar batería. En los ajustes de Android, abre **Aplicaciones > PipePipe >
  Batería** y elige **Sin restricciones**. El nombre cambia según la marca del
  teléfono.
- **Cuando sales de la aplicación.** Comprueba **Configuraciones > Reproductor > Minimizar
  al cambiar de aplicación**: debe estar en el reproductor de fondo o emergente.
- **Una notificación dice que PipePipe espera a YouTube.** YouTube impone una
  espera; la reproducción continúa sola. Consulta
  [Aparece una cuenta atrás antes del vídeo](./youtube-playback#aparece-una-cuenta-atras-antes-del-video).

## Pantalla completa

### Queda una franja gris a un lado

Ocurre en algunos teléfonos y tabletas cuando la rotación automática de Android
está desactivada. Gira el teléfono, toca el icono de rotación que muestra Android
y después el botón de pantalla completa de PipePipe. Activar la rotación
automática también lo evita.

### Los controles van lentos o dejan de responder

Sal de la pantalla completa y vuelve a entrar. Si ocurre a menudo, abre **Configuraciones >
Avanzado > Configuraciones de ExoPlayer** y prueba **Deshabilitar túnel de
medios**.

### PipePipe se cierra al entrar en pantalla completa

Abre **Configuraciones > Avanzado > Configuraciones de ExoPlayer**. Activa **Siempre use
adaptación de configuración de superficie de salida de vídeo de ExoPlayer** y
prueba de nuevo. Si se sigue cerrando, activa también **Deshabilitar túnel de
medios**. Este problema depende del dispositivo.

### El vídeo no gira

- **Rotar pantalla completa a la orientación del video** gira la pantalla para
  seguir al vídeo.
- **Cambiar automáticamente a pantalla completa al girar** solo funciona si la
  rotación automática de Android está activada.

Los dos están en **Configuraciones > Reproductor**.

En una TV, consulta [PipePipe en una TV](./tv).

## Gestos que sorprenden

- **Un doble toque quita el zoom en lugar de avanzar.** Con la imagen ampliada, un
  doble toque vuelve al tamaño normal. Quita antes el zoom, o desactiva **Configuraciones >
  Configuración de gestos > Pellizcar para hacer zoom**.
- **El vídeo salta partes solo.** Toca la velocidad (**1x**) en el reproductor y
  comprueba que **Avanzar rápido durante el silencio** está desactivado. Mira
  después [SponsorBlock](/es/user-guide/settings-reference#datos-locales-y-filtrado),
  que omite los segmentos señalados por otros usuarios.
- **Retroceder unos segundos vuelve al principio.** Desactiva **Configuraciones > Avanzado >
  Usar búsqueda rápida inexacta** y prueba otro formato u otra resolución. En
  algunos dispositivos el problema sigue cerca del principio del vídeo.
- **Deslizar no hace nada, o hace demasiado.** Consulta los
  [Gestos de reproducción](/es/user-guide/playback-gestures).

## Ventana emergente

Mientras la ventana emergente está abierta, algunas ventanas de otras aplicaciones
pueden no responder al toque, por ejemplo un mensaje de confirmación o una lista de
opciones. Mover la ventana emergente no ayuda: ciérrala, responde al mensaje y
ábrela de nuevo.

En la mayoría de los teléfonos, Android pide la primera vez el permiso para
mostrarse sobre otras aplicaciones. Sin él, la ventana emergente no puede abrirse.

## Un enlace se abre en el reproductor equivocado

**Configuraciones > Reproductor > Acción preferida de abrir** se aplica a los enlaces que
vienen de **otra aplicación**, como un navegador o una mensajería. No cambia nada
cuando tocas un vídeo dentro de PipePipe.

Si el enlace abre la aplicación de YouTube o el navegador en lugar de PipePipe,
abre los ajustes de Android, luego **Aplicaciones > PipePipe > Abrir de forma
predeterminada**, y permite los enlaces de YouTube. También puedes usar
**Compartir** y elegir PipePipe.

## Informar de un problema del reproductor

Da la dirección del vídeo y después los pasos exactos, uno por uno: qué reproductor
usaste, qué tocaste, si el teléfono estaba vertical u horizontal y qué pasó. Una
grabación corta de la pantalla ayuda, si no muestra ninguna notificación privada.

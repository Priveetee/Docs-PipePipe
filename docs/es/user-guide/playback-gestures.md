# Gestos de reproducción

La mayoría de los gestos se hacen directamente sobre el reproductor de vídeo.
Puedes activar o desactivar cada uno en **Ajustes > Configuración de gestos**.

<div class="screenshot-callout" role="img" aria-label="Ajustes de gestos con Pinch to zoom y Lock screen button resaltados">
  <img src="/screenshots/pipepipe-gestures-5.5.0-api36.png" alt="Ajustes de gestos de PipePipe en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="1630" width="1056" height="240" rx="28" />
    <circle class="callout-number" cx="760" cy="1630" r="42" /><text x="760" y="1630">1</text>
    <rect class="callout-box" x="12" y="1880" width="1056" height="215" rx="28" />
    <circle class="callout-number" cx="760" cy="1880" r="42" /><text x="760" y="1880">2</text>
  </svg>
</div>

*Captura de referencia: Android 16/API 36, aplicación en inglés. **1** es
pellizcar para hacer zoom; **2** muestra el botón de bloqueo en pantalla
completa.*

## Los gestos básicos

- **Entrar o salir de pantalla completa:** desliza hacia arriba o hacia abajo
  sobre el vídeo. (**Control de gestos en pantalla completa**, activado por
  defecto.)
- **Ajustar el brillo:** desliza hacia arriba o hacia abajo en el lado
  **izquierdo** de la pantalla. (**Control de brillo por gestos**, activado por
  defecto.)
- **Ajustar el volumen:** desliza hacia arriba o hacia abajo en el lado
  **derecho** de la pantalla. (**Control de volumen por gestos**, activado por
  defecto.)
- **Avanzar o retroceder:** desliza a la derecha para avanzar y a la izquierda
  para retroceder. (**Desliza para buscar**, activado por defecto.)
- **Cambiar la velocidad de reproducción:** desliza en el centro del vídeo.
  (**Desliza para controlar la velocidad de reproducción**, desactivado por
  defecto.) Sustituye al gesto de pantalla completa: puedes usar uno u otro, no
  los dos.

## Pellizcar para hacer zoom

En pantalla completa, pellizca el vídeo con dos dedos para acercarlo. Con el
zoom puesto, arrastra con un dedo para moverte por la imagen y toca dos veces
para volver a la vista normal.

![Pellizcar el vídeo en pantalla completa para acercarlo y volver a alejarlo](/screenshots/pipepipe-pinch-zoom-5.5.0-api36.gif)

- **Por defecto:** Activado
- Solo en pantalla completa, no en el reproductor emergente.

## Botón de bloqueo

En pantalla completa, el candado del lateral del reproductor bloquea los
controles táctiles: un toque en el bolsillo o en el borde de la pantalla ya no
pausa, no hace avanzar el vídeo ni sale de pantalla completa. Toca de nuevo el
candado para desbloquear. El ajuste se llama **Lock screen button**; todavía no
está traducido en la aplicación.

![Bloquear el reproductor en pantalla completa: los toques y deslizamientos se ignoran hasta tocar de nuevo el candado](/screenshots/pipepipe-lock-screen-5.5.0-api36.gif)

Con el reproductor bloqueado, solo queda en pantalla el candado abierto. Los
toques no vuelven a mostrar los controles y los deslizamientos no salen de
pantalla completa.

- **Por defecto:** Activado (el botón se muestra)

## Deslizar hacia abajo para minimizar

Desliza hacia abajo sobre el reproductor para reducirlo al minirreproductor.

- **Opciones:** Desactivado, Solo fuera de pantalla completa, Dentro y fuera de pantalla completa.
- **Por defecto:** Solo fuera de pantalla completa

La opción **Dentro y fuera de pantalla completa** ocupa el deslizamiento que usan
los gestos de pantalla completa y de velocidad, así que deja **Solo fuera de
pantalla completa** si quieres conservar esos gestos en pantalla completa.

## Duración de avance/retroceso rápido

Cuánto salta el vídeo cuando tocas dos veces un lado del reproductor. El mismo
paso lo usan los botones de rebobinar y avanzar cuando
[Rebobinar/avanzar rápido en lugar de anterior/siguiente](./settings-player#rebobinar-avanzar-rapido-en-lugar-de-anterior-siguiente)
está activado.

- **Opciones:** 5, 10, 15, 20, 25, 30 segundos.
- **Por defecto:** 10 segundos

## Mantener presionado para acelerar la reproducción

Mantén pulsado el vídeo para reproducirlo más rápido mientras el dedo siga
apoyado.

- **Opciones:** de 0.1x a 5x, o desactivar el gesto.
- **Por defecto:** 3x

## Tirar para actualizar

Tira hacia abajo en la parte superior del feed para actualizarlo.

- **Por defecto:** Activado

## Acción de deslizamiento hacia la derecha en listas de reproducción locales

Lo que ocurre cuando deslizas un elemento hacia la derecha en una de tus listas
de reproducción locales.

- **Opciones:** Eliminar, Agregar a la cola, Deshabilitado.
- **Por defecto:** Eliminar

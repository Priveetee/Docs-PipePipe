# PipePipe en una TV

PipePipe funciona en Android TV, en Google TV y en la mayoría de las cajas y
sticks Android. No hay una versión separada: instalas la misma aplicación que en
un teléfono.

## Qué archivo instalar

Muchas cajas y sticks de TV necesitan el archivo **armeabi-v7a**, incluso los
recientes, porque su sistema es de 32 bits. Si Android rechaza `arm64-v8a`, elige
`armeabi-v7a`. Consulta
[Instalación](/es/user-guide/installation#que-archivo-descargar).

La TV necesita **Android 7.0 o posterior**.

## Usar el mando

- **Mostrar los controles:** pulsa una dirección. El botón de pausa queda
  seleccionado.
- **Moverte por el vídeo:** pulsa **abajo** para llegar a la barra de tiempo y
  luego **izquierda** o **derecha**.
- **Entrar en pantalla completa:** pulsa **abajo** otra vez para seleccionar el
  botón de pantalla completa, abajo a la derecha, y luego **OK**.
- **Cambiar la calidad o la velocidad:** pulsa **arriba**, dos veces si hace
  falta, hasta que la resolución quede enmarcada. Pulsa **derecha** para llegar a
  la velocidad (**1x**) y **OK** para abrir la elección.
- **Salir de pantalla completa:** pulsa **Atrás** una vez para ocultar los
  controles y otra para salir.

<div class="screenshot-callout wide" role="img" aria-label="Reproductor en una TV con el botón de pantalla completa seleccionado">
  <img src="/screenshots/pipepipe-tv-fullscreen-button-5.6.2-api36.png" alt="Reproductor de PipePipe en una TV">
  <svg viewBox="0 0 1200 700" aria-hidden="true">
    <rect class="callout-box" x="1078" y="450" width="100" height="100" rx="16" />
    <circle class="callout-number" cx="1128" cy="420" r="30" /><text x="1128" y="420">1</text>
  </svg>
</div>

***1** es el botón de pantalla completa; el marco blanco muestra lo que está
seleccionado.*

También puedes [enviar un vídeo desde tu teléfono](/es/user-guide/casting), lo que
evita escribir una búsqueda con el mando.

## Pantalla negra en pantalla completa

Oyes el sonido, pero la imagen está negra al entrar en pantalla completa.

1. Actualiza PipePipe: una versión anterior tenía este problema en muchas TV.
2. Abre **Configuraciones > Avanzado** y desactiva **Iniciar reproductor principal en
   pantalla completa**.
3. Si la pantalla sigue negra, abre **Configuraciones > Avanzado > Configuraciones de
   ExoPlayer** y activa **Deshabilitar túnel de medios**.
4. Cierra el vídeo por completo y ábrelo de nuevo.

Algunos dispositivos lentos se quedan en negro unos segundos antes de que aparezca
la imagen.

## El vídeo va a saltos

Las cajas de TV suelen tener un procesador pequeño. Prueba estos ajustes de uno en
uno y abre el vídeo de nuevo después de cada cambio:

1. Baja la calidad durante la reproducción, por ejemplo de 1080p a 720p.
2. Abre **Configuraciones > Reproductor > Habilitar formatos avanzados** y desmarca
   **AV01** y luego **HEVC**.
3. Abre **Configuraciones > Avanzado > Configuraciones de ExoPlayer** y activa
   **Deshabilitar túnel de medios**.

Si 720p va bien, elígelo como
[resolución predeterminada](/es/user-guide/settings-player#resolucion-predeterminada).

## No se puede seleccionar el pequeño reproductor de abajo

Cuando sales de un vídeo, continúa en una barra en la parte inferior de la
pantalla. Con un mando, Android no siempre permite llegar a esa barra. Abre el
vídeo de nuevo desde el **Historial**: continúa donde estaba.

## Un rectángulo blanco se queda en la pantalla

Este defecto de pantalla está corregido. Actualiza PipePipe.

## Informar de un problema en TV

Aquí el modelo del dispositivo importa mucho. Un vídeo corto de la pantalla,
grabado con un teléfono, suele decir más que una descripción larga.

```text
Versión de PipePipe:
Modelo de TV o caja / versión de Android:
Resolución y formato del vídeo:
Inicio en pantalla completa, túnel de medios (activados o no):
Botones pulsados, uno por uno:
```

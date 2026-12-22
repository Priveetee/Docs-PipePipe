# WebView y reproducción de YouTube

**WebView** es un pequeño navegador integrado en Android. PipePipe lo usa, en tu
dispositivo, para obtener la prueba que YouTube pide antes de enviar un vídeo. Si
WebView no arranca, los vídeos de YouTube tampoco.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/es/webview-playback.svg-->
</div>

## "Android WebView no se pudo inicializar"

Las versiones antiguas decían "Error de WebView. Por favor, inténtalo de nuevo."

1. Toca **Reintentar**. A menudo es suficiente.
2. Cierra PipePipe por completo y ábrelo de nuevo.
3. Comprueba que se abre una página web en tu teléfono. Sin conexión con Google, la
   prueba no se puede obtener; consulta el
   [filtrado DNS](./youtube-playback#fallan-todos-los-videos-de-youtube-comprueba-el-filtrado-dns).
4. Reinicia el teléfono.
5. Si tienes la sesión de YouTube iniciada, ciérrala e iníciala de nuevo en **Configuraciones >
   Cuenta**.
6. Actualiza WebView, como se explica más abajo.

Si el mensaje vuelve de vez en cuando pero **Reintentar** funciona, no hay nada que
cambiar en tu teléfono.

Si el mensaje es **"Se requiere Android WebView"**, WebView falta o está desactivado:
consulta [qué WebView usa Android](#ver-que-webview-usa-android).

Una versión antigua de PipePipe decía **"WebView unavailable. Please make sure your
WebView version is higher than 80"**. Ese límite ya no existe: actualiza primero
PipePipe.

::: tip WebView no siempre es la causa
Un vídeo que se detiene, una cuenta atrás o un mensaje sobre tu red son otros
problemas: consulta [Reproducción de YouTube](./youtube-playback).
:::

## Actualizar WebView

1. Abre Play Store y busca **Android System WebView**. Si ofrece **Actualizar**,
   acepta.
2. Haz lo mismo con **Google Chrome**: en algunos teléfonos, Chrome hace de WebView.
3. Reinicia el teléfono.

En un teléfono sin Play Store, WebView llega con las actualizaciones del sistema.
Instala la última que ofrezca tu teléfono o tu ROM.

No descargues un WebView de un sitio desconocido. Android solo acepta los que el
fabricante permitió, y un archivo cualquiera no cambia nada.

## Ver qué WebView usa Android

1. Abre los ajustes de Android y busca **Implementación de WebView**. Si no aparece
   nada, activa antes las opciones de desarrollador: en **Acerca del teléfono**, toca
   siete veces **Número de compilación**.
2. Comprueba que hay una línea seleccionada. Anota su nombre y su versión completa.
3. Si hay varias líneas, elige otra y reinicia PipePipe.

![Pantalla Implementación de WebView de Android](/screenshots/android-webview-provider-api36.png)

*El nombre y la versión son ejemplos; los tuyos serán distintos.*

Si no hay ninguna línea seleccionada, o la lista está vacía, WebView está desactivado.
Abre los ajustes de Android, luego **Aplicaciones**, muestra las del sistema y activa
**Android System WebView**.

## Teléfonos antiguos y teléfonos sin Google

PipePipe necesita Android 7.0 o posterior, pero no un WebView reciente, ni ningún
servicio de Google. Reprodujimos vídeos de YouTube en sistemas limpios, sin Play Store
ni Chrome, con el WebView original:

| Sistema | WebView |
| --- | --- |
| Android 7.0 | 52.0.2743.100 |
| Android 8.1 | 61.0.3163.98 |

::: details Ver las dos pruebas
<div class="screenshot-callout" role="img" aria-label="Reproducción de YouTube en PipePipe en Android 7 con la WebView 52 original">
  <img src="/screenshots/pipepipe-playback-5.5.0-android7-webview52.png" alt="Reproducción de YouTube en PipePipe en Android 7 con WebView 52">
  <svg viewBox="0 0 1080 960" aria-hidden="true">
    <rect class="callout-box" x="12" y="66" width="1056" height="608" rx="28" />
    <path class="callout-arrow" d="M 920 770 L 990 692 M 950 706 L 990 692 L 980 734" />
    <circle class="callout-number" cx="920" cy="770" r="42" /><text x="920" y="770">1</text>
  </svg>
</div>

*Android 7.0 con su WebView original.*

<div class="screenshot-callout" role="img" aria-label="Reproducción de YouTube en PipePipe en Android 8.1 con la WebView 61 original">
  <img src="/screenshots/pipepipe-playback-5.5.0-android8-webview61.png" alt="Reproducción de YouTube en PipePipe en Android 8.1 con WebView 61">
  <svg viewBox="0 0 1080 960" aria-hidden="true">
    <rect class="callout-box" x="12" y="66" width="1056" height="608" rx="28" />
    <path class="callout-arrow" d="M 920 770 L 990 692 M 950 706 L 990 692 L 980 734" />
    <circle class="callout-number" cx="920" cy="770" r="42" /><text x="920" y="770">1</text>
  </svg>
</div>

*Android 8.1 con su WebView original.*
:::

Un WebView antiguo ya no recibe correcciones de seguridad. Le basta a PipePipe, pero
evita navegar por la web con él.

Un WebView demasiado reciente para el sistema puede fallar: la versión 138, por
ejemplo, se instala en Android 8.1 pero no arranca. Prefiere el que ofrece tu sistema.

## Informar de un problema de WebView

Adjunta el informe de error y añade:

```text
Versión de PipePipe:
Versión de Android y dispositivo, o nombre de la ROM:
Nombre y versión completa del WebView:
¿Funciona Reintentar? ¿Con sesión de YouTube o sin ella?
```

Los desarrolladores encontrarán los detalles en
[Atestación](/es/developer-guide/sabr-attestation).

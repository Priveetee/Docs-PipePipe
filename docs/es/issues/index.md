# Solución de problemas

Parte de lo que ves en la pantalla. Cada página da la causa en pocas palabras y después
los pasos que debes seguir en la aplicación.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/es/issue-triage.svg-->
</div>

## Primeros pasos

1. Comprueba que tienes el PipePipe oficial. Es gratis, no tiene anuncios y no está en
   Google Play; [comprueba el tuyo](/es/user-guide/official-app#comprueba-tu-aplicacion) si
   tienes dudas.
2. Actualízalo. Compara tu versión con
   [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases): un problema ya
   corregido solo necesita una actualización.
3. Cierra PipePipe por completo, ábrelo de nuevo y vuelve a probar.
4. Busca tu problema en la lista de abajo.

## Encuentra tu problema

| Lo que ves | Dónde mirar |
| --- | --- |
| YouTube "está limitando las peticiones", "Sign in to confirm you're not a bot", "got HTML, expected JSON" | [YouTube limita tu red](./youtube-playback#youtube-limita-tu-red) |
| **Error de red** en todos los vídeos de YouTube | [Filtrado DNS](./youtube-playback#fallan-todos-los-videos-de-youtube-comprueba-el-filtrado-dns) |
| Una cuenta atrás antes del vídeo | [Aparece una cuenta atrás](./youtube-playback#aparece-una-cuenta-atras-antes-del-video) |
| El vídeo se detiene hacia 0:59 | [La reproducción se detiene con un 403](./youtube-playback#la-reproduccion-se-detiene-hacia-el-minuto-1-con-un-403) |
| "Could not get any stream" en todas partes | [YouTube cambió su cifrado](./youtube-playback#could-not-get-any-stream-en-todos-los-videos) |
| Solo falla un vídeo | [Falla un vídeo](./youtube-playback#falla-un-video-o-unos-pocos-mientras-los-demas-funcionan) |
| "Android WebView no se pudo inicializar", "Se requiere Android WebView", "Error de WebView" | [WebView](./webview) |
| La imagen va a saltos, se congela o está negra | [Imagen, sonido y Android Auto](./android) |
| La calidad es más baja de lo esperado | [Qué resolución obtienes](/es/user-guide/settings-player#que-resolucion-obtienes) |
| Un problema en una TV o una caja de TV | [PipePipe en una TV](./tv) |
| Segundo plano, ventana emergente, pantalla completa, cola, gestos | [Segundo plano, emergente, pantalla completa y cola](./player-modes) |
| Una descarga falla, es lenta o está en otro idioma | [Descargas](./downloads) |
| "Novedades" no se actualiza, un canal vacío | [Listas, historial y suscripciones](./library-and-feeds) |
| SoundCloud, Bandcamp, PeerTube o media.ccc.de desapareció | [Plugins](/es/user-guide/plugins) |
| Iniciar o cerrar sesión, límite de edad, vídeo para miembros | [Cuentas y servicios](./accounts-and-services) |
| Un filtro o un canal bloqueado no funciona, sin subtítulos | [Filtros, comentarios y subtítulos](./content-controls) |
| Títulos en otro idioma, falta un botón | [Interfaz e idioma](./interface-and-language) |
| Una búsqueda vacía o incorrecta | [Búsqueda](./search) |
| "Aplicación no instalada", falla una actualización o una importación | [Configuración, actualizaciones y copias](./setup) |
| Anuncios en la aplicación, otro nombre que PipePipe, una aplicación de Google Play | [¿Es el PipePipe auténtico?](/es/user-guide/official-app) |

## No lo has encontrado

Busca en las [issues existentes](https://github.com/InfinityLoop1308/PipePipe/issues),
abiertas y cerradas, con las palabras exactas del mensaje. Si nadie lo ha informado,
consulta [Informar un problema](./reporting).

::: tip ¿No encuentras un ajuste?
Toca la lupa en la parte superior de **Configuraciones** y escribe una palabra de su nombre.
:::

![Ajustes de PipePipe con el botón de búsqueda arriba a la derecha](/screenshots/pipepipe-settings-5.6.2-api36.png)

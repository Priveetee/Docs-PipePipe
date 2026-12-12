# Descargas

## Descargar un vídeo o su audio

1. Abre el vídeo y toca **Descargar**.
2. Elige **Vídeo**, **Audio** o los subtítulos, y luego la calidad.
3. Comprueba el nombre del archivo y confirma.

El progreso está en el menú lateral (**☰**), en **Descargas**.

![Ajustes Descargar de PipePipe](/screenshots/pipepipe-download-5.5.0-api36.png)

*Las dos carpetas de arriba en **Configuraciones > Descargar** deciden adónde van los
archivos terminados.*

## Las descargas se hacen una tras otra

Es a propósito. Varias descargas a la vez hacían que YouTube bloqueara la red de
muchos usuarios. La siguiente empieza sola cuando termina la actual.

## La descarga es lenta

La velocidad depende sobre todo de lo que YouTube concede a tu conexión. Prueba más
tarde, o en otra red. Si otras aplicaciones descargan el **mismo vídeo**, con la
**misma calidad**, en la **misma red**, mucho más rápido, informa del problema con
esos tres datos.

## "La postproducción falló", o se detiene al final

YouTube y BiliBili envían la imagen y el sonido por separado. PipePipe los une al
final de la descarga, y ese paso necesita espacio.

1. Libera **almacenamiento interno**, al menos el doble del tamaño del vídeo, aunque
   los archivos vayan a una tarjeta SD: PipePipe los prepara primero en el
   almacenamiento interno.
2. Borra la descarga fallida de la lista y empiézala de nuevo.
3. Prueba otra calidad, por ejemplo 720p en lugar de 1080p.
4. En BiliBili, algunos vídeos fallan siempre en este paso. Míralos en la aplicación,
   o prueba otra calidad.

## La descarga no empieza, o la aplicación se cierra

1. Abre **Configuraciones > Descargar** y elige de nuevo las carpetas de vídeo y audio.
   Android puede retirar el acceso tras una actualización o un cambio de tarjeta SD.
2. Actualiza PipePipe, reinicia el teléfono y prueba con otro vídeo.
3. Si solo falla un vídeo, informa del problema con el informe de error.

Para una tarjeta SD, activa **Usar selector de carpetas del sistema (SAF)** en la
misma pantalla.

## El vídeo está en el idioma equivocado

Algunos vídeos de YouTube tienen varias pistas de sonido, creadas por una traducción
automática.

1. Elige tu idioma en **Configuraciones > Contenido > Idioma de audio preferido**. La opción
   "original" conserva el idioma del autor.
2. Si el archivo sigue en otro idioma, toca **Descargar > Audio**: la lista nombra
   cada pista, así que puedes elegir la correcta.

## No aparece la opción de solo audio

Con la sesión de YouTube iniciada, las descargas de solo audio no están disponibles.
Cierra la sesión en **Configuraciones > Cuenta > YouTube** y abre el vídeo de nuevo.

## La descarga se detiene al salir de casa

**Interrumpir en redes medidas**, en **Configuraciones > Descargar**, pausa las descargas
cuando dejas el Wi-Fi. Desactívalo para continuar con los datos móviles.

## Un directo terminado

Se puede descargar cuando YouTube ha publicado la grabación, lo que puede tardar un
poco. Actualiza PipePipe si la descarga se rechaza.

## Informar de un problema de descarga

```text
Servicio y dirección del vídeo:
Vídeo o audio, calidad y formato:
Destino: almacenamiento interno o tarjeta SD:
Espacio libre:
Cuándo falla (al principio, en medio, al final):
¿Se reproduce el mismo vídeo en la aplicación?
```

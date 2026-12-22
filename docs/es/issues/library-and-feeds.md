# Listas, historial y suscripciones

## "Novedades" no se actualiza

### Algunos canales no se cargan

1. Espera a que termine la actualización: el contador está en la notificación.
2. Actualiza una vez más. Un corte breve basta para saltarse algunos canales.
3. Si YouTube [limita tu red](./youtube-playback#youtube-limita-tu-red), el feed
   también se detiene.

### PipePipe se cierra durante la actualización

Actualizar cientos de canales necesita memoria, y Android cierra la aplicación cuando
el teléfono se queda sin ella. Ocurre sobre todo en teléfonos de 2 o 3 GB.

1. Actualiza PipePipe: las versiones recientes usan menos memoria.
2. Reinicia el teléfono y deja que PipePipe se abra por completo antes de actualizar.
3. Quédate en PipePipe hasta el final.
4. Activa el **modo rápido**, descrito abajo.

### Modo rápido o modo normal

El modo rápido solo existe para YouTube. Es **Configuraciones > Avanzado > Habilitar feed
RSS para YouTube**, desactivado por defecto.

| | Modo normal | Modo rápido |
| --- | --- | --- |
| Velocidad | Más lento | Mucho más rápido |
| Duración de los vídeos | Se muestra | No aparece |
| Shorts | No se cargan | Se cargan |
| Directos | No se cargan, salvo si lo pides | Se cargan, pero aparecen como vídeos normales |

Para ver los directos en el modo normal, activa **Buscar transmisiones en vivo al
actualizar el feed**, en la misma pantalla. La actualización tarda entonces el doble, y
YouTube puede bloquearte antes.

![Ajustes de Feed](/screenshots/pipepipe-feed-5.7.1-api36.png)

*En **Configuraciones > Feed**, **Umbral de actualización del feed** es el tiempo durante
el que un canal no se vuelve a comprobar.*

## Un canal no muestra ningún vídeo

1. Lee el mensaje de la parte inferior de la pantalla, si lo hay.
2. Cierra PipePipe por completo y abre el canal de nuevo. Este fallo suele ser
   pasajero.
3. Si solo aparecen unos pocos vídeos, puede que tus
   [filtros](./content-controls#un-canal-solo-muestra-unos-pocos-videos) oculten los
   demás.

## Falta una pestaña en un canal

Abre **Configuraciones > Apariencia > Pestañas del canal** y elige las que quieres mostrar:
Shorts, directos, listas, cursos y otras. **Cursos** aparece en los canales de
YouTube que los publican. Una pestaña solo se muestra si el canal tiene algo que poner
en ella.

## Suscripciones

- **Algunas desaparecieron tras una actualización.** Seguramente son de SoundCloud,
  Bandcamp, PeerTube o media.ccc.de. [Instala el plugin](/es/user-guide/plugins):
  siguen ahí.
- **La importación se detiene con errores.** Los canales de la lista ya no existen, o
  YouTube rechazó la petición. Los demás se importan. Importa el mismo archivo más
  tarde para los que faltan.
- **Bloquear un canal no cancela la suscripción.** Consulta
  [Filtros](./content-controls#bloquear-un-canal).

## Listas

PipePipe maneja dos tipos de listas:

- una **lista local** está guardada en tu dispositivo, y puedes modificarla;
- una **lista en línea** pertenece a su servicio; PipePipe solo la muestra.

**No existe la ordenación por fecha de subida.** YouTube solo dice "hace 1 año", así
que PipePipe no puede ordenar bien los vídeos antiguos. Puedes ordenar por el orden
original, la duración o el nombre; consulta
[Ordenar una lista](/es/user-guide/core-features#ordenar-una-lista).

**Una lista en línea está incompleta.** Desplázate hasta el final para cargar el resto,
o activa **Configuraciones > Avanzado > Cargar lista de reproducción completa**.

## Historial y posiciones

- **Un vídeo empieza siempre desde el principio.** Comprueba **Reanudar reproducción** en
  **Configuraciones > Historial y caché**, y que **Siempre empieza a reproducir desde el principio** está desactivado en **Configuraciones >
  Avanzado**.
- **No puedes marcar un canal entero como visto.** Esto no existe en PipePipe.
- **Para quitar muchas entradas,** abre el historial y luego el menú **⋮**: puedes
  filtrar por fecha, seleccionar varios elementos o borrarlo todo.

## Informar de un problema de la biblioteca

```text
Versión de PipePipe y dispositivo (con su memoria):
¿Lista local o en línea? Dirección del canal o de la lista:
Número de suscripciones:
Modo rápido activado o no:
Lo que ves, y el informe de error si lo hay:
```

No publiques tu lista completa de suscripciones.

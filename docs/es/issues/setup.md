# Configuración, actualizaciones y copias

## Actualiza primero

Muchos problemas informados ya están corregidos en una versión más reciente.
Compara la tuya con
[GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases),
actualiza, reinicia PipePipe y vuelve a probar.

<div class="screenshot-callout" role="img" aria-label="Ajustes de actualizaciones de PipePipe con las preversiones y la comprobación manual resaltadas">
  <img src="/screenshots/pipepipe-updates-5.5.0-api36.png" alt="Ajustes de actualizaciones de PipePipe en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="545" width="1056" height="190" rx="28" />
    <circle class="callout-number" cx="760" cy="545" r="42" /><text x="760" y="545">1</text>
    <rect class="callout-box" x="12" y="790" width="1056" height="175" rx="28" />
    <circle class="callout-number" cx="760" cy="790" r="42" /><text x="760" y="790">2</text>
  </svg>
</div>

***1** anuncia también las versiones de prueba. **2** busca una versión nueva en
ese momento.*

Si una issue dice "fixed in beta" o "fixed in the next version", instala
exactamente la versión que nombra. Haz antes una
[copia de seguridad](/es/user-guide/backup-and-restore) y vuelve a la versión
estable cuando incluya la corrección.

### No aparece la versión nueva

- Instalaste desde F-Droid o IzzyOnDroid: pueden publicar un poco más tarde que
  GitHub. Espera, o mira la fecha en GitHub Releases.
- Esperas una beta: activa **Configuraciones > Actualizaciones > Mostrar
  pre-lanzamientos**.
- PipePipe te avisa, pero no instala la actualización por su cuenta. Instálala
  desde la fuente que usaste la primera vez.

## Problemas de instalación

### "Aplicación no instalada" o "Se produjo un problema al analizar el paquete"

1. Comprueba tu versión de Android. PipePipe necesita **Android 7.0 o
   posterior**.
2. Comprueba que elegiste el archivo correcto: `arm64-v8a` para casi todos los
   teléfonos, `armeabi-v7a` para teléfonos muy antiguos y muchas cajas de TV. La
   [página de instalación](/es/user-guide/installation#que-archivo-descargar) te
   ayuda a elegir.
3. Descarga el archivo otra vez: una descarga interrumpida da el mismo mensaje.

### La actualización entra en conflicto con la aplicación instalada

Android solo acepta una actualización firmada con la misma clave que la
aplicación instalada, y rechaza una versión más antigua que la tuya. GitHub,
F-Droid e IzzyOnDroid publican PipePipe con la misma firma, así que puedes pasar
de uno a otro. Un archivo modificado por alguien se rechaza.

1. Compara los dos números de versión. F-Droid e IzzyOnDroid van a veces un poco
   por detrás de GitHub.
2. Descarga el archivo otra vez desde [una de las fuentes
   oficiales](/es/user-guide/installation#donde-conseguirlo).
3. ¿Se sigue rechazando? Puede que el PipePipe de tu teléfono no sea el oficial:
   [compara su firma](/es/user-guide/official-app#_4-la-firma).
4. En ese caso, [exporta tus datos](/es/user-guide/backup-and-restore) y comprueba
   que el archivo está ahí. Después desinstala la aplicación, instala el archivo
   oficial e importa tus datos.

::: warning Desinstalar lo borra todo
Las suscripciones, el historial y las listas desaparecen con la aplicación. No
desinstales nunca sin tener antes una exportación.
:::

### Dos aplicaciones parecidas después de la instalación

Instalaste PipePipe y la aplicación anterior sigue ahí, con otro nombre: era una copia.
Para Android son dos aplicaciones distintas, y una nunca actualiza a la otra. Consulta
[Instalaste una copia](/es/user-guide/official-app#instalaste-una-copia).

### PipePipe se cierra nada más abrirse

Actualiza PipePipe sin desinstalarlo. Si sigue cerrándose, informa del problema con el
informe de error.

## Problemas de importación

Una importación **reemplaza** tu historial, tus suscripciones y tus listas.
Exporta el estado actual antes de probar nada.

- **La importación de una copia de NewPipe falla o se cierra.** Haz una
  exportación nueva en NewPipe e importa esa. Un archivo que mezcla dos bases de
  datos no se puede reparar.
- **Faltan suscripciones.** Mira a qué servicio pertenecen: SoundCloud, Bandcamp,
  PeerTube y media.ccc.de necesitan un [plugin](/es/user-guide/plugins).
- **La copia programada falla.** Elige su carpeta de nuevo; consulta
  [Copia de seguridad y restauración](/es/user-guide/backup-and-restore#la-copia-de-seguridad-programada-fallo).

No hay sincronización entre dos dispositivos. Activa la copia programada, deja
que una aplicación como Syncthing copie la carpeta e importa el archivo en el
otro dispositivo cuando lo necesites.

## Qué informar

No adjuntes nunca una copia de seguridad a una issue pública: contiene tu
historial.

```text
Versión de PipePipe y procedencia:
Versión de Android y dispositivo:
Versión instalada antes:
Mensaje exacto:
Qué hiciste justo antes:
```

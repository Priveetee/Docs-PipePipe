# Copia de seguridad y restauración

PipePipe guarda todo en tu dispositivo: suscripciones, historial, listas,
posiciones de reproducción y ajustes. No existe una cuenta PipePipe desde la que
recuperarlos, así que una copia de seguridad es tu única copia. Haz una antes de
restablecer la aplicación, cambiar de teléfono o probar una versión preliminar.

<div class="screenshot-callout" role="img" aria-label="Pantalla de copia de seguridad con la importación, la exportación y la copia programada resaltadas">
  <img src="/screenshots/pipepipe-backup-5.6.2-api36.png" alt="Ajustes de copia de seguridad de PipePipe en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="322" width="1056" height="186" rx="28" />
    <circle class="callout-number" cx="900" cy="322" r="42" /><text x="900" y="322">1</text>
    <rect class="callout-box" x="12" y="566" width="1056" height="140" rx="28" />
    <circle class="callout-number" cx="900" cy="566" r="42" /><text x="900" y="566">2</text>
    <rect class="callout-box" x="12" y="766" width="1056" height="186" rx="28" />
    <circle class="callout-number" cx="900" cy="766" r="42" /><text x="900" y="766">3</text>
  </svg>
</div>

***1** restaura una copia y reemplaza lo que contiene la aplicación. **2** crea
una. **3** crea una con regularidad, sin que tengas que pensar en ello.*

## Hacer una copia de seguridad

1. Abre **Configuraciones > Respaldar**.
2. Toca **Exportar base de datos**.
3. Elige una carpeta que puedas encontrar de nuevo y guarda el archivo.
4. Si la copia es importante para ti, copia el archivo en otro dispositivo.

::: warning Una copia es privada
Contiene lo que has visto y los canales que sigues. No la adjuntes a una issue
pública ni la envíes a alguien en quien no confíes.
:::

## Hacer copias automáticas

1. Abre **Configuraciones > Respaldar** y activa **Copia de seguridad programada**.
2. Android pide una carpeta. Elige una dentro de **Documentos**, por ejemplo, y
   confirma el acceso.
3. Toca **Intervalo de la copia de seguridad programada** para elegir la
   frecuencia: cada 12 horas, cada día (predeterminado), cada 3 días o cada 7
   días.

![Copia programada activada, con su carpeta y su intervalo](/screenshots/pipepipe-backup-scheduled-5.6.2-api36.png)

La primera copia se escribe enseguida; comprueba que el archivo está ahí. Su
nombre empieza por `PipePipeData-auto-`, seguido de la fecha y la hora. PipePipe
espera cuando la batería está baja.

Las copias antiguas nunca se borran. Abre la carpeta de vez en cuando y elimina
las que ya no necesites.

Para guardar las copias en un segundo dispositivo, deja que una aplicación de
sincronización de archivos como Syncthing vigile esa carpeta. PipePipe no tiene
sincronización propia.

### "La copia de seguridad programada falló"

PipePipe ya no puede escribir en la carpeta: se borró, se renombró o Android
retiró el acceso. Abre **Configuraciones > Respaldar > Carpeta de la copia de seguridad
programada** y elige la carpeta de nuevo.

## Restaurar una copia de seguridad

1. Exporta primero el estado actual. La importación **reemplaza** tu historial,
   tus suscripciones y tus listas; no se suma a ellos.
2. Abre **Configuraciones > Respaldar > Importar base de datos**.
3. Elige el archivo. PipePipe pregunta después si también debe importar los
   ajustes.
4. Reinicia PipePipe si te lo pide y comprueba algunas suscripciones y una lista.

Si falla la importación de una copia de NewPipe, haz una exportación nueva en
NewPipe y usa ese archivo.

## Solo tus ajustes

Al final de la misma pantalla, tres entradas tratan únicamente de los ajustes. Tu
historial y tus suscripciones no se tocan.

- **Importar ajustes** reemplaza tus ajustes por los de un archivo.
- **Exportar ajustes** los guarda en un archivo.
- **Restablecer ajustes** devuelve cada ajuste a su valor predeterminado.

![Secciones Suscripciones y Ajustes de la pantalla de copia de seguridad](/screenshots/pipepipe-backup-end-5.6.2-api36.png)

## Pasar a otra aplicación

Otra aplicación no sabe leer una base de datos de PipePipe. Llévate tus
suscripciones:

1. Abre **Configuraciones > Respaldar > Exportar suscripciones** y guarda el archivo
   JSON.
2. Comprueba en la otra aplicación que puede importar suscripciones desde un
   archivo así.
3. Conserva la exportación completa de PipePipe como copia de recuperación hasta
   que todo esté en su sitio.

¿Dejas una aplicación que copia PipePipe? Los pasos están en
[Instalaste una copia](./official-app#instalaste-una-copia).

**Borrar suscripciones**, justo debajo, elimina todos los
canales que sigues. No se puede deshacer; exporta primero.

¿Algo salió mal durante una importación? Consulta [Configuración, actualizaciones
y copias](/es/issues/setup#problemas-de-importacion).

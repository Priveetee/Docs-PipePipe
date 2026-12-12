# Ajustes de Comportamiento

Esta página cubre lo que ocurre cuando abres contenido, cambias de aplicación o
llegas al final de un vídeo. La mayoría de estos controles están en **Configuraciones >
Reproductor**; los demás están en **Configuraciones > Avanzado** o **Configuraciones >
Configuración de gestos**, y cada sección da la ruta exacta.

::: info Dónde encontrar estos ajustes
La agrupación puede cambiar; usa la búsqueda de ajustes si una etiqueta no está
donde indica esta guía.
:::

### Acción preferida de abrir

**Ruta:** Configuraciones > Reproductor > Acción preferida de abrir

Define la acción usada **cuando PipePipe recibe un enlace de vídeo desde otra aplicación Android** (navegador, mensajería, hoja de compartir, etc.). No cambia el comportamiento habitual al tocar un vídeo dentro de PipePipe: los toques internos siguen abriendo la ficha o el reproductor principal.

- **Opciones:** Mostrar información, Reproductor de vídeo, Reproductor en segundo plano, Reproductor emergente, Descargar, Agregar a la lista de reproducción, Preguntar siempre.
- **Por defecto:** Preguntar siempre

Si parece que se ignora, pruébalo con un enlace compartido desde otra aplicación e indica cuál era. Un toque normal dentro de PipePipe no es un fallo de este ajuste: queda fuera de su alcance.

![Ajustes de reproductor PipePipe en Android 16](/screenshots/pipepipe-player-5.5.0-api36.png)

*Captura de referencia: Android 16/API 36. Tus ajustes y la apariencia de Android pueden variar.*

::: tip Mi Preferencia
Yo lo configuro en **Reproductor de vídeo** para empezar a ver el contenido de inmediato sin pasos adicionales.
:::

### Minimizar al cambiar de aplicación

**Ruta:** Configuraciones > Reproductor > Minimizar al cambiar de aplicación

Determina qué le ocurre al vídeo cuando cambias a otra aplicación desde el reproductor principal.

- **Opciones:** Ninguno, Minimizar al reproductor en segundo plano, Minimizar al reproductor emergente.
- **Por defecto:** Minimizar al reproductor en segundo plano

Solo afecta a salir del reproductor principal hacia otra aplicación. Es independiente de la acción de apertura de enlaces externos de arriba. Si al volver a PipePipe un stream se reinicia o vuelve a cargar, descríbelo como un problema de vuelta a la aplicación o del ciclo de vida del reproductor e indica el modo de reproducción.

::: tip Mi Preferencia
**Minimizar al reproductor en segundo plano** es perfecto para escuchar contenido mientras haces otras cosas en el teléfono.
:::

### Iniciar reproductor principal en pantalla completa

**Ruta:** Configuraciones > Avanzado > Iniciar reproductor principal en pantalla completa

Abre los vídeos directamente en pantalla completa en lugar del minirreproductor,
cuando el giro automático de Android está bloqueado. Puedes volver al
minirreproductor saliendo de pantalla completa.

- **Por defecto:** Desactivado

### Deslizar hacia abajo para minimizar

**Ruta:** Configuraciones > Configuración de gestos > Deslizar hacia abajo para minimizar

Elige si deslizar hacia abajo reduce el reproductor al minirreproductor: gesto
desactivado, solo fuera de pantalla completa, o también en pantalla completa.
Consulta [Gestos de reproducción](./playback-gestures#deslizar-hacia-abajo-para-minimizar).

### Reproducción automática

**Ruta:** Configuraciones > Reproductor > Reproducción automática

Decide si un vídeo empieza a reproducirse solo cuando lo abres.

- **Opciones:** Siempre, Solo en Wi-Fi, Nunca.
- **Por defecto:** Solo en Wi-Fi

**Solo en Wi-Fi** significa en una red que no se factura por consumo: con datos
móviles, el vídeo espera a que toques reproducir.

::: tip Mi Preferencia
**Siempre** es genial para escuchar listas de música sin interrupciones.
:::

### Auto-encolar la siguiente transmisión

**Ruta:** Configuraciones > Reproductor > Auto-encolar la siguiente transmisión

Cuando se llega al final de la cola (y no está en repetición), PipePipe añade un
vídeo relacionado para que la reproducción continúe.

- **Por defecto:** Desactivado

### No poner en cola automáticamente vídeos largos

**Ruta:** Configuraciones > Reproductor > No poner en cola automáticamente vídeos largos

Solo deja que la cola automática añada vídeos de menos de 6 minutos.

- **Por defecto:** Activado

### Modo reproductor de música

**Ruta:** Configuraciones > Reproductor > Modo reproductor de música

Reproduce el contenido en el reproductor en segundo plano automáticamente al
tocar un elemento de una lista de reproducción local.

- **Por defecto:** Desactivado

### Orden aleatorio

**Ruta:** Configuraciones > Reproductor > Orden aleatorio

Mezcla tus listas de reproducción locales cuando las reproduces en segundo
plano. Solo está disponible si el **Modo reproductor de música** está activado.

- **Por defecto:** Desactivado

### Confirmación de salida de la aplicación

**Ruta:** Configuraciones > Avanzado > Confirmación de salida de la aplicación

Hay que pulsar Atrás dos veces para salir de la aplicación, así una pulsación
accidental no la cierra.

- **Por defecto:** Activado

### Cargar lista de reproducción completa

**Ruta:** Configuraciones > Avanzado > Cargar lista de reproducción completa

Carga todos los elementos de una lista de una vez al abrirla, en lugar de
cargarlos a medida que te desplazas.

- **Por defecto:** Desactivado

### Tirar para actualizar y deslizamiento a la derecha en listas locales

Los dos ajustes pasaron a **Configuraciones > Configuración de gestos**: consulta
[Tirar para actualizar](./playback-gestures#tirar-para-actualizar) y
[Acción de deslizamiento hacia la derecha en listas de reproducción locales](./playback-gestures#accion-de-deslizamiento-hacia-la-derecha-en-listas-de-reproduccion-locales).

::: tip Mi Preferencia
**Eliminar** como acción de deslizamiento a la derecha es una forma rápida y eficiente de gestionar y limpiar mis listas de reproducción.
:::

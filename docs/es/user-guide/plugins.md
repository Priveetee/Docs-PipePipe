# Plugins

PipePipe incluye YouTube, BiliBili y NicoNico. Los demás servicios son plugins:
pequeños añadidos que instalas desde la propia aplicación.

**SoundCloud, Bandcamp, PeerTube y media.ccc.de son plugins.** Si uno de ellos
desapareció de tu aplicación tras una actualización, instala su plugin y volverá,
con tus suscripciones y tu historial.

## Instalar un plugin

1. Abre **Configuraciones > Plugins** y activa **Permitir plugins**.
2. Lee el aviso y toca **Habilitar**.
3. En **Disponibles**, toca el servicio que quieras y luego **Instalar**.
4. Toca **Reiniciar** cuando PipePipe lo ofrezca. El plugin solo funciona después.

<div class="screenshot-callout" role="img" aria-label="Ajustes de Plugins con el permiso y la lista de plugins disponibles resaltados">
  <img src="/screenshots/pipepipe-plugins-5.6.2-api36.png" alt="Ajustes de Plugins en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="322" width="1056" height="236" rx="28" />
    <circle class="callout-number" cx="900" cy="322" r="42" /><text x="900" y="322">1</text>
    <rect class="callout-box" x="12" y="1150" width="1056" height="1140" rx="28" />
    <circle class="callout-number" cx="900" cy="1150" r="42" /><text x="900" y="1150">2</text>
  </svg>
</div>

***1** permite los plugins. **2** muestra los que puedes instalar.*

Abre después el menú lateral (**☰**) y toca el nombre del servicio actual, arriba:
el servicio nuevo está en la lista.

<div class="screenshot-callout" role="img" aria-label="Lista de servicios en el menú lateral, con la instancia PeerTube resaltada">
  <img src="/screenshots/pipepipe-services-5.6.2-api36.png" alt="Menú lateral con YouTube, BiliBili, NicoNico y una instancia PeerTube">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="935" width="745" height="120" rx="28" />
    <circle class="callout-number" cx="697" cy="935" r="42" /><text x="697" y="935">1</text>
  </svg>
</div>

***1** es un plugin PeerTube, que aparece con el nombre de su sitio.*

Si tus suscripciones o tus listas necesitan un plugin que falta, PipePipe lo
ofrece al iniciarse (**Plugins necesarios**).

::: warning Instala solo lo que te inspire confianza
Un plugin tiene el mismo acceso que PipePipe, incluidas tus sesiones. Los plugins
que aparecen al principio son del proyecto PipePipe. Los que añades desde otro
repositorio no están revisados por PipePipe.
:::

## Abrir un enlace de un servicio con plugin

Un enlace de SoundCloud o PeerTube no abre PipePipe directamente desde tu
navegador. Usa **Compartir** y elige PipePipe.

## Usar otro sitio PeerTube

PeerTube está formado por muchos sitios independientes, llamados instancias. El
plugin empieza con uno. Para añadir el tuyo:

1. Abre **Configuraciones > Contenido > Instancias de PeerTube**. La entrada aparece
   cuando el plugin está instalado.
2. Toca el botón de añadir y escribe la dirección del sitio, que debe empezar por
   `https://`.
3. En el menú lateral, la pequeña flecha junto al sitio PeerTube permite pasar de
   uno a otro.

## Añadir más plugins

En **Repositorios**, al final de la pantalla Plugins:

- **Añadir awesome-pipepipe-plugins** añade una lista mantenida por la comunidad;
- **Añadir repositorio** acepta la dirección de cualquier otro repositorio, si
  empieza por `https://`.

Un repositorio solo rellena la lista **Disponibles**. No se instala nada hasta que
lo tocas. Los plugins marcados como contenido para adultos siguen ocultos salvo
que actives **Mostrar plugins NSFW**.

## Actualizar o quitar un plugin

Abre **Configuraciones > Plugins** y toca el plugin en **Instalados**. **Actualizar**
aparece cuando hay una versión nueva; **Desinstalar** lo quita y conserva tus
suscripciones y tu historial de ese servicio. Reinicia PipePipe después.

## Si algo va mal

| Lo que ves | Qué hacer |
| --- | --- |
| El plugin está instalado, pero el servicio no está en el menú | Reinicia PipePipe por completo. |
| **Requiere una versión más reciente de PipePipe** | Actualiza PipePipe e instala el plugin. |
| El plugin está firmado con otra clave | Su editor cambió. Si confías en el nuevo, desinstala el plugin y vuelve a instalarlo. |
| Los responsables del repositorio retiraron el plugin | Desinstálalo. |
| PipePipe se cierra al cambiar de servicio, o la lista de servicios es incorrecta | Actualiza los plugins y PipePipe y reinicia. Si continúa, desinstala el último plugin que añadiste. |
| Algunas pistas de SoundCloud no se reproducen nunca | SoundCloud las protege (DRM). PipePipe no puede reproducirlas; las demás funcionan. |

Si el problema afecta a un solo plugin, informa a su autor: la pantalla de error
ofrece **Reportar al autor del plugin**. Para los cuatro servicios de arriba, informa a PipePipe.

¿Quieres escribir un plugin? Consulta [Plugins](/es/extractor/plugins) en la
documentación del extractor.

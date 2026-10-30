# Configuración, actualizaciones y copias

## Actualiza antes de diagnosticar

Compara la versión instalada con [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases). Los catálogos pueden retrasarse. Usa versiones estables normalmente; prueba una preliminar solo para una corrección identificada y si puedes informar el resultado.

Si una issue menciona una versión preliminar, comprueba su fecha y sus notas en
la página de releases antes de instalarla; puede ser anterior a la última
versión estable.

La comprobación integrada de actualizaciones es un mecanismo de aviso: indica que hay una versión disponible, no sustituye silenciosamente el APK instalado. En **Ajustes → Actualizaciones**, comprueba la búsqueda de actualizaciones y **Mostrar pre-lanzamientos** antes de informar que no aparece una beta esperada.

<div class="screenshot-callout" role="img" aria-label="Ajustes de actualizaciones PipePipe con preliminares y comprobación manual resaltados">
  <img src="/screenshots/pipepipe-updates-5.5.0-api36.png" alt="Ajustes de actualizaciones PipePipe en Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="545" width="1056" height="190" rx="28" />
    <circle class="callout-number" cx="760" cy="545" r="42" /><text x="760" y="545">1</text>
    <rect class="callout-box" x="12" y="790" width="1056" height="175" rx="28" />
    <circle class="callout-number" cx="760" cy="790" r="42" /><text x="760" y="790">2</text>
  </svg>
</div>

*Captura de referencia: Android 16/API 36. **1** activa las preversiones; **2** inicia la comprobación manual. La app solo avisa, no instala el APK por su cuenta.*

::: tip
Cuando una issue diga «corregido en beta» o «en la próxima versión», instala exactamente esa compilación, reinicia PipePipe y vuelve a probar una vez antes de abrir un duplicado.
:::

## Instalación

PipePipe requiere Android 6.0 / API 23 o posterior. Para un fallo de instalación, anota Android, ABI, fuente del APK y mensaje exacto.

No deduzcas la arquitectura de CPU solo por el modelo del teléfono. El proyecto publica `armeabi-v7a`, `arm64-v8a`, `x86` y `x86_64`; un mensaje de paquete incompatible, firma o ABI aporta evidencia útil. Indica si la compilación viene de GitHub Releases, Obtainium, F-Droid/IzzyOnDroid u otra fuente: un catálogo puede publicar después del upstream.

Si Android rechaza una actualización con PipePipe ya instalado, conserva el mensaje exacto. Un conflicto de clave de firma normalmente no se arregla instalando encima: exporta primero los datos locales y desinstala solo si entiendes el riesgo de pérdida de datos.

## Exportación, importación y migración

Crea una exportación antes de importar, migrar o probar una preliminar. La importación puede reemplazar historial, suscripciones, listas y ajustes; no es una combinación inocua que se pueda deshacer fácilmente.

1. Exporta desde la instalación origen y guarda una copia intacta fuera del dispositivo si es posible.
2. Anota versiones origen/destino y formato elegido.
3. Importa una sola vez; evita reintentos repetidos después de cambiar listas locales.
4. Comprueba una muestra: suscripciones, listas locales, historial/posiciones y ajustes.

## Importación interrumpida

Indica formato, versiones origen/destino, paso, número aproximado de elementos e interrupción. Di también si se revocó el acceso al almacenamiento. Para una suscripción ausente, aporta la URL pública del canal en vez del archivo completo e indica si los datos eran locales o de un servicio.

Nunca adjuntes una copia privada a una issue pública.

## Plantilla de informe

```text
Versión y fuente de PipePipe:
Versión de Android / ABI del dispositivo:
Instalación anterior y versión:
Ajustes de actualización (incluidas preliminares):
Error exacto de instalador o importación:
Esperaba / ocurrió:
Formato y tamaño aproximado de la copia (sin adjuntarla):
```

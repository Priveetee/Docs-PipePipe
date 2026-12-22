# Informar un problema

Un buen informe permite al mantenedor ver el problema en otro teléfono. Bastan cinco
minutos.

## Antes de escribir

1. Comprueba que tienes el PipePipe oficial, cuyo nombre de paquete es
   `InfinityLoop1309.NewPipeEnhanced`. El proyecto no puede arreglar las
   [copias publicadas con otro nombre](/es/user-guide/official-app): sus problemas van a
   su propio editor.
2. Actualiza PipePipe y prueba de nuevo.
3. Mira la [lista de solución de problemas](./): puede que tu mensaje ya tenga respuesta.
4. Busca en las [issues](https://github.com/InfinityLoop1308/PipePipe/issues), abiertas y
   cerradas, con las palabras exactas del mensaje. Si es el mismo problema, añade allí tu
   información.

Un problema que solo afecta a un plugin va al autor de ese plugin; consulta
[Plugins](/es/user-guide/plugins#si-algo-va-mal).

## Adjunta el informe de error

Cuando algo falla, PipePipe suele mostrar un botón **Reportar**. Tócalo antes de volver a
intentarlo. La página siguiente contiene la versión, el servicio, la dirección del vídeo, el
endpoint y los detalles del error.

<div class="screenshot-callout" role="img" aria-label="Informe de error de PipePipe con el icono de compartir y la línea Package resaltados">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="Informe de error generado por PipePipe">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="940" y="140" width="135" height="145" rx="24" />
    <circle class="callout-number" cx="890" cy="212" r="42" /><text x="890" y="212">1</text>
    <rect class="callout-box thin" x="26" y="1159" width="1028" height="54" rx="16" />
    <circle class="callout-number" cx="980" cy="1095" r="42" /><text x="980" y="1095">2</text>
  </svg>
</div>

***1** copia o envía el informe. **2** debe empezar por `InfinityLoop1309.NewPipeEnhanced`;
con otro nombre, tienes una [copia](/es/user-guide/official-app).*

Léela antes de publicarla y quita lo que sea privado: una dirección que no quieras
compartir, un nombre de cuenta, una dirección IP. No publiques nunca una cookie, una
contraseña ni una copia de seguridad.

### No aparece el botón Reportar

PipePipe lo oculta cuando ya conoce la causa: no hay red, un vídeo privado o de pago, un
inicio de sesión pendiente. Sigue primero el mensaje de la pantalla. Si alguien te pide el
informe de todos modos:

1. Ve al final de **Configuraciones > Avanzado** y activa **Permitir informar de todos los
   errores desde el panel de errores**.
2. Abre el vídeo otra vez. El botón aparece ahora en cada error.

<div class="screenshot-callout" role="img" aria-label="Final de los ajustes avanzados con la opción de informar de todos los errores resaltada">
  <img src="/screenshots/pipepipe-advanced-errors-5.7.1-api36.png" alt="Sección Errors de los ajustes avanzados de PipePipe">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="2160" width="1056" height="150" rx="28" />
    <circle class="callout-number" cx="860" cy="2160" r="42" /><text x="860" y="2160">1</text>
  </svg>
</div>

## Escribe los pasos

Escribe lo que haces, una acción por línea, para que otra persona pueda repetirlo.

- Claro: "Abrir este vídeo, pasar a pantalla completa, girar el teléfono, pulsar Atrás."
- No claro: "La pantalla completa está rota desde la actualización."

Di si ocurre cada vez y qué has probado ya.

## Un informe para copiar

El proyecto trabaja en inglés. Si puedes, escribe en ese idioma, aunque sea de forma
sencilla.

```text
Versión de PipePipe y procedencia:
Versión de Android y dispositivo:
Dirección del vídeo, o búsqueda exacta:
Con sesión o sin ella, con VPN o sin ella:

Pasos:
1.
2.
3.

Lo que debería ocurrir:
Lo que ocurre:
Informe de error:
```

## Un problema por informe

Dos problemas necesitan dos informes, aunque empezaran con la misma actualización. Elige
**bug report** cuando algo no funciona, y **feature request** solo para algo nuevo.

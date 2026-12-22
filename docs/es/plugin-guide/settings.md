# Ajustes, cuentas y errores

Antes de añadir un ajuste, escribe qué cambia cuando se activa. «Mostrar festivales en lo último» cambia una consulta al sitio y su lugar es el plugin. «Preferir 720p» suele ser una decisión que el [reproductor ya puede tomar](./playback#which-qualities-should-i-expose).

## ¿Qué puede mostrar la app? {#what-can-the-app-display}

PipePipe construye la página de ajustes a partir de `plugin.json`. Da a cada opción un valor guardado estable y un título fácil de reconocer. Así, cambiar un título no altera la opción guardada.

| Preferencia del sitio | Tipo de ajuste | Ejemplo |
| --- | --- | --- |
| Incluir grabaciones de festivales | `boolean` | Desactivado por defecto |
| Región del catálogo | `select` | Uno de los códigos de región del sitio |
| Tipos de lanzamiento | `multiselect` | Álbumes y sencillos, pero no avances |
| Dirección de catálogo personalizada | `string` | Una URL que admite el sitio |

El valor por defecto de un `select` es uno de los valores permitidos; el de un `multiselect` es una lista de valores permitidos. Léelos con `getString` y `getStringSet`. El manifiesto aporta los valores por defecto, así que `getString(key)` no necesita una segunda copia en Java. Si una versión posterior quita una opción, PipePipe ignora ese valor guardado.

Una dirección personalizada sirve para un solo punto de acceso. En un servicio como PeerTube, donde se cambia entre varios servidores, mira `ServiceInstances`. La app aporta el selector y el servicio gestiona su lista de instancias. Cambia de sitio y vuelve a abrir un elemento guardado del primero: debe seguir abriéndose en su sitio original.

Para la imagen, da un icono cuadrado, transparente y de un solo color que se siga leyendo al teñirlo. El tema puede definir colores primarios claro y oscuro. El modo negro usa el oscuro.

## ¿Qué funciones necesitan una cuenta? {#which-features-need-an-account}

Si el catálogo o la reproducción no sirven sin cuenta, haz que iniciar sesión sea el primer paso. Un archivo solo para miembros puede exigir la sesión en todo el servicio. Un archivo público puede no necesitar cuentas en absoluto. En un catálogo mixto, explica qué grabaciones o acciones la requieren.

Declara `login` en `plugin.json` para tener la pantalla de cuenta. PipePipe admite el inicio de sesión web para cuentas con cookies y la introducción manual de un token. Si el servicio solo necesita un modo de cuenta, no pongas `login.functions`. Declara opciones separadas solo si hay un motivo para usar la cuenta en una función y no en otra.

**PipePipe actualiza el servicio automáticamente** al iniciar y cuando cambian los ajustes de la cuenta, incluido el cierre de sesión. Un plugin que lee el estado de la cuenta del servicio en cada petición no necesita escuchar los cambios. Si el plugin crea un cliente de API aparte que copia esos valores una sola vez, solo hay que refrescar esa copia. La [actualización de la cuenta en la app](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/plugin/PluginManager.kt) actúa sobre el servicio, no sobre los objetos privados que crea el plugin.

## ¿Qué debe decir un fallo? {#what-should-a-failure-mean}

Quien abre un concierto solo para suscriptores necesita saber si iniciar sesión serviría de algo. Un error de análisis genérico hace que una restricción normal parezca un plugin roto. Elige el motivo más concreto que dé realmente el sitio.

| Qué ha pasado | Señal |
| --- | --- |
| El sitio exige iniciar sesión de forma explícita | `NeedLoginException` |
| El elemento es privado, de pago, o está limitado por edad o región | El subtipo correspondiente de `AccessRestrictedException`, como `PaidContentException` |
| La grabación se eliminó | `ContentNotAvailableException` |
| El directo no ha empezado | `LiveNotStartException` |
| El sitio devolvió otra estructura y no se pueden leer datos necesarios | `ParsingException`, con la operación fallida y su causa |
| Falta un campo opcional | El valor vacío documentado para ese campo; el resto del elemento sigue siendo utilizable |

Capturar `ParsingException` no cubre las restricciones ni el contenido no disponible. Que falte WebView es un problema del dispositivo. Separa estos casos al decidir si otro intento puede ayudar. La jerarquía completa está en [Errores y excepciones](/es/extractor/errors).

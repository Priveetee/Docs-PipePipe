# Errores y excepciones

Los fallos de extracción son excepciones comprobadas (checked). Todo lo que sigue deriva de `ExtractionException` (que extiende `Exception`), así que el compilador obliga a quien llama a manejarlas, y el propio tipo lleva consigo el significado.

## La jerarquía

```
ExtractionException
├─ ParsingException
├─ AccessRestrictedException
│  ├─ NeedLoginException
│  ├─ AgeRestrictedContentException
│  ├─ GeographicRestrictionException
│  ├─ PrivateContentException
│  └─ PaidContentException
│     ├─ SoundCloudGoPlusContentException
│     └─ YoutubeMusicPremiumContentException
├─ ContentNotAvailableException
│  ├─ AccountTerminatedException            (lleva un Reason)
│  ├─ LiveNotStartException
│  └─ VideoNotReleaseException
├─ AntiBotException                         (lleva el id del servicio y la url bloqueada)
│  ├─ AntiBotLoginRequiredException
│  └─ ReCaptchaException                    (lleva la url del desafío)
└─ EnvironmentException
   └─ WebViewUnavailableException
```

Las ramas son hermanas: un `catch` de `ParsingException` no captura ni una restricción ni un contenido ausente. SABR tiene su propia rama, `SabrProtocolException`, descrita en la [visión general de SABR](./sabr).

## Qué lanzar y cuándo

- **`ParsingException`**: la página cargó pero falta un campo o tiene una forma incorrecta. Envuelve en ella los fallos de IO y de JSON.
- **`AccessRestrictedException`** y sus subclases: el contenido existe, pero esta persona no puede verlo. La subclase dice por qué, y la app la asocia a un mensaje concreto:
  - `NeedLoginException`, `AgeRestrictedContentException`, `GeographicRestrictionException`, `PrivateContentException`, y `PaidContentException` con sus casos propios de un servicio (`SoundCloudGoPlusContentException`, `YoutubeMusicPremiumContentException`).
- **`ContentNotAvailableException`** y sus subclases: el servicio dice que no hay nada que reproducir, no es solo una petición fallida. Usa `AccountTerminatedException` (con un `Reason`) para una cuenta cerrada, y `LiveNotStartException` / `VideoNotReleaseException` para un directo que aún no ha empezado y un estreno.
- **`AntiBotException`** y sus subclases: el servicio rechazó la petición como tráfico automatizado. Pasa el id del servicio y la `url` bloqueada cuando los conozcas; la app los usa para nombrar el sitio. El tipo le dice a la app qué puede ayudar:
  - `AntiBotException` en sí: nada en la app lo arregla de forma fiable, hay que esperar o cambiar de red;
  - `AntiBotLoginRequiredException`: iniciar sesión permite pasar ("Sign in to confirm you're not a bot");
  - `ReCaptchaException`: un captcha o una página de Cloudflare se puede resolver, en `getChallengeUrl()`.
- **`EnvironmentException`**: falta algo en el dispositivo, no en el sitio. Su subclase `WebViewUnavailableException` significa que la app no pudo crear un WebView, así que una extracción de YouTube se detiene antes de cualquier petición.

Un enlace que tu servicio no maneja es una `ParsingException` del link handler. Un campo simplemente ausente no es un error: devuelve su valor vacío documentado.

## Sitios reales donde se lanzan

`YoutubeStreamExtractor` inspecciona el motivo de error del player y lanza la excepción correcta:

```java
if (message.contains("private"))      throw new PrivateContentException("This video is private");
if (reason.contains("Premieres in"))  throw new VideoNotReleaseException(reason);
```

`SoundcloudStreamExtractor`, en el plugin de SoundCloud, convierte una política `"SNIP"` en `SoundCloudGoPlusContentException`, que sigue en el extractor. Cuando no se puede leer ninguna de las fuentes reproducibles, [`StreamInfo.getInfo`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/3f0e7424adbfa2656668c7055dcbfe7aa81f1b27/extractor/src/main/java/org/schabi/newpipe/extractor/stream/StreamInfo.java#L245-L266) vuelve a lanzar el primer fallo tal cual, así que el motivo que das llega a la app (consulta [Flujo de extracción](./extraction-flow)).

## Qué hace la app con un error

[`ErrorResolver.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/994c63ddd3596e713557ba0db6caec796c705f24/app/src/main/java/org/schabi/newpipe/error/ErrorResolver.kt) convierte el tipo en un mensaje y decide si tiene sentido reintentar:

| Tipo | Qué hace la app |
| --- | --- |
| `ContentNotAvailableException`, `PrivateContentException` | Dice que el contenido no está disponible o es privado, sin ofrecer reintentar. |
| Cualquier otra `AccessRestrictedException` | Nombra la restricción y permite reintentar. Para el inicio de sesión, el contenido de pago y el límite de edad, también ofrece iniciar sesión si el servicio tiene una pantalla de cuenta. |
| `WebViewUnavailableException` | Explica el problema de WebView, y solo reintenta por sí misma si puede desaparecer. |
| Un fallo de red | Dice que la red ha fallado, y puede reintentar por sí misma. |
| `ParsingException` y el resto | Muestra un error de análisis que se puede reportar y reintentar. |

## Qué hace la app con un bloqueo antibots

Un error antibots llega a menudo envuelto en otra excepción. [`AntiBotHints.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/AntiBotHints.kt) recorre las causas, encuentra la `AntiBotException` y elige el mensaje: esperar, iniciar sesión o resolver el captcha. Cuando se resuelve un desafío, [`ChallengeCookies.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/ChallengeCookies.kt) guarda sus cookies por dominio, y solo las devuelve a ese dominio.

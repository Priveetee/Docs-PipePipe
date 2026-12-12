# Errores y excepciones

Los fallos de extracción son excepciones comprobadas (checked). Todo lo que sigue deriva de `ExtractionException` (que extiende `Exception`), así que el compilador obliga a quien llama a manejarlas, y el propio tipo lleva consigo el significado.

## La jerarquía

```
ExtractionException
├─ ParsingException
│  ├─ ContentNotAvailableException
│  │  ├─ GeographicRestrictionException
│  │  ├─ AgeRestrictedContentException
│  │  ├─ PaidContentException
│  │  ├─ PrivateContentException
│  │  ├─ SoundCloudGoPlusContentException
│  │  ├─ YoutubeMusicPremiumContentException
│  │  ├─ AccountTerminatedException        (lleva un Reason)
│  │  ├─ LiveNotStartException
│  │  └─ VideoNotReleaseException
│  ├─ ContentNotSupportedException
│  ├─ FoundAdException
│  └─ NeedLoginException
├─ AntiBotException                         (lleva el id del servicio y la url bloqueada)
│  ├─ AntiBotLoginRequiredException
│  └─ ReCaptchaException                    (lleva la url del desafío)
└─ WebViewUnavailableException
```

## Qué lanzar y cuándo

- **`ParsingException`**: la página cargó pero falta un campo o tiene una forma incorrecta. Envuelve en ella los fallos de IO y de JSON.
- **`ContentNotAvailableException`** y sus subclases: el contenido existe pero este cliente no puede tenerlo. La subclase dice por qué, y la app la mapea a un mensaje concreto:
  - `GeographicRestrictionException`, `AgeRestrictedContentException`, `PaidContentException`, `PrivateContentException`, `AccountTerminatedException` (con un `Reason`), `LiveNotStartException` / `VideoNotReleaseException` para lo que aún no está en directo y los estrenos, además de las específicas de cada servicio (`SoundCloudGoPlusContentException`, `YoutubeMusicPremiumContentException`).
- **`ContentNotSupportedException`**: el extractor no maneja este tipo de contenido, por ejemplo un channel sin pestañas soportadas.
- **`FoundAdException`**: el enlace es una URL de anuncio; se lanza directamente desde el link handler.
- **`AntiBotException`** y sus subclases: el servicio rechazó la petición como tráfico automatizado. Pasa el id del servicio y la `url` bloqueada cuando los conozcas; la app los usa para nombrar el sitio. El tipo le dice a la app qué puede ayudar:
  - `AntiBotException` en sí: nada en la app lo arregla de forma fiable, hay que esperar o cambiar de red;
  - `AntiBotLoginRequiredException`: iniciar sesión permite pasar ("Sign in to confirm you're not a bot");
  - `ReCaptchaException`: un captcha o una página de Cloudflare se puede resolver, en `getChallengeUrl()`.
- **`WebViewUnavailableException`**: la app no pudo crear un WebView, así que una extracción de YouTube se detiene antes de cualquier petición.

## Sitios reales donde se lanzan

`YoutubeStreamExtractor` inspecciona el motivo de error del player y lanza la excepción correcta:

```java
if (message.contains("private"))      throw new PrivateContentException("This video is private");
if (reason.contains("Premieres in"))  throw new VideoNotReleaseException(reason);
```

`SoundcloudStreamExtractor`, en el plugin de SoundCloud, convierte una política `"SNIP"` en `SoundCloudGoPlusContentException`, que sigue en el extractor; `YoutubeStreamLinkHandlerFactory` lanza `FoundAdException` para los hosts de doubleclick. Esta precisión es en lo que se apoya `StreamInfo.getInfo` cuando distingue entre contenido restringido por edad y bloqueado por país (consulta [Flujo de extracción](./extraction-flow)).

## Qué hace la app con un bloqueo

Un error antibots llega a menudo envuelto en otra excepción. [`AntiBotHints.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/AntiBotHints.kt) recorre las causas, encuentra la `AntiBotException` y elige el mensaje: esperar, iniciar sesión o resolver el captcha. Cuando se resuelve un desafío, [`ChallengeCookies.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/ChallengeCookies.kt) guarda sus cookies por dominio, y solo las devuelve a ese dominio.

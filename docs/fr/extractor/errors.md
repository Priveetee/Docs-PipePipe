# Erreurs et exceptions

Les échecs d'extraction sont des exceptions vérifiées. Tout ce qui suit dérive de `ExtractionException` (qui étend `Exception`), donc le compilateur oblige les appelants à les gérer, et le type lui-même porte le sens.

## La hiérarchie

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
│  │  ├─ AccountTerminatedException        (porte un Reason)
│  │  ├─ LiveNotStartException
│  │  └─ VideoNotReleaseException
│  ├─ ContentNotSupportedException
│  ├─ FoundAdException
│  └─ NeedLoginException
├─ AntiBotException                         (porte l'id du service et l'url bloquée)
│  ├─ AntiBotLoginRequiredException
│  └─ ReCaptchaException                    (porte l'url du challenge)
└─ WebViewUnavailableException
```

## Quoi lever et quand

- **`ParsingException`** : la page s'est chargée mais un champ est manquant ou mal formé. Enveloppez-y les échecs IO et JSON.
- **`ContentNotAvailableException`** et ses sous-classes : le contenu existe mais ce client ne peut pas l'obtenir. La sous-classe dit pourquoi, et l'application l'associe à un message précis :
  - `GeographicRestrictionException`, `AgeRestrictedContentException`, `PaidContentException`, `PrivateContentException`, `AccountTerminatedException` (avec un `Reason`), `LiveNotStartException` / `VideoNotReleaseException` pour les directs pas encore commencés et les premières, plus celles spécifiques à un service (`SoundCloudGoPlusContentException`, `YoutubeMusicPremiumContentException`).
- **`ContentNotSupportedException`** : l'extracteur ne gère pas ce type de contenu, par exemple un channel sans onglet pris en charge.
- **`FoundAdException`** : le lien est une URL publicitaire ; levée directement depuis le link handler.
- **`AntiBotException`** et ses sous-classes : le service a refusé la requête comme trafic automatisé. Donnez l'id du service et l'`url` bloquée quand vous les connaissez ; l'application s'en sert pour nommer le site. Le type dit à l'application ce qui peut aider :
  - `AntiBotException` elle-même : rien dans l'application ne règle le problème à coup sûr, il faut attendre ou changer de réseau ;
  - `AntiBotLoginRequiredException` : se connecter permet de passer (« Sign in to confirm you're not a bot ») ;
  - `ReCaptchaException` : un captcha ou une page Cloudflare peut être résolu, à l'adresse `getChallengeUrl()`.
- **`WebViewUnavailableException`** : l'application n'a pas pu créer de WebView, donc une extraction YouTube s'arrête avant toute requête.

## Sites de levée réels

`YoutubeStreamExtractor` inspecte la raison de l'erreur du player et lève la bonne :

```java
if (message.contains("private"))      throw new PrivateContentException("This video is private");
if (reason.contains("Premieres in"))  throw new VideoNotReleaseException(reason);
```

`SoundcloudStreamExtractor`, dans le plugin SoundCloud, transforme une politique `"SNIP"` en `SoundCloudGoPlusContentException`, qui reste dans l'extracteur ; `YoutubeStreamLinkHandlerFactory` lève `FoundAdException` pour les hôtes doubleclick. C'est cette précision sur laquelle s'appuie `StreamInfo.getInfo` quand il distingue le contenu soumis à une restriction d'âge de celui bloqué par pays (voir [Flux d'extraction](./extraction-flow)).

## Ce que l'application fait d'un blocage

Une erreur anti-bot arrive souvent enveloppée dans une autre exception. [`AntiBotHints.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/AntiBotHints.kt) remonte les causes, trouve l'`AntiBotException` et choisit le message : attendre, se connecter ou résoudre le captcha. Quand un challenge est résolu, [`ChallengeCookies.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/ChallengeCookies.kt) garde ses cookies par domaine, et ne les renvoie qu'à ce domaine.

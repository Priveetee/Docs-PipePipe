# Erreurs et exceptions

Les échecs d'extraction sont des exceptions vérifiées. Tout ce qui suit dérive de `ExtractionException` (qui étend `Exception`), donc le compilateur oblige les appelants à les gérer, et le type lui-même porte le sens.

## La hiérarchie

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
│  ├─ AccountTerminatedException            (porte un Reason)
│  ├─ LiveNotStartException
│  └─ VideoNotReleaseException
├─ AntiBotException                         (porte l'id du service et l'url bloquée)
│  ├─ AntiBotLoginRequiredException
│  └─ ReCaptchaException                    (porte l'url du challenge)
└─ EnvironmentException
   └─ WebViewUnavailableException
```

Ces branches sont sœurs : un `catch` de `ParsingException` n'attrape ni une restriction, ni un contenu absent. SABR a sa propre branche, `SabrProtocolException`, décrite dans [l'aperçu de SABR](./sabr).

## Quoi lever et quand

- **`ParsingException`** : la page s'est chargée mais un champ est manquant ou mal formé. Enveloppez-y les échecs IO et JSON.
- **`AccessRestrictedException`** et ses sous-classes : le contenu existe, mais cette personne n'y a pas droit. La sous-classe dit pourquoi, et l'application l'associe à un message précis :
  - `NeedLoginException`, `AgeRestrictedContentException`, `GeographicRestrictionException`, `PrivateContentException`, et `PaidContentException` avec ses cas propres à un service (`SoundCloudGoPlusContentException`, `YoutubeMusicPremiumContentException`).
- **`ContentNotAvailableException`** et ses sous-classes : le service dit qu'il n'y a rien à lire, ce n'est pas une simple requête ratée. Utilisez `AccountTerminatedException` (avec un `Reason`) pour un compte fermé, et `LiveNotStartException` / `VideoNotReleaseException` pour un direct pas encore commencé et une première.
- **`AntiBotException`** et ses sous-classes : le service a refusé la requête comme trafic automatisé. Donnez l'id du service et l'`url` bloquée quand vous les connaissez ; l'application s'en sert pour nommer le site. Le type dit à l'application ce qui peut aider :
  - `AntiBotException` elle-même : rien dans l'application ne règle le problème à coup sûr, il faut attendre ou changer de réseau ;
  - `AntiBotLoginRequiredException` : se connecter permet de passer (« Sign in to confirm you're not a bot ») ;
  - `ReCaptchaException` : un captcha ou une page Cloudflare peut être résolu, à l'adresse `getChallengeUrl()`.
- **`EnvironmentException`** : il manque quelque chose sur l'appareil, pas sur le site. Sa sous-classe `WebViewUnavailableException` signifie que l'application n'a pas pu créer de WebView, donc une extraction YouTube s'arrête avant toute requête.

Un lien que votre service ne gère pas est une `ParsingException` du link handler. Un champ simplement absent n'est pas une erreur : renvoyez sa valeur vide documentée.

## Sites de levée réels

`YoutubeStreamExtractor` inspecte la raison de l'erreur du player et lève la bonne :

```java
if (message.contains("private"))      throw new PrivateContentException("This video is private");
if (reason.contains("Premieres in"))  throw new VideoNotReleaseException(reason);
```

`SoundcloudStreamExtractor`, dans le plugin SoundCloud, transforme une politique `"SNIP"` en `SoundCloudGoPlusContentException`, qui reste dans l'extracteur. Quand aucune des sources lisibles n'a pu être lue, [`StreamInfo.getInfo`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/3f0e7424adbfa2656668c7055dcbfe7aa81f1b27/extractor/src/main/java/org/schabi/newpipe/extractor/stream/StreamInfo.java#L245-L266) relève la première erreur telle quelle : la raison que vous donnez arrive donc jusqu'à l'application (voir [Flux d'extraction](./extraction-flow)).

## Ce que l'application fait d'une erreur

[`ErrorResolver.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/994c63ddd3596e713557ba0db6caec796c705f24/app/src/main/java/org/schabi/newpipe/error/ErrorResolver.kt) transforme le type en message, et décide s'il est utile de réessayer :

| Type | Ce que fait l'application |
| --- | --- |
| `ContentNotAvailableException`, `PrivateContentException` | Dit que le contenu est indisponible ou privé, sans proposer de réessayer. |
| Toute autre `AccessRestrictedException` | Nomme la restriction et permet de réessayer. Pour la connexion, le contenu payant et la limite d'âge, elle propose aussi de se connecter si le service a un écran de compte. |
| `WebViewUnavailableException` | Explique le problème de WebView, et ne réessaie d'elle-même que s'il peut disparaître. |
| Une erreur réseau | Dit que le réseau a échoué, et peut réessayer d'elle-même. |
| `ParsingException` et le reste | Affiche une erreur d'analyse, que l'on peut signaler et réessayer. |

## Ce que l'application fait d'un blocage anti-bot

Une erreur anti-bot arrive souvent enveloppée dans une autre exception. [`AntiBotHints.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/AntiBotHints.kt) remonte les causes, trouve l'`AntiBotException` et choisit le message : attendre, se connecter ou résoudre le captcha. Quand un challenge est résolu, [`ChallengeCookies.kt`](https://github.com/InfinityLoop1308/PipePipeClient/blob/bd446b967f91cc71d32bf66ddc1f436666144735/app/src/main/java/org/schabi/newpipe/error/ChallengeCookies.kt) garde ses cookies par domaine, et ne les renvoie qu'à ce domaine.

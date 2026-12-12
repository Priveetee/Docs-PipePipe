# Flux d'extraction

Voici une requête de bout en bout : une URL de visionnage YouTube transformée en `StreamInfo`. Le squelette est le même pour chaque service et chaque type de contenu. Seuls `onFetchPage` et les getters changent.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/fr/extraction-flow.svg-->
</div>

## De l'URL à l'extracteur

`StreamInfo.getInfo(String url)` est le point d'entrée public. Il résout le service, puis construit l'extracteur :

```java
getInfo(url)
  -> getInfo(NewPipe.getServiceByUrl(url), url)
  -> getInfo(service.getStreamExtractor(url));
```

`getStreamExtractor(url)` passe l'URL par `getStreamLHFactory().fromUrl(url)`. La fabrique accepte l'URL, extrait l'id et produit une URL canonique. Pas encore de réseau : le résultat n'est qu'un `LinkHandler` validé, et l'extracteur qu'il alimente connaît son id et son URL avant d'avoir fetché quoi que ce soit.

## Le fetch

`getInfo(extractor)` appelle `extractor.fetchPage()` une fois, ce qui délègue au `onFetchPage(Downloader)` concret. C'est là que vivent les entrées/sorties.

Prenons `YoutubeStreamExtractor.onFetchPage` comme cas concret. Il appelle d'abord `NewPipe.checkWebViewAvailable()`, qui arrête tout de suite l'extraction quand l'app ne peut pas créer de WebView. Puis il lit le `videoId` depuis `getId()` et déclenche plusieurs requêtes InnerTube en parallèle via l'API asynchrone du downloader (`CancellableCall`) :

- une réponse player **web**,
- l'endpoint **next** pour les métadonnées, qui est obligatoire,
- la réponse player de l'endpoint choisi : **VisionOS** par défaut sans connexion, **MWEB** lorsque le compte a des cookies, ou **TV (Samsung)**,
- une réponse **Android Reel**, seulement avec VisionOS, utilisée en secours pour certains échecs,
- le nombre de dislikes, seulement quand l'option est active ; rien ne l'attend.

Sur un direct avec **TV (Samsung)**, une requête MWEB de plus va chercher le manifeste HLS.

L'endpoint vient de `NewPipe.getYoutubePlayerClient()`. Les valeurs possibles, et la raison pour laquelle VisionOS disparaît, sont décrites dans
[À l'intérieur du service YouTube](./youtube-service#l-extinction-de-visionos) et, pour les utilisateurs, dans le
[guide de lecture](/fr/issues/youtube-playback#la-lecture-s-arrete-vers-1-minute-avec-un-403).

```java
public void onFetchPage(@Nonnull final Downloader downloader) {
    NewPipe.checkWebViewAvailable();
    final String videoId = getId();
    ...
    final CancellableCall webPageCall = YoutubeParsingHelper.getWebPlayerResponse(...);
    final CancellableCall nextDataCall = getJsonPostResponseAsync(NEXT, body, ...);
    final CancellableCall jsonPlayerCall;
    switch (NewPipe.getYoutubePlayerClient()) {
        case "visionos":
        case "tv_samsung":
            jsonPlayerCall = fetchConfiguredJsonPlayer(...);
            break;
        default:
            jsonPlayerCall = fetchMwebJsonPlayer(...);
            break;
    }
    ...
}
```

Le JSON parsé atterrit dans des champs de l'extracteur (`nextResponse`, les réponses player, etc.). Rien n'est renvoyé : `fetchPage()` ne fait qu'amorcer l'objet. C'est exactement pour cela que les getters appellent `assertPageFetched()` avant de toucher à quoi que ce soit.

Pourquoi plusieurs clients à la fois : différents clients InnerTube exposent des ensembles de flux différents et déclenchent des restrictions différentes. L'extracteur tire de chacun ce dont il a besoin et les fusionne.

## Construire le modèle

Une fois la page fetchée, `getInfo` exécute trois passes. Les deux premières doivent réussir ; la dernière range ses erreurs dans le `StreamInfo` :

```java
streamInfo = extractImportantData(extractor); // url, type, id, name, age limit
extractStreams(streamInfo, extractor);        // audio / video / video-only / subtitles
extractOptionalData(streamInfo, extractor);   // duration, description, uploader, ...
```

- **`extractImportantData`** construit le `StreamInfo` à partir des champs indispensables. Le chemin YouTube ici distingue aussi le contenu soumis à une limite d'âge de celui bloqué par pays, et lève `ContentNotAvailableException` avec le vrai message du serveur au lieu d'un message trompeur.
- **`extractStreams`** tire les formats lisibles, et échoue s'il n'y en a aucun. C'est ce que le player consomme au final, et là où la `DeliveryMethod` (progressive, DASH, HLS, SABR) est décidée. C'est le sujet de [Flux et delivery](./streams-and-delivery).
- **`extractOptionalData`** est en best-effort. Une description ou une miniature manquante dégrade un champ, elle ne fait pas échouer la vidéo.

SponsorBlock est à part : `getInfo` lance sa requête dans son propre thread avant `fetchPage()`, et l'attend au plus trois secondes de plus à la fin. Voir [SponsorBlock](./sponsorblock).

## Le même squelette partout

Les listes suivent la forme identique, avec une étape en plus. Au lieu d'un seul `getInfo`, un `ListExtractor` renvoie `getInitialPage()`, et on parcourt `getPage(nextPage)` tant que `hasNextPage()` est vrai. Le fetch, les champs mis en cache et la collecte tolérante aux erreurs sont tous les mêmes. Remplacez `StreamExtractor` par `ChannelExtractor` ou `SearchExtractor` et les seules choses qui changent vraiment sont `onFetchPage` et la façon dont les champs sont parsés.

# Ajouter un service

Un service, c'est une sous-classe de `StreamingService` plus un dossier d'extracteurs et de link handlers. Les nouveaux services s'écrivent sous forme de [plugins](./plugins) : un paquet séparé que l'application charge à l'exécution, construit à partir de [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate). Seuls YouTube, BiliBili et NicoNico sont intégrés à l'extracteur. Le code du service est le même dans les deux cas ; voici la checklist complète, avec les méthodes exactes que vous êtes obligé d'implémenter.

## 1. L'enregistrer

Un plugin ne touche pas à `ServiceList`. Sa méthode `PipePipePlugin.createService(serviceId, context)` renvoie le service, et l'application l'enregistre avec un id à partir de 1000. Transmettez ce `serviceId` tel quel au constructeur de `StreamingService` :

```java
public final class MyServicePlugin implements PipePipePlugin {
    @Nonnull
    @Override
    public StreamingService createService(final int serviceId,
                                          @Nonnull final PluginContext context) {
        return new MyService(serviceId, context.getPreferences());
    }
}
```

Un service intégré va dans la liste `BUILT_IN` de `ServiceList`, avec le prochain id libre sous 1000. Les ids sont persistés dans les abonnements, l'historique et les favoris, donc ne les réutilisez jamais et ne les réordonnez jamais :

```java
YouTube  = new YoutubeService(0),
BiliBili = new BilibiliService(5),
NicoNico = new NiconicoService(6)
// ids 1 to 4 stay reserved for the former built-in services, now plugins
```

## 2. Le `StreamingService`

Sous-classez `StreamingService(id, name, capabilities)` et implémentez `getBaseUrl()` plus les deux familles de fabriques.

Fabriques de LinkHandler :

```java
getStreamLHFactory(); getChannelLHFactory(); getChannelTabLHFactory();
getPlaylistLHFactory(); getSearchQHFactory(); getCommentsLHFactory();
```

Fabriques d'extracteurs :

```java
getStreamExtractor(LinkHandler);      getChannelExtractor(ListLinkHandler);
getChannelTabExtractor(ListLinkHandler); getPlaylistExtractor(ListLinkHandler);
getSearchExtractor(SearchQueryHandler);  getCommentsExtractor(ListLinkHandler);
getSuggestionExtractor(); getSubscriptionExtractor(); getKioskList();
```

Déclarez votre jeu de `MediaCapability` (`AUDIO`, `VIDEO`, `LIVE`, `COMMENTS`, ...) pour que l'app ne propose que ce que vous supportez. Surchargez `getSupportedLocalizations()` / `getSupportedCountries()` si vous faites plus que `en-GB`.

## 3. Les link handlers

Pour chaque type de contenu, une fabrique qui implémente `getId`, `getUrl`, `onAcceptUrl` (et le `getUrl` filtré pour les listes). Gardez stables l'id et l'[URL canonique](/fr/plugin-guide/playback#which-url-should-i-return) : l'application enregistre les flux par id de service et URL.

## 4. Les extracteurs

Chacun étend la base correspondante et fait ses I/O dans `onFetchPage(Downloader)`. Les méthodes abstraites que vous devez remplir, par base :

- **`StreamExtractor`** : `getName`, `getThumbnailUrl`, `getUploaderUrl`, `getUploaderName`, `getAudioStreams`, `getVideoStreams`, `getVideoOnlyStreams`, `getStreamType`. Fournissez la [durée nécessaire à la reprise](/fr/plugin-guide/playback#resume) pour les enregistrements, même si `getLength()` a une valeur par défaut.
- **`ChannelExtractor`** : `getAvatarUrl`, `getSubscriberCount`, `getDescription` (plus `getInitialPage` / `getPage` venus de `ListExtractor`).
- **`PlaylistExtractor`** : `getUploaderUrl`, `getUploaderName`, `getUploaderAvatarUrl`, `isUploaderVerified`, `getStreamCount`.
- **`SearchExtractor`** : `getInitialPageInternal`, `getPageInternal`.
- **`SuggestionExtractor`** : `suggestionList(query)`. **`SubscriptionExtractor`** : `getRelatedUrl`. **`KioskExtractor`** : `getName`.

`getFeedExtractor`, les bullet comments et l'import des abonnements sont optionnels : la base renvoie null ou lève `UnsupportedOperationException` jusqu'à ce que vous surchargiez.

## 5. Recopier une disposition existante

Servez-vous d'un service actuel comme modèle, dans l'extracteur ou dans [PipePipe-builtin-plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins) :

```
<name>/
  <Name>Service.java
  extractors/    <Name>StreamExtractor, ChannelExtractor, PlaylistExtractor, SearchExtractor, ...
  linkHandler/   <Name>StreamLinkHandlerFactory, ChannelLinkHandlerFactory, ...
  search/filter/ (only if you expose filters)
```

Pour un plugin, construisez et signez le paquet avec les tâches Gradle du template, puis installez-le depuis un dépôt ; voir [Plugins](./plugins#ecrire-un-plugin). Un service intégré se construit via le build composite (voir [Construire l'extracteur](./building)) ; le client le récupère immédiatement, sans étape de publication.

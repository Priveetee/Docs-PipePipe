# Plugins

Un service n'a plus besoin de vivre dans l'extracteur. Un **plugin** est un paquet
séparé qui ajoute un `StreamingService` à l'application à l'exécution. SoundCloud,
PeerTube, media.ccc.de et Bandcamp ont quitté l'extracteur de cette façon ; ils sont
publiés comme plugins intégrés officiels. YouTube, BiliBili et NicoNico restent dans
l'extracteur.

::: tip Quelles versions ont les plugins
Les plugins arrivent avec PipePipe 5.6.0. Tant que la 5.6.0 n'est pas publiée en
version stable, seules ses préversions les proposent.
:::

::: warning Les plugins tournent avec les permissions de l'application
Un plugin est du code téléchargé depuis un dépôt et exécuté dans PipePipe. Personne
ne relit les plugins tiers : l'application demande une confirmation avant de les
activer, et il ne faut installer que des plugins d'auteurs de confiance.
:::

## Le contrat {#le-contrat}

Un plugin implémente une seule interface,
[`PipePipePlugin`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/a1aa6841e7868c72c39bf119bf992dc83b5176b1/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PipePipePlugin.java) :

```java
public interface PipePipePlugin {
    int API_VERSION_MAJOR = 1;
    int API_VERSION_MINOR = 0;

    @Nonnull
    StreamingService createService(int serviceId, @Nonnull PluginContext context);
}
```

L'hôte instancie la classe nommée dans `entryClass` par un constructeur public sans
argument et appelle `createService` une fois par processus. Le `serviceId` doit être
transmis tel quel au constructeur de `StreamingService`. `PluginContext` donne au
plugin son identifiant et un stockage `PluginPreferences` privé, où vivent les valeurs
de ses réglages déclarés.

Ensuite, le plugin est un service ordinaire : des link handlers et des extracteurs
derrière les mêmes méthodes de `StreamingService` qu'un service intégré, voir
[Ajouter un service](./adding-a-service).

## Identifiants de service {#identifiants-de-service}

[`ServiceList`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/a1aa6841e7868c72c39bf119bf992dc83b5176b1/extractor/src/main/java/org/schabi/newpipe/extractor/ServiceList.java)
garde les services intégrés, YouTube (0), BiliBili (5) et NicoNico (6), et accepte
les services enregistrés à l'exécution avec `register()`. Les identifiants 1 à 4
restent réservés aux anciens services intégrés : leurs plugins déclarent
`legacyServiceId`, si bien que les abonnements, l'historique et les playlists
enregistrés avec l'ancien identifiant continuent de marcher. Tout autre plugin reçoit
un identifiant à partir de 1000 (`FIRST_DYNAMIC_PLUGIN_ID`), calculé par l'application
à partir d'un hachage de son `pluginId`. L'identifiant est donc le même sur chaque
appareil et chaque installation, ce qui garde une sauvegarde lisible ailleurs ; c'est
aussi une raison de plus de ne jamais changer `pluginId`. Un plugin dont l'identifiant
est déjà pris par un plugin chargé est refusé.

Comme un hachage ne permet pas de retrouver le plugin, l'application enregistre dans
sa base de données quel plugin possède chaque identifiant de service, si bien que les
sauvegardes l'emportent. Lorsque des abonnements ou des playlists en favoris
appartiennent à un service qui n'est pas chargé, par exemple après une mise à jour qui
a sorti un service de l'extracteur ou après l'import d'une sauvegarde,
[`MissingPluginHelper`](https://github.com/InfinityLoop1308/PipePipeClient/blob/cd87fc7859f1bbc62efbf90f8e9a82291269118e/app/src/main/java/org/schabi/newpipe/plugin/MissingPluginHelper.kt)
indique à l'utilisateur de quels plugins ces données ont besoin.

## `plugin.json` {#plugin-json}

Chaque paquet contient un manifeste, validé par
[`PluginManifest`](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/a1aa6841e7868c72c39bf119bf992dc83b5176b1/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PluginManifest.java) :

| Champ | Requis | Rôle |
| --- | --- | --- |
| `pluginId` | oui | Identifiant en domaine inversé. Ne le changez jamais après une publication. |
| `name` | oui | Doit être égal au nom du `StreamingService`. |
| `versionCode`, `versionName` | oui | Augmentez `versionCode` à chaque publication. |
| `apiVersion` | oui | `major.minor` de l'API des plugins. L'hôte charge la même version majeure avec une mineure qui ne dépasse pas la sienne ; l'API actuelle est `1.0`. |
| `author` | oui | Affiché dans la liste des plugins. |
| `entryClass` | oui | Classe qui implémente `PipePipePlugin`. |
| `legacyServiceId` | non | Seulement pour les anciens services intégrés. |
| `description` | non | Affichée aux utilisateurs. |
| `icon` | non | PNG ou WebP carré et monochrome, 512 px au plus ; l'application le teinte. |
| `settings` | non | Réglages `string` ou `boolean` que l'application affiche pour le plugin. |
| `login` | non | Connexion par cookie : une page `https` ouverte dans une WebView, le cookie à attendre et la clé de préférence qui le stocke. |
| `theme` | non | Couleurs primaires `light` et `dark` appliquées quand le service est sélectionné. |

## Paquets et dépôts {#paquets-et-depots}

Un paquet est un fichier `.ppp` : un zip qui est à la fois un jar JVM (fichiers
`.class`) et un conteneur dex Android (`classes.dex`), avec `plugin.json` à la racine.
Les dépôts publient un `index.json` qui liste chaque paquet avec son SHA-256 et une
signature Ed25519 de cette empreinte. L'application fixe la clé publique d'un plugin
à la première installation et refuse les mises à jour signées avec une autre clé :
l'auteur d'un plugin doit donc signer chaque publication avec la même clé. Les
paquets sont limités à 32 Mo.

L'application connaît deux dépôts :
[PipePipe-builtin-plugins](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins),
l'officiel, toujours listé quand les plugins sont activés ; et
[awesome-pipepipe-plugins](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins),
une liste communautaire qu'on ajoute d'un seul geste. N'importe quel autre dépôt
`https` peut être ajouté par son URL. Installer, mettre à jour ou supprimer un plugin
prend effet après un redémarrage, parce qu'un chargeur de classes ne peut pas être
déchargé.

## Ce qu'un service peut déclarer {#ce-qu-un-service-peut-declarer}

Le travail sur les plugins a ajouté à `StreamingService` et `Stream` quelques points
d'extension que les services intégrés peuvent aussi utiliser :

- `getInfoCacheExpirationMillis()` : la durée pendant laquelle les infos extraites
  restent dans le cache du client, une heure par défaut. À redéfinir quand les URL
  des flux expirent vite.
- `getImageRequestHeaders(url)` : des en-têtes comme `Referer` que le client envoie
  pour charger une image appartenant au service. La méthode est appelée pour chaque
  image : gardez-la légère et sans accès réseau.
- `Stream.setRequestHeaders()` et `Stream.setCacheable()` : les en-têtes que le
  lecteur doit envoyer à chaque requête média d'un flux, et si le lecteur peut le
  mettre en cache.
- `ServiceInstances` : une interface optionnelle pour les services servis par des
  instances interchangeables, comme PeerTube. L'application n'affiche un sélecteur
  d'instance que pour les services qui l'implémentent ; le service valide, normalise
  et enregistre lui-même ses instances.

## Écrire un plugin {#ecrire-un-plugin}

Partez de
[PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate).
Il compile contre la branche `main` de l'extracteur via JitPack (ou contre un clone
local avec `extractorDir` dans `local.properties`), demande le JDK 25 et le SDK Android
(`build-tools;37.0.0`, `platforms;android-36`), et construit et signe le paquet :

```sh
./gradlew :tools:genKey   # une fois ; gardez signing.key secret
./gradlew :tools:index    # build/repo/<name>-<versionCode>.ppp et index.json
```

Le paquet ne contient que votre propre code. L'extracteur, nanojson, jsoup,
commons-lang3 et spotbugs-annotations sont fournis par l'application à l'exécution ;
toute autre bibliothèque doit être embarquée sans entrer en conflit avec les classes
de l'application, ou remplacée par votre propre code.

Pour publier, hébergez le `.ppp` à une URL `https` stable et ouvrez une pull request
sur awesome-pipepipe-plugins avec l'entrée d'index et un lien vers les sources. Les
plugins au code fermé ne sont pas acceptés. Les plugins intégrés cherchent des
mainteneurs ; les questions vont dans la
[discussion #3080](https://github.com/InfinityLoop1308/PipePipe/discussions/3080).

## Références {#references}

- [Package de l'API des plugins](https://github.com/InfinityLoop1308/PipePipeExtractor/tree/a1aa6841e7868c72c39bf119bf992dc83b5176b1/extractor/src/main/java/org/schabi/newpipe/extractor/plugin)
- [Format des paquets et vérification](https://github.com/InfinityLoop1308/PipePipeExtractor/blob/a1aa6841e7868c72c39bf119bf992dc83b5176b1/extractor/src/main/java/org/schabi/newpipe/extractor/plugin/PluginPackage.java)
- [Gestionnaire de plugins côté application](https://github.com/InfinityLoop1308/PipePipeClient/blob/cd87fc7859f1bbc62efbf90f8e9a82291269118e/app/src/main/java/org/schabi/newpipe/plugin/PluginManager.kt)
- [Plugins intégrés](https://github.com/InfinityLoop1308/PipePipe-builtin-plugins/tree/97306c5b0f7564c3060d719173888489739d78d2)

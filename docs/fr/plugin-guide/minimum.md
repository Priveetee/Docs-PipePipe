# Un plugin minimal

**Objectif :** ouvrir PipePipe, chercher un artiste, choisir un enregistrement et lancer la lecture. Pour la plupart des services, c'est déjà une première version utile. Un seul type de résultat et une seule source lisible par enregistrement suffisent.

Le plus simple est de commencer par un lien partagé. Une fois que cet enregistrement se lit, la recherche n'a plus qu'à renvoyer des liens qui s'ouvrent de la même façon.

## Déclarer un service {#register-one-service}

Choisissez **Use this template** dans [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate). Le modèle crée déjà un service pour vous. Gardez ces éléments cohérents :

- `plugin.json` identifie votre plugin. Choisissez un `pluginId` définitif, renseignez l'auteur et faites pointer `entryClass` vers votre classe renommée. N'ajoutez pas `legacyServiceId` pour un nouveau service.
- La classe d'entrée renvoie votre service avec l'id que PipePipe lui attribue. Le nom du service doit être le même que `name` dans le manifeste. Déclarez les médias que vous proposez, par exemple l'audio pour un podcast ou la vidéo pour un concert filmé.
- Donnez au service l'adresse de son site. Le modèle lit `base_url` dans un réglage. Pour un site fixe, vous pouvez renvoyer son adresse directement et supprimer ce réglage. Si le site exige un [compte](./settings#which-features-need-an-account), prévoyez la connexion dès le début.

## Relier un lien à une source lisible {#connect-one-link-to-one-playable-source}

Prenez un vrai lien de partage. Imaginons qu'il ressemble à `https://example.org/watch/42`. Les deux parties du service qui comptent pour la lecture sont `getStreamLHFactory()` et `getStreamExtractor()`.

| Partie | Ce qu'il faut fournir pour cet enregistrement |
| --- | --- |
| Reconnaissance du lien | Accepter les liens d'enregistrements du site, en extraire `42` et le retransformer en URL de page stable. Refuser les URL sans rapport. |
| Détails | Un titre, le bon type de flux et la limite d'âge s'il y en a une. Par défaut, il n'y a pas de restriction. Pour un enregistrement, donnez sa durée en secondes afin que la [reprise](./playback#resume) fonctionne. |
| Média | Une source lisible : un MP4 avec image et son, une piste audio pour un podcast, ou un manifeste HLS ou DASH [au bon endroit](./playback#manifests). Une piste vidéo seule ne suffit pas. |

Utilisez les valeurs vides documentées quand il n'y a ni image ni information sur l'auteur, et des listes vides pour les types de flux que vous ne fournissez pas. Par exemple, un MP4 complet peut aller dans `getVideoStreams()`, sans aucune entrée audio seule ou vidéo seule. L'application peut le lire sans page de chaîne, sans commentaires, sans sous-titres et sans playlists.

## Rendre les enregistrements trouvables {#make-recordings-searchable}

Commencez par un champ de recherche et une liste d'enregistrements. Une recherche **Alice** peut par exemple renvoyer *Alice at the Hall* et *Alice Live in Berlin*. On découvre ainsi les deux concerts sans connaître ni leur titre ni leur URL.

Le modèle contient deux emplacements de recherche à remplacer :

- `getSearchQHFactory()` décrit la requête. Fournissez un filtre par défaut **Tout** avec l'id `0`, celui que l'application demande à l'ouverture de la recherche. La requête peut garder l'ordre par défaut du site.
- `getSearchExtractor()` utilise les mots saisis pour récupérer les enregistrements correspondants. Donnez à chaque résultat un titre, un type de flux et l'URL canonique de sa page. Pour *Alice at the Hall*, renvoyez `https://example.org/watch/42` : le toucher ouvre alors l'enregistrement que vous gérez déjà. Une miniature, l'artiste et la durée aident à distinguer des concerts qui se ressemblent.

Récupérez la source lisible au moment où l'on ouvre un résultat. Une recherche de vingt concerts n'entraîne ainsi pas vingt requêtes de plus. Si le site découpe ses résultats en pages, transmettez la requête et le curseur à la page suivante.

Les suggestions, les filtres avancés, les résultats de chaînes et les playlists peuvent attendre. Gardez la `KioskList` vide du modèle tant que vous ne voulez pas de liste à parcourir.

### Et si le site n'a pas de recherche ? {#what-if-the-site-has-no-search-endpoint}

Pour un petit catalogue, comparez la requête aux titres et aux artistes en local. Si le site ne propose qu'une liste qui se renouvelle, offrez-la dans un kiosque **Derniers ajouts** : on peut toujours y découvrir des enregistrements. Précisez la portée d'une recherche locale, par exemple « Rechercher dans les concerts récents ».

Si aucune recherche n'est possible, l'application affiche quand même le champ de recherche. Gardez le filtre par défaut et faites renvoyer `InfoItemsPage.emptyPage()` à l'extracteur de recherche, sans envoyer de requête. Vous évitez une exception, mais il n'y a alors aucun moyen de chercher par mot-clé : indiquez où parcourir le contenu à la place.

## L'utiliser {#use-it}

[Construisez et installez le plugin](./testing#build-the-first-package), redémarrez PipePipe et sélectionnez le service. Cherchez un artiste, puis ouvrez un enregistrement depuis les résultats. S'il se lit, vous avez l'essentiel de ce dont la plupart des gens ont besoin.

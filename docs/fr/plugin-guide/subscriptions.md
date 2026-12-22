# Chaînes et abonnements

Ajoutez une chaîne quand les gens veulent suivre un créateur ou parcourir son travail. PipePipe garde l'abonnement en local. Le plugin fournit un lien de chaîne stable et les éléments récents du créateur.

## Que lit une actualisation ? {#what-does-a-refresh-read}

Quand PipePipe actualise les abonnements en passant par une chaîne, il ouvre l'URL enregistrée de la chaîne et lit la **liste principale**. Si la première page est vide mais qu'elle a une suite, il demande la page suivante. Le [chargeur des abonnements](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/local/feed/service/FeedLoadManager.kt) ne parcourt pas tous les onglets de la chaîne à la recherche de nouveautés.

Imaginons que la page principale d'un artiste contienne une biographie, avec les concerts récents dans **Enregistrements** et les tournées dans **Playlists**. Parcourir la chaîne fonctionne, mais les abonnés risquent de ne voir aucune nouveauté. Mettez aussi les concerts récents dans la liste principale. L'onglet peut toujours proposer l'archive complète.

## Comment apparaissent les directs ? {#how-do-live-broadcasts-appear}

Quand la vérification des directs est activée, PipePipe cherche aussi un onglet dont le premier filtre de contenu est `ChannelTabs.LIVESTREAMS`. Appeler un onglet « Live » change seulement ce que les gens voient : c'est le filtre qui l'identifie pour l'application. PipePipe réunit ses flux avec la liste principale et retire les doublons d'après l'URL.

Si un diffuseur n'est pas en direct, gardez sa chaîne accessible. On peut vouloir s'y abonner ou parcourir les anciens directs. Une rediffusion doit mener à cet enregistrement précis, même quand le diffuseur commence un autre direct.

## Quels liens et quelles dates comptent ? {#which-links-and-dates-matter}

- **URL de la chaîne :** utilisez le même lien dans les résultats de recherche et dans les détails d'un enregistrement. Un changement de nom affiché ne doit pas casser les abonnements existants.
- **URL de l'enregistrement :** utilisez le même lien canonique partout où le concert apparaît. Un paramètre de partage différent à chaque actualisation peut faire passer un enregistrement pour plusieurs.
- **Date de publication :** placez les éléments récents en premier et donnez le bon fuseau horaire. Laissez inconnue une date inconnue : utiliser l'heure de l'actualisation ferait passer d'anciens concerts pour des nouveautés. Les événements programmés peuvent être masqués par le filtre des éléments à venir.

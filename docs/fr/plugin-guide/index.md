# Développer un plugin PipePipe

Un plugin ajoute un service à PipePipe. Pour la plupart des sites, commencez par **la recherche et la lecture**. Une personne qui n'est jamais allée sur le site doit pouvoir trouver un enregistrement dans PipePipe et le lire sans quitter l'application.

Les outils d'IA pour écrire du code sont maintenant courants : ce guide explique donc surtout ce que PipePipe sait faire, les fonctions dont votre site a besoin et la façon dont l'application utilise vos données. Pour les détails d'implémentation, partez du [modèle de plugin](https://github.com/InfinityLoop1308/PipePipePluginTemplate) et de la [référence de l'extracteur](/fr/extractor/adding-a-service). Ce guide couvre l'API de plugins 1.3.

## Jusqu'où voulez-vous aller ? {#how-much-do-you-want-to-support}

Quelqu'un cherche un artiste, repère un concert inconnu et le touche pour l'écouter. [Un plugin minimal](./minimum) permet déjà cela, avec une seule catégorie de recherche et une seule source lisible par enregistrement.

Et si cette personne n'a aucun artiste en tête ? Un kiosque **Derniers concerts** peut montrer les enregistrements récents avec [la même API de recherche](./discovery#kiosks). Si elle veut suivre un artiste et voir son prochain concert dans ses abonnements, ajoutez les chaînes.

| Que voulez-vous faire ? | Par où commencer |
| --- | --- |
| Trouver un enregistrement et le lire | [Un plugin minimal](./minimum) |
| Reprendre un enregistrement, choisir la qualité ou sauter à un morceau | [Liens et lecture](./playback) |
| Parcourir les sorties récentes, filtrer les résultats ou lire un album dans l'ordre | [Recherche, listes et playlists](./discovery) |
| Suivre un créateur et voir ses nouveautés | [Chaînes et abonnements](./subscriptions) |
| Utiliser un site qui demande une connexion ou laisse choisir un serveur | [Réglages et comptes](./settings) |
| Installer votre version ou la partager | [Construire, installer et publier](./testing) |

## Faire correspondre le site à PipePipe {#map-the-site-to-pipepipe}

Partez de ce que les gens **lisent**, **suivent** et **lisent dans l'ordre**. Ce sont un *flux*, une *chaîne* et une *playlist*. Un *kiosque* est une liste que l'on parcourt sans rien chercher, comme un classement. Un onglet de chaîne regroupe les contenus d'un même créateur.

| Site | Flux | Chaîne | Playlist | Kiosque |
| --- | --- | --- | --- | --- |
| Archives de concerts | Enregistrement | Artiste | Tournée | Nouveaux enregistrements |
| Annuaire de podcasts | Épisode | Émission | Saison | Derniers épisodes |
| Plateforme de direct | Direct, rediffusion ou extrait | Diffuseur | Moments forts | En direct |
| Catalogue musical | Piste | Artiste | Album | Classements |

Un podcast peut avoir une chaîne pour l'émission et une playlist par saison. La chaîne peut montrer l'épisode le plus récent en premier, alors que chaque playlist commence par le premier épisode. Si un concert est un seul long enregistrement, utilisez des chapitres pour la liste des morceaux : chacun devient un repère où sauter, et l'historique garde une seule entrée.

## De quoi PipePipe s'occupe-t-il ? {#what-does-pipepipe-handle}

PipePipe fournit le lecteur, l'interface de téléchargement, l'historique, les playlists locales et les abonnements. Le plugin reconnaît les liens et fournit les données du site. Un *extracteur* lit une page de détail ou une liste. Un *élément* est la description plus courte affichée dans une liste. PipePipe peut afficher un élément sans jamais ouvrir sa page de détail : cette différence compte pour la [durée](./playback#resume), les dates et les liens vers l'auteur.

Suivre un artiste dans PipePipe enregistre un abonnement local, et ne change rien à vos abonnements sur le site. De même, afficher les commentaires permet de les lire ; en écrire demanderait une autre interface dans l'application.

# Recherche, listes et playlists

Donnez un moyen d'atteindre un premier élément sans connaître son URL. Pour des archives, commencez par la recherche. Pour un service de direct, un kiosque **En direct** peut être plus utile qu'un champ de recherche qui suppose de connaître le nom d'un diffuseur.

## Choisir le bon point d'entrée {#choose-the-right-entry-point}

| Ce que les gens demandent | Fonction | Ce qu'il faut renvoyer |
| --- | --- | --- |
| Qu'y a-t-il aujourd'hui ? | Kiosque | Une liste comme **En direct** ou **Derniers concerts**. |
| Où est cet artiste ? | Résultats de chaînes | Un lien vers l'artiste, même s'il n'est pas en direct. |
| Quels concerts contiennent ce morceau ? | Résultats de flux | Des liens vers les enregistrements correspondants. |
| Puis-je écouter tout un album ? | Résultats de playlists | Les pistes dans l'ordre voulu par le site. |
| Que regarder ensuite ? | Éléments associés | D'autres enregistrements, sans autre lien vers celui en cours. |

## Construire un kiosque à partir d'une recherche {#kiosks}

Un kiosque peut être une recherche dont les choix sont faits d'avance. Quelqu'un qui ouvre **Derniers concerts** veut parcourir tout de suite, sans saisir de mot-clé. Vous pouvez souvent proposer cette liste même si le site n'a pas d'API dédiée pour sa page d'accueil.

| Point d'entrée | Requête | Filtre | Ordre |
| --- | --- | --- | --- |
| Rechercher Alice | `Alice` | Enregistrements | Pertinence |
| Derniers concerts | Aucun mot-clé | Enregistrements | Plus récents d'abord |
| En direct | Aucun mot-clé | En direct maintenant | Plus regardés d'abord |

Ces exemples supposent que la recherche du site accepte ces combinaisons. Si elle exige un mot-clé, une requête fixe comme `jazz`, triée par date, pourrait alimenter **Derniers concerts de jazz**. Choisissez un titre qui décrit ce que la requête renvoie vraiment.

Enregistrez la liste dans la `KioskList`. L'extracteur du kiosque et celui de la recherche peuvent partager la requête, la lecture des résultats et la pagination. Le kiosque fournit ses propres choix fixes à chaque page : une recherche d'Alice faite ailleurs ne change donc pas la suite de **Derniers concerts**. Les deux listes doivent ouvrir la même URL pour le même concert.

## Séparer les noms et les liens {#keep-names-separate-from-links}

Une réponse de recherche peut contenir un nom affiché `Riot Games`, un identifiant de compte `riotgames` et un id numérique. Affichez le premier, et construisez le lien de la chaîne avec l'identifiant que le site accepte vraiment. Échapper l'espace ne transforme pas un nom affiché en identifiant de compte. Un [vrai échec de recherche](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins/pull/1#issuecomment-6671995710) l'a montré.

Une requête avec `&` ou `+` doit arriver au site telle qu'elle a été saisie. Un nom dans la réponse peut contenir des espaces ou des caractères non latins, même quand la requête est en ASCII. Si un élément n'a pas de lien utilisable, passez-le et gardez les autres. Si toute la réponse est illisible, signalez l'échec, pour qu'on puisse le distinguer d'une recherche sans résultat.

## Donner assez d'informations à chaque ligne {#give-each-row-enough-information}

Une liste peut apparaître dans la recherche, une playlist ou les abonnements sans que personne n'ouvre la page de détail. Renvoyez le lien stable, le type et le titre. Ajoutez la miniature, le lien vers l'auteur, la durée et la date de publication quand ils existent. Un libellé comme « hier » ne remplace pas une date que l'application peut comparer.

Préférez les données déjà présentes dans la liste. Si une page de 30 résultats demande 31 requêtes, cherchez s'il existe un appel groupé, ou si un champ facultatif manquant peut attendre l'ouverture de l'élément.

## Garder la même recherche d'une page à l'autre {#keep-the-same-search-across-pages}

Quelqu'un choisit **Enregistrements**, puis **Plus anciens d'abord**. La deuxième page doit continuer cette requête, dans le même ordre. Transmettez avec la page la requête, les filtres, l'ordre et le curseur du serveur s'il y en a un. Un curseur gardé dans le service, qui est partagé, peut être écrasé par une deuxième recherche.

Une première page qui se répète signifie en général que la requête suivante a perdu son curseur. Un passage soudain aux résultats populaires fait penser à un filtre ou à un tri oublié. Quand il n'y a pas de suite, terminez la liste. Une page courte peut simplement vouloir dire que des éléments ont été filtrés.

Les suggestions de recherche sont facultatives. Elles proposent des compléments pendant la saisie, avant que l'application n'envoie la recherche complète.

## Playlists, commentaires et réponses {#playlists-comments-and-replies}

Un album ou une tournée est une collection ordonnée. Gardez l'ordre des pistes d'une page à l'autre. Un morceau répété peut être voulu : supprimer les doublons d'après le titre peut faire disparaître un rappel. Ouvrez la dernière piste et vérifiez qu'elle lit bien la version indiquée sur l'album.

Chaque fil de réponses a besoin de sa propre suite. Charger la suite sous un commentaire ne doit pas toucher aux autres fils. Si les commentaires ne se chargent pas, l'enregistrement doit rester lisible.

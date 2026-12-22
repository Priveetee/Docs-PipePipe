# Playlists, historique et abonnements

## « Quoi de neuf » ne se met pas à jour {#quoi-de-neuf-ne-se-met-pas-a-jour}

### Certaines chaînes ne sont pas chargées

1. Attendez la fin de la mise à jour : le compteur est dans la notification.
2. Actualisez encore une fois. Une courte coupure suffit à sauter quelques chaînes.
3. Si YouTube [limite votre réseau](./youtube-playback#youtube-limite-votre-reseau),
   le flux s'arrête aussi.

### PipePipe se ferme pendant la mise à jour

Actualiser des centaines de chaînes demande de la mémoire, et Android ferme l'app
quand le téléphone n'en a plus. Cela arrive surtout sur les téléphones de 2 ou 3 Go.

1. Mettez PipePipe à jour : les versions récentes utilisent moins de mémoire.
2. Redémarrez le téléphone, puis laissez PipePipe s'ouvrir complètement avant
   d'actualiser.
3. Restez dans PipePipe jusqu'à la fin.
4. Activez le **mode rapide**, décrit ci-dessous.

### Mode rapide ou mode normal

Le mode rapide n'existe que pour YouTube. C'est **Paramètres > Avancé > Activer le flux
RSS pour YouTube**, désactivé par défaut.

| | Mode normal | Mode rapide |
| --- | --- | --- |
| Vitesse | Plus lent | Beaucoup plus rapide |
| Durée des vidéos | Affichée | Absente |
| Shorts | Non chargés | Chargés |
| Directs | Non chargés, sauf si vous le demandez | Chargés, mais affichés comme des vidéos ordinaires |

Pour voir les directs en mode normal, activez **Rechercher les diffusions en direct lors de
la mise à jour du flux**, sur le même écran. La mise à jour prend alors deux fois plus de
temps, et YouTube peut vous bloquer plus vite.

![Réglages Flux](/screenshots/pipepipe-feed-5.7.1-api36.png)

*Dans **Paramètres > Flux**, **Seuil de mise à jour du flux** est le temps pendant lequel
une chaîne n'est pas vérifiée de nouveau.*

## Une chaîne n'affiche aucune vidéo

1. Lisez le message en bas de l'écran, s'il y en a un.
2. Fermez complètement PipePipe et rouvrez la chaîne. Cet échec est souvent
   passager.
3. Si seules quelques vidéos apparaissent, vos
   [filtres](./content-controls#une-chaine-n-affiche-que-quelques-videos) masquent
   peut-être les autres.

## Il manque un onglet sur une chaîne

Ouvrez **Paramètres > Apparence > Onglets de chaîne** et choisissez les onglets à
afficher : Shorts, directs, playlists, cours et d'autres. **Cours** apparaît
sur les chaînes YouTube qui en publient. Un onglet ne s'affiche que si la chaîne a
quelque chose à y mettre.

## Abonnements

- **Certains ont disparu après une mise à jour.** Ils appartiennent sans doute à
  SoundCloud, Bandcamp, PeerTube ou media.ccc.de. [Installez le
  plugin](/fr/user-guide/plugins) : ils sont toujours là.
- **L'import s'arrête avec des erreurs.** Les chaînes listées n'existent plus, ou
  YouTube a refusé la demande. Les autres sont importées. Importez le même fichier
  plus tard pour celles qui manquent.
- **Bloquer une chaîne ne vous désabonne pas.** Voyez
  [Filtres](./content-controls#bloquer-une-chaine).

## Playlists

PipePipe gère deux sortes de playlists :

- une **playlist locale** est enregistrée sur votre appareil, et vous pouvez la
  modifier ;
- une **playlist en ligne** appartient à son service ; PipePipe ne fait que
  l'afficher.

**Le tri par date de mise en ligne n'existe pas.** YouTube indique seulement « il y a
1 an », PipePipe ne peut donc pas trier correctement les vieilles vidéos. Vous pouvez
trier par ordre d'origine, par durée ou par nom ; voyez
[Trier une liste](/fr/user-guide/core-features#trier-une-liste).

**Une playlist en ligne est incomplète.** Descendez jusqu'au bout pour charger la
suite, ou activez **Paramètres > Avancé > Charger la liste de lecture complète**.

## Historique et positions

- **Une vidéo recommence toujours au début.** Vérifiez **Reprendre la lecture** dans
  **Paramètres > Historique et cache**, et que **Toujours commencer la lecture depuis le début** est désactivé dans
  **Paramètres > Avancé**.
- **Vous ne pouvez pas marquer toute une chaîne comme vue.** Cela n'existe pas dans
  PipePipe.
- **Pour retirer beaucoup d'entrées,** ouvrez l'historique, puis le menu **⋮** : vous
  pouvez filtrer par date, sélectionner plusieurs éléments ou tout effacer.

## Signaler un problème de bibliothèque

```text
Version de PipePipe et appareil (avec sa mémoire) :
Playlist locale ou en ligne ? Adresse de la chaîne ou de la playlist :
Nombre d'abonnements :
Mode rapide activé ou non :
Ce que vous voyez, et le rapport d'erreur s'il y en a un :
```

Ne publiez pas la liste complète de vos abonnements.

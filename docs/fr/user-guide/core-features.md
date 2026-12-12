# Ce que PipePipe vous permet de faire

PipePipe réunit plusieurs services vidéo et audio dans une seule application
Android. Ce que vous pouvez regarder ou télécharger dépend du service et de ce
qu'il met à disposition à ce moment-là.

## La confidentialité, concrètement

Vous n'avez pas besoin de compte PipePipe, et PipePipe ne synchronise pas votre
bibliothèque avec un cloud PipePipe. Vos abonnements, votre historique, vos
playlists locales et vos réglages restent sur l'appareil.

Ça ne rend pas la navigation anonyme pour autant : pour rechercher, ouvrir ou
lire un contenu, PipePipe doit contacter le service choisi. Celui-ci voit donc
les requêtes provenant de votre connexion. Une connexion facultative ou les
fonctions qui utilisent la WebView génèrent aussi leurs propres requêtes. La
page [WebView et lecture protégée](/fr/issues/webview) explique le cas de
YouTube.

## Services

YouTube, BiliBili et NicoNico sont inclus. SoundCloud, Bandcamp, PeerTube et
media.ccc.de sont des [plugins](./plugins) que vous ajoutez depuis les réglages. Chaque
service a ses propres menus, et un changement sur un site ne casse pas les autres.

Sur la page d'une chaîne YouTube, les onglets montrent les vidéos, les Shorts, les
directs, les playlists, et les **Cours** quand la chaîne en publie. L'onglet **Releases**
de YouTube s'appelle **Albums**. Choisissez les onglets dans **Paramètres > Apparence >
Onglets de chaîne**.

## Regarder et écouter

- Continuez à écouter en arrière-plan ou regardez dans une fenêtre flottante.
- Changez la qualité [pendant la lecture](./settings-player#changer-la-qualite-pendant-la-lecture),
  et voyez [quelle résolution vous obtenez](./settings-player#quelle-resolution-vous-obtenez).
- Envoyez une vidéo de votre téléphone vers votre TV : voyez [Lire sur votre TV](./casting).
- Choisissez la qualité audio que PipePipe préfère, du débit le plus élevé au
  plus léger ; voir [Qualité audio préférée](./settings-player#qualite-audio-preferee).
- Les formats vidéo disponibles dépendent du service et de votre appareil.
  Activer AV1, VP9 ou un autre format avancé ne garantit pas qu'Android saura le
  décoder ; le [guide des réglages du lecteur](./settings-player) explique quoi
  essayer si l'image saccade ou ne démarre pas.
- En plein écran, pincez pour zoomer et verrouillez les commandes tactiles ;
  voir [Gestes de lecture](./playback-gestures).
- Faites reculer ou avancer la vidéo avec les boutons de la notification et des
  casques Bluetooth au lieu de changer de vidéo ; voir
  [Retour/avance rapide au lieu de précédent/suivant](./settings-player#retour-avance-rapide-au-lieu-de-precedent-suivant).

### Chat en direct et danmaku

Sur un direct YouTube avec chat, l'onglet **Chat** sous la vidéo affiche les
messages au fur et à mesure.

![L'onglet Chat d'un direct, messages floutés](/screenshots/pipepipe-chat-tab-5.5.0-api36.png)

*Capture de référence : Android 16/API 36. Les messages sont floutés ici parce
qu'ils appartiennent à d'autres spectateurs.*

**Paramètres > Apparence > Afficher le chat en direct et les danmaku comme
chat** décide comment les commentaires s'affichent. Activé (par défaut), le chat
YouTube et les danmaku apparaissent dans ce panneau de chat. Désactivé, tout
défile sur la vidéo sous forme de danmaku, comme sur BiliBili et NicoNico.
**Paramètres des danmaku**, juste en dessous, change l'apparence des
commentaires défilants, quel que soit le mode. Vous pouvez aussi masquer
l'onglet Chat dans **Paramètres > Apparence > Onglets vidéo**.

## Personnaliser l'application

- Utilisez SponsorBlock pour passer les segments signalés, comme les messages
  sponsorisés. Quand vous marquez vous-même un segment, vous pouvez taper ses
  heures de début et de fin au lieu de mettre en pause pile au bon moment ; voir
  [SponsorBlock : saisir une heure](#sponsorblock-saisir-une-heure).
- Utilisez DeArrow pour remplacer les titres et miniatures YouTube racoleurs ;
  voir [DeArrow](./settings-reference#dearrow).
- Choisissez la langue audio préférée dans **Paramètres > Contenu** ;
  **Original** garde la piste d'origine quand une vidéo en propose plusieurs.
- Masquez les Shorts, le contenu payant, les premières à venir ou les vidéos
  correspondant à vos filtres. Les filtres par mots-clés acceptent les
  expressions régulières, les chaînes peuvent être bloquées par identifiant, et
  les commentaires peuvent aussi être filtrés ; voir
  [Filtre de contenu](./settings-reference#filtre-de-contenu).
- Classez vos abonnements dans des groupes locaux et créez des playlists
  locales.

### Sélectionner plusieurs éléments à la fois

Les listes comme les vidéos d'une chaîne, les playlists, vos playlists locales,
l'historique et les résultats de recherche ont une entrée **Sélection multiple**
dans leur menu **⋮**. Touchez les éléments voulus, puis utilisez la barre du
haut : **Tout sélectionner**, **Ajouter à la liste de lecture**, et dans le menu
**⋮** **Télécharger**, **Mettre en file d'attente**, **Commencer la lecture en
arrière-plan** ou **Inverser la sélection**.

![Passer en sélection multiple sur une chaîne, sélectionner trois vidéos et ouvrir le menu des actions](/screenshots/pipepipe-multiselect-5.5.0-api36.gif)

Dans l'une de vos playlists locales, le menu propose aussi **Supprimer**,
**Déplacer vers le haut** et **Déplacer vers le bas**. Le déplacement ne
fonctionne que si la playlist est triée dans son ordre **Original**.

![Actions de la sélection multiple dans une playlist locale, avec Déplacer vers le haut et Déplacer vers le bas](/screenshots/pipepipe-local-playlist-multiselect-5.5.0-api36.png)

### Trier une liste

Le bouton **Trier** d'une playlist locale propose l'ordre original (et son
inverse), la durée et le nom, en ordre croissant ou décroissant.

![Options de tri d'une playlist locale](/screenshots/pipepipe-sort-5.5.0-api36.png)

La comparaison des noms dépend de **Paramètres > Avancé > Ordre de tri par
nom** : anglais (sans tenir compte des majuscules, par défaut), chinois
(pinyin), japonais ou coréen.

### Appui long sur une vidéo

Appuyez longuement sur une vidéo dans une liste pour ouvrir son menu. En plus
des actions de lecture, de téléchargement et de playlist, il permet de
**S'abonner à la chaîne** ou d'**Ajouter la chaîne à la liste de blocage** sans
ouvrir la chaîne.

![Menu d'appui long d'une vidéo avec S'abonner à la chaîne et Ajouter la chaîne à la liste de blocage](/screenshots/pipepipe-item-menu-5.5.0-api36.png)

### SponsorBlock : saisir une heure

Dans l'onglet **SponsorBlock** sous une vidéo, les deux heures entre **Commencer**
et **Fin** forment le segment que vous marquez. Touchez une heure encore vide
pour la taper ; une fois l'heure définie, un toucher y fait sauter la lecture et
un appui long permet de la retaper. Utilisez le format `[[h:]m:]s`, par exemple
`1:23:45.5`. Le champ part de la position de lecture actuelle.

![Fenêtre Entrer l'heure de début dans l'onglet SponsorBlock](/screenshots/pipepipe-sponsorblock-enter-time-5.5.0-api36.png)

## Téléchargements et bibliothèque

Téléchargez les formats audio ou vidéo proposés, choisissez où les enregistrer
et téléchargez des playlists ou le contenu d'une chaîne lorsque le service le
permet. Les options de téléchargement peuvent différer de la lecture normale ;
en cas d'échec, consultez le [guide des téléchargements](/fr/issues/downloads).

Vos abonnements, playlists et historique peuvent être enregistrés automatiquement, chaque
jour ou chaque semaine ; voyez
[Sauvegarde et restauration](./backup-and-restore#sauvegarder-automatiquement).

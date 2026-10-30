# Gestes de lecture

La plupart des gestes se font directement sur le lecteur vidéo. Vous pouvez
activer ou désactiver chacun d'eux dans **Paramètres > Paramètres des gestes**.

<div class="screenshot-callout" role="img" aria-label="Réglages des gestes avec Pinch to zoom et Lock screen button mis en évidence">
  <img src="/screenshots/pipepipe-gestures-5.5.0-api36.png" alt="Réglages des gestes de PipePipe sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="1630" width="1056" height="240" rx="28" />
    <circle class="callout-number" cx="760" cy="1630" r="42" /><text x="760" y="1630">1</text>
    <rect class="callout-box" x="12" y="1880" width="1056" height="215" rx="28" />
    <circle class="callout-number" cx="760" cy="1880" r="42" /><text x="760" y="1880">2</text>
  </svg>
</div>

*Capture de référence : Android 16/API 36, application en anglais. **1** est le
pincement pour zoomer ; **2** affiche le bouton de verrouillage en plein écran.*

## Les gestes de base

- **Entrer ou sortir du plein écran :** balayez vers le haut ou le bas sur la
  vidéo. (**Contrôle gestuel en plein écran**, activé par défaut.)
- **Régler la luminosité :** balayez vers le haut ou le bas sur le côté
  **gauche** de l'écran. (**Contrôle de la luminosité par geste**, activé par
  défaut.)
- **Régler le volume :** balayez vers le haut ou le bas sur le côté **droit** de
  l'écran. (**Contrôle du volume par geste**, activé par défaut.)
- **Avancer ou reculer :** balayez vers la droite pour avancer, vers la gauche
  pour reculer. (**Glisser pour chercher**, activé par défaut.)
- **Changer la vitesse de lecture :** balayez au milieu de la vidéo.
  (**Balayez pour contrôler la vitesse de lecture**, désactivé par défaut.) Ce
  geste remplace celui du plein écran : c'est l'un ou l'autre, pas les deux.

## Pincer pour zoomer

En plein écran, pincez la vidéo avec deux doigts pour zoomer. Une fois zoomé,
faites glisser un doigt pour vous déplacer dans l'image, et touchez deux fois
pour revenir à l'affichage normal.

![Pincer la vidéo en plein écran pour zoomer, puis revenir](/screenshots/pipepipe-pinch-zoom-5.5.0-api36.gif)

- **Défaut :** Activé
- Uniquement en plein écran, pas dans le lecteur popup.

## Bouton de verrouillage

En plein écran, le cadenas sur le côté du lecteur verrouille les commandes
tactiles : une pression dans la poche ou sur le bord de l'écran ne met plus en
pause, ne fait plus avancer la vidéo et ne quitte plus le plein écran. Touchez
de nouveau le cadenas pour déverrouiller. Le réglage s'appelle **Lock screen
button**, il n'est pas encore traduit dans l'application.

![Verrouiller le lecteur en plein écran : les touchers et balayages sont ignorés jusqu'à ce que le cadenas soit touché de nouveau](/screenshots/pipepipe-lock-screen-5.5.0-api36.gif)

Quand le lecteur est verrouillé, seul le cadenas ouvert reste à l'écran. Les
touchers ne font plus réapparaître les commandes, et les balayages ne font plus
sortir du plein écran.

- **Défaut :** Activé (le bouton est affiché)

## Balayer vers le bas pour réduire

Balayez vers le bas sur le lecteur pour le réduire dans le mini-lecteur.

- **Options :** Désactivé, Uniquement hors plein écran, En plein écran et en dehors.
- **Défaut :** Uniquement hors plein écran

Le choix **En plein écran et en dehors** reprend le balayage utilisé par les gestes
de plein écran et de vitesse de lecture : gardez **Uniquement hors plein écran**
si vous voulez conserver ces gestes en plein écran.

## Durée d'avance rapide/retour rapide

La longueur du saut quand vous touchez deux fois un côté du lecteur. Le même pas
sert aux boutons de retour et d'avance rapides quand
[Retour/avance rapide au lieu de précédent/suivant](./settings-player#retour-avance-rapide-au-lieu-de-precedent-suivant)
est activé.

- **Options :** 5, 10, 15, 20, 25, 30 secondes.
- **Défaut :** 10 secondes

## Appuyer longuement pour accélérer la lecture

Appuyez longuement sur la vidéo pour la lire plus vite tant que votre doigt
reste posé.

- **Options :** de 0.1x à 5x, ou la désactivation du geste.
- **Défaut :** 3x

## Tirer pour actualiser

Tirez vers le bas en haut du fil pour l'actualiser.

- **Défaut :** Activé

## Action de balayage vers la droite dans les playlists locales

Ce qui se passe quand vous balayez un élément vers la droite dans l'une de vos
playlists locales.

- **Options :** Supprimer, Mettre en file d'attente, Désactivé.
- **Défaut :** Supprimer

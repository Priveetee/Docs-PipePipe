# PipePipe sur une TV

PipePipe fonctionne sur Android TV, sur Google TV et sur la plupart des boîtiers
et clés Android. Il n'y a pas de version séparée : vous installez la même app que
sur un téléphone.

## Quel fichier installer

Beaucoup de boîtiers et de clés TV demandent le fichier **armeabi-v7a**, même
récents, parce que leur système est en 32 bits. Si Android refuse `arm64-v8a`,
prenez `armeabi-v7a`. Voyez
[Installation](/fr/user-guide/installation#quel-fichier-telecharger).

La TV doit avoir **Android 7.0 ou plus récent**.

## Utiliser la télécommande

- **Afficher les commandes :** appuyez sur une direction. Le bouton pause est
  sélectionné.
- **Avancer dans la vidéo :** appuyez sur **bas** pour atteindre la barre de
  temps, puis sur **gauche** ou **droite**.
- **Passer en plein écran :** appuyez encore sur **bas** pour sélectionner le
  bouton plein écran, en bas à droite, puis sur **OK**.
- **Changer la qualité ou la vitesse :** appuyez sur **haut**, deux fois si
  besoin, jusqu'à ce que la résolution soit encadrée. Appuyez sur **droite** pour
  atteindre la vitesse (**1x**), et sur **OK** pour ouvrir le choix.
- **Quitter le plein écran :** appuyez une fois sur **Retour** pour masquer les
  commandes, et une seconde fois pour sortir.

<div class="screenshot-callout wide" role="img" aria-label="Lecteur sur une TV avec le bouton plein écran sélectionné">
  <img src="/screenshots/pipepipe-tv-fullscreen-button-5.6.2-api36.png" alt="Lecteur PipePipe sur une TV">
  <svg viewBox="0 0 1200 700" aria-hidden="true">
    <rect class="callout-box" x="1078" y="450" width="100" height="100" rx="16" />
    <circle class="callout-number" cx="1128" cy="420" r="30" /><text x="1128" y="420">1</text>
  </svg>
</div>

***1** est le bouton plein écran ; le cadre blanc montre ce qui est sélectionné.*

Vous pouvez aussi [envoyer une vidéo depuis votre téléphone](/fr/user-guide/casting),
ce qui évite de taper une recherche à la télécommande.

## Écran noir en plein écran

Vous entendez le son, mais l'image est noire après le passage en plein écran.

1. Mettez PipePipe à jour : une ancienne version avait ce problème sur beaucoup
   de TV.
2. Ouvrez **Paramètres > Avancé** et désactivez **Démarrer le lecteur principal en
   plein écran**.
3. Si l'écran reste noir, ouvrez **Paramètres > Avancé > Paramètres ExoPlayer** et
   activez **Désactiver le tunneling média**.
4. Fermez complètement la vidéo, puis rouvrez-la.

Certains appareils lents restent noirs quelques secondes avant que l'image
n'apparaisse.

## La vidéo saccade

Les boîtiers TV ont souvent un petit processeur. Essayez ces réglages un par un, en
rouvrant la vidéo après chaque changement :

1. Baissez la qualité pendant la lecture, par exemple de 1080p à 720p.
2. Ouvrez **Paramètres > Lecteur > Activer les formats avancés** et décochez
   **AV01**, puis **HEVC**.
3. Ouvrez **Paramètres > Avancé > Paramètres ExoPlayer** et activez **Désactiver
   le tunneling média**.

Si le 720p passe bien, choisissez-le comme
[résolution par défaut](/fr/user-guide/settings-player#resolution-par-defaut).

## Le petit lecteur du bas ne se laisse pas sélectionner

Quand vous quittez une vidéo, elle continue dans une barre en bas de l'écran. Avec
une télécommande, Android ne permet pas toujours d'aller sur cette barre. Rouvrez
plutôt la vidéo depuis l'**Historique** : elle reprend où elle en était.

## Un rectangle blanc reste à l'écran

Ce défaut d'affichage est corrigé. Mettez PipePipe à jour.

## Signaler un problème sur TV

Ici, le modèle de l'appareil compte beaucoup. Une courte vidéo de l'écran, filmée
avec un téléphone, en dit souvent plus qu'une longue description.

```text
Version de PipePipe :
Modèle de TV ou de boîtier / version d'Android :
Résolution et format de la vidéo :
Démarrage en plein écran, tunneling média (activés ou non) :
Touches utilisées, une par une :
```

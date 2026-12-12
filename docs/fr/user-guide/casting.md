# Lire sur votre TV ou un autre appareil

PipePipe peut envoyer une vidéo de votre téléphone vers un autre appareil qui
utilise aussi PipePipe, par exemple une TV. Votre téléphone devient alors la
télécommande.

Cela ne marche que de PipePipe à PipePipe. Chromecast, DLNA et Kodi ne sont pas
pris en charge.

## Ce qu'il vous faut

- PipePipe installé sur les deux appareils, et ouvert sur celui qui reçoit.
- Les deux appareils sur le même réseau domestique. Un Wi-Fi invité ou un VPN les
  empêche souvent de se voir.
- Pour une vidéo d'un service en plugin, comme PeerTube, le même plugin sur
  l'appareil qui reçoit.

Sur une TV, la réception est déjà autorisée. Sur un téléphone ou une tablette,
activez-la d'abord : **Paramètres > Avancé > Recevoir des diffusions d'autres
appareils PipePipe**.

## Envoyer une vidéo

1. Sur votre téléphone, ouvrez la vidéo.
2. Touchez la petite flèche à côté du titre pour afficher tous les boutons.
3. Touchez **Caster vers PipePipe**.

<div class="screenshot-callout" role="img" aria-label="Page vidéo avec la flèche à côté du titre et le bouton Caster vers PipePipe surlignés">
  <img src="/screenshots/pipepipe-video-actions-5.6.2-api36.png" alt="Boutons sous le titre d’une vidéo">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="960" y="742" width="110" height="118" rx="28" />
    <circle class="callout-number" cx="1015" cy="742" r="42" /><text x="1015" y="742">1</text>
    <rect class="callout-box" x="800" y="1210" width="268" height="145" rx="28" />
    <circle class="callout-number" cx="934" cy="1210" r="42" /><text x="934" y="1210">2</text>
  </svg>
</div>

***1** affiche ou masque les boutons. **2** cherche les autres appareils.*

4. Choisissez l'appareil dans la liste.
5. La première fois, l'appareil qui reçoit affiche un code à quatre chiffres
   pendant quelques secondes. Tapez-le sur votre téléphone. Il n'est plus demandé
   ensuite.

En plein écran, le même bouton se trouve dans le menu qui s'ouvre avec la flèche
en haut à droite du lecteur.

## Piloter la lecture

![Télécommande affichée sur le téléphone pendant que l’autre appareil lit la vidéo](/screenshots/pipepipe-cast-remote-5.6.2-api36.png)

Depuis votre téléphone, vous pouvez mettre en pause, avancer dans la vidéo, passer
à la précédente ou à la suivante, changer la vitesse et répéter. Pour le volume,
utilisez la télécommande de la TV ou les boutons de l'appareil qui reçoit.

- **Fermer** masque la télécommande ; la vidéo continue. Pour la rouvrir, ouvrez
  la file d'attente et choisissez **Télécommande PipePipe** dans son menu.
- **Se déconnecter** arrête le pilotage de l'appareil.

## Si cela ne marche pas

| Ce que vous voyez | Ce qu'il faut faire |
| --- | --- |
| L'appareil n'est pas dans la liste | Ouvrez PipePipe dessus. Vérifiez que les deux sont sur le même Wi-Fi, coupez le VPN et, sur un téléphone ou une tablette, vérifiez que la réception est activée. |
| Le code est faux | Recommencez et lisez le nouveau code sur l'appareil qui reçoit. |
| Trop de codes faux | Fermez complètement PipePipe sur l'appareil qui reçoit, rouvrez-le, puis réessayez. |
| L'appareil n'a pas le plugin | Installez le [plugin](./plugins) sur l'appareil qui reçoit aussi. |
| L'appareil n'a pas pu charger la vidéo | Essayez d'ouvrir la vidéo directement sur cet appareil. Si elle échoue aussi, le problème vient de la [lecture](/fr/issues/youtube-playback), pas de la diffusion. |
| La connexion est perdue | Touchez **Se reconnecter**. |

La réception garde un petit service actif tant que PipePipe est ouvert, ce qui
consomme un peu de batterie. Désactivez le réglage sur les appareils qui ne
reçoivent jamais rien.

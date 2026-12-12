# Arrière-plan, popup, plein écran et file

## Ajouter une vidéo à la file d'attente

Faites un appui long sur la vidéo dans une liste, puis choisissez **Mettre en file
d'attente**. L'entrée apparaît quand quelque chose est déjà en lecture.

![Menu ouvert par un appui long sur une vidéo](/screenshots/pipepipe-item-menu-5.5.0-api36.png)

L'appui long sur les boutons **Fond** et **Popup** n'ajoute plus à la file : ce
raccourci a été retiré volontairement.

Pendant une écoute en arrière-plan, touchez la notification, ou le bouton de la
file dans le petit lecteur, pour ouvrir la file d'attente. La vitesse, la
répétition et la lecture aléatoire s'y trouvent aussi.

## La lecture en arrière-plan s'arrête

- **Au bout d'un moment, écran éteint.** Android ferme des apps pour économiser la
  batterie. Dans les paramètres d'Android, ouvrez **Applications > PipePipe >
  Batterie** et choisissez **Sans restriction**. Le nom change selon la marque du
  téléphone.
- **Quand vous quittez l'app.** Vérifiez **Paramètres > Lecteur > Minimiser en cas
  de changement d'application** : le réglage doit être sur le lecteur en
  arrière-plan ou popup.
- **Une notification indique que PipePipe attend YouTube.** YouTube impose un
  délai ; la lecture reprend toute seule. Voyez
  [Un compte à rebours apparaît avant la vidéo](./youtube-playback#un-compte-a-rebours-apparait-avant-la-video).

## Plein écran

### Une bande grise reste sur le côté

Cela arrive sur certains téléphones et tablettes quand la rotation automatique
d'Android est désactivée. Tournez le téléphone, touchez l'icône de rotation
qu'Android affiche, puis le bouton plein écran de PipePipe. Activer la rotation
automatique évite aussi le problème.

### Les commandes ralentissent ou ne répondent plus

Quittez le plein écran, puis revenez-y. Si cela arrive souvent, ouvrez
**Paramètres > Avancé > Paramètres ExoPlayer** et essayez **Désactiver le
tunneling média**.

### PipePipe plante en passant en plein écran

Ouvrez **Paramètres > Avancé > Paramètres ExoPlayer**. Activez **Toujours
utiliser le contournement de réglage de la surface de sortie vidéo d'ExoPlayer**,
puis réessayez. Si l'app plante encore, activez aussi **Désactiver le tunneling
média**. Ce problème dépend de l'appareil.

### La vidéo ne pivote pas

- **Faire pivoter le plein écran selon l'orientation de la vidéo** tourne l'écran
  pour suivre la vidéo.
- **Basculer automatiquement en plein écran lors de la rotation** ne marche que si
  la rotation automatique d'Android est activée.

Les deux sont dans **Paramètres > Lecteur**.

Sur une TV, voyez [PipePipe sur une TV](./tv).

## Des gestes qui surprennent

- **Un double appui annule le zoom au lieu d'avancer.** Quand l'image est
  agrandie, un double appui revient à la taille normale. Dézoomez d'abord, ou
  désactivez **Paramètres > Paramètres des gestes > Pincer pour zoomer**.
- **La vidéo saute des passages toute seule.** Touchez la vitesse (**1x**) dans le
  lecteur et vérifiez que **Avance rapide pendant les silences** est désactivé.
  Regardez ensuite [SponsorBlock](/fr/user-guide/settings-reference#donnees-locales-et-filtres),
  qui passe les segments signalés par d'autres utilisateurs.
- **Reculer de quelques secondes ramène au tout début.** Désactivez **Paramètres >
  Avancé > Utiliser la recherche approximative rapide**, puis essayez un autre
  format ou une autre résolution. Sur certains appareils, le problème reste
  présent près du début de la vidéo.
- **Un glissement ne fait rien, ou en fait trop.** Voyez les
  [Gestes de lecture](/fr/user-guide/playback-gestures).

## Fenêtre popup

Quand le popup est ouvert, certaines fenêtres d'autres apps peuvent ne plus réagir
au toucher, par exemple un message de confirmation ou une liste de choix. Déplacer
le popup n'y change rien : fermez-le, répondez au message, puis rouvrez-le.

Sur la plupart des téléphones, Android demande la première fois l'autorisation
d'afficher par-dessus les autres apps. Sans elle, le popup ne peut pas s'ouvrir.

## Un lien s'ouvre dans le mauvais lecteur

**Paramètres > Lecteur > Action préférée 'ouvrir'** concerne les liens qui viennent
d'une **autre app**, comme un navigateur ou une messagerie. Il ne change rien quand
vous touchez une vidéo dans PipePipe.

Si le lien ouvre l'app YouTube ou le navigateur au lieu de PipePipe, ouvrez les
paramètres d'Android, puis **Applications > PipePipe > Ouvrir par défaut**, et
autorisez les liens YouTube. Vous pouvez aussi utiliser **Partager** et choisir
PipePipe.

## Signaler un problème de lecteur

Donnez l'adresse de la vidéo, puis les étapes exactes, une par une : le lecteur
utilisé, ce que vous avez touché, si le téléphone était vertical ou horizontal, et
ce qui s'est passé. Un court enregistrement de l'écran aide, s'il ne montre aucune
notification privée.

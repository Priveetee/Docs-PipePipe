# Image, son et Android Auto

## L'image saccade, se fige ou reste noire

Le son continue souvent normalement. Votre appareil a du mal à décoder cette vidéo,
ou à l'afficher. Essayez ces gestes un par un, en rouvrant la vidéo après chaque
changement :

1. Mettez PipePipe à jour. Une ancienne version affichait une image saccadée et
   sans son, et c'est corrigé.
2. Baissez la
   [qualité pendant la lecture](/fr/user-guide/settings-player#changer-la-qualite-pendant-la-lecture),
   par exemple à 720p.
3. Ouvrez **Paramètres > Lecteur > Activer les formats avancés** et décochez
   **AV01**. Si cela ne suffit pas, décochez **HEVC**, puis **VP9**.
4. Ouvrez **Paramètres > Avancé > Paramètres ExoPlayer** et activez **Désactiver le
   tunneling média**.
5. Redémarrez le téléphone. Android peut bloquer son propre décodeur vidéo
   jusque-là.

Si l'un d'eux ne change rien, remettez-le comme avant d'essayer le suivant.

### Seulement à grande vitesse

Au-dessus de 2x, avec une résolution supérieure à 720p, certains appareils ne
suivent plus. Baissez la résolution, ou décochez **AV01** et **VP9** comme
expliqué plus haut.

### Il n'y a pas de son

Vérifiez le volume multimédia d'Android, puis le bouton muet du lecteur. Si une
seule vidéo est muette, ouvrez le menu du lecteur et regardez la piste audio : une
autre langue a peut-être été choisie.

Sur BiliBili, décochez **HEVC** si la vidéo ne démarre pas ; voyez [Comptes et
services](./accounts-and-services#bilibili-et-niconico).

Sur une TV ou un boîtier, voyez [PipePipe sur une TV](./tv).

## Vous avez un rapport d'erreur

Ouvrez le rapport et cherchez `MediaCodec`. Si le mot y est, le problème vient du
décodeur vidéo de votre appareil, pas de votre connexion ni de YouTube. Repérez
dans votre rapport l'un des textes ci-dessous, et n'essayez que la solution de
cette ligne. Sur téléphone, faites glisser le tableau pour voir la dernière
colonne.

| Élément du rapport | Ce qu'il signifie | Premier essai |
| --- | --- | --- |
| `video/av01` ou codec commençant par `av01` | Le flux sélectionné utilise AV1. | Désactivez **AV01** dans **Paramètres > Lecteur > Activer les formats avancés**, rouvrez la vidéo et essayez VP9 ou AVC. |
| `video/x-vnd.on2.vp9` | Le flux sélectionné utilise VP9. | Essayez AVC ou une résolution inférieure. |
| `video/avc` | Le flux sélectionné utilise H.264/AVC. | Essayez une résolution inférieure, puis le contournement MediaCodec correspondant si son marqueur apparaît dans la trace. |
| `format_supported=NO_EXCEEDS_CAPABILITIES` | Le flux dépasse les capacités annoncées par Android pour ce décodeur. | Sélectionnez une résolution inférieure ou un autre codec. |
| `format_supported=YES` suivi de `MediaCodecVideoDecoderException` | Android a annoncé la compatibilité, mais le décodeur a tout de même échoué pendant l'exécution. | Changez d'abord de codec ; `YES` ne garantit pas un décodage stable. |
| `The surface has been released` ou `setOutputSurface` | Android a perdu ou modifié la surface vidéo pendant la configuration du décodeur. | Activez le contournement de surface ci-dessous. |
| `AsynchronousMediaCodecAdapter` ou `AsynchronousMediaCodecBufferEnqueuer` | L'échec est passé par la file asynchrone de MediaCodec. | Testez le contournement de file asynchrone ci-dessous. |
| `InvalidResponseCodeException: Response code: 403` | YouTube a refusé une requête média avant son arrivée au décodeur. | Suivez [Lecture et extraction YouTube](./youtube-playback) ; changer de codec ne corrige pas cette erreur. |

### Votre vidéo s'arrête après un moment avec une erreur AV1

Si votre rapport contient les trois lignes ci-dessous, vous êtes au bon endroit.
C'est exactement le cas signalé dans
[#2727](https://github.com/InfinityLoop1308/PipePipe/issues/2727) :

```text
video/av01, av01.0.08M.08
format_supported=YES
Decoder failed: c2.android.av1-dav1d.decoder
```

En clair, PipePipe a choisi une vidéo AV1 en 1080p. Android a commencé à la lire
avec son décodeur logiciel `c2.android.av1-dav1d.decoder`, puis ce décodeur s'est
arrêté en cours de lecture. Le plus simple est donc de demander à PipePipe
d'utiliser VP9 à la place.

Cette manipulation ne supprimera ni vos vidéos, ni vos abonnements, ni vos
réglages. Vous pourrez toujours regarder les mêmes vidéos ; PipePipe évitera
simplement leur version AV1.

#### Désactiver AV1, étape par étape

1. Depuis l'écran principal de PipePipe, repérez le bouton **☰** en haut à
   gauche et appuyez dessus. Les captures affichent les noms anglais parce que
   l'application utilisée pour ce guide est réglée en anglais.

<div class="screenshot-callout" role="img" aria-label="Écran principal de PipePipe avec le bouton du menu surligné">
  <img src="/screenshots/pipepipe-home-5.5.0-api36.png" alt="Écran principal de PipePipe montrant le bouton du menu en haut à gauche sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="8" y="140" width="146" height="146" rx="24" />
    <path class="callout-arrow" d="M 280 380 L 120 260 M 183 270 L 120 260 L 151 315" />
    <circle class="callout-number" cx="280" cy="380" r="42" /><text x="280" y="380">1</text>
  </svg>
</div>

2. Le menu latéral s'ouvre. Appuyez sur **Paramètres**, tout en bas de la liste.

<div class="screenshot-callout" role="img" aria-label="Menu latéral de PipePipe avec Paramètres surligné">
  <img src="/screenshots/pipepipe-drawer-settings-5.5.0-api36.png" alt="Menu latéral de PipePipe montrant Settings sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="30" y="1365" width="710" height="145" rx="28" />
    <path class="callout-arrow" d="M 840 1440 L 750 1437 M 790 1405 L 750 1437 L 792 1470" />
    <circle class="callout-number" cx="840" cy="1440" r="42" /><text x="840" y="1440">2</text>
  </svg>
</div>

3. Vous arrivez sur la liste des réglages. Appuyez sur **Lecteur** ou **Player**.

<div class="screenshot-callout" role="img" aria-label="Écran Paramètres de PipePipe avec Lecteur surligné">
  <img src="/screenshots/pipepipe-settings-5.6.2-api36.png" alt="Écran Paramètres de PipePipe montrant Player sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="295" width="1056" height="140" rx="28" />
    <path class="callout-arrow" d="M 900 540 L 980 440 M 930 470 L 980 440 L 968 500" />
    <circle class="callout-number" cx="900" cy="540" r="42" /><text x="900" y="540">3</text>
  </svg>
</div>

4. Appuyez sur la ligne **Activer les formats avancés**. Vous pouvez toucher le
   texte ou la description grise : toute la zone est un bouton.

<div class="screenshot-callout" role="img" aria-label="Paramètres du Lecteur avec Activer les formats avancés surligné">
  <img src="/screenshots/pipepipe-player-5.5.0-api36.png" alt="Paramètres du Lecteur de PipePipe montrant Enable advanced formats sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="895" width="1056" height="470" rx="28" />
    <path class="callout-arrow" d="M 890 1440 L 990 1370 M 932 1385 L 990 1370 L 968 1428" />
    <circle class="callout-number" cx="890" cy="1440" r="42" /><text x="890" y="1440">4</text>
  </svg>
</div>

5. Regardez la case devant **AV01**. Si elle est rouge et cochée comme sur cette
   image, appuyez une fois sur la ligne **AV01**. Ne touchez pas à **VP9** pour
   ce premier essai.

<div class="screenshot-callout" role="img" aria-label="Fenêtre Formats avancés avec AV01 activé et surligné">
  <img src="/screenshots/pipepipe-advanced-formats-av01-on-5.5.0-api36.png" alt="Fenêtre Formats avancés de PipePipe avec une case rouge cochée devant AV01 sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="60" y="1085" width="960" height="142" rx="24" />
    <path class="callout-arrow" d="M 935 1310 L 900 1235 M 889 1283 L 900 1235 L 930 1275" />
    <circle class="callout-number" cx="935" cy="1310" r="42" /><text x="935" y="1310">5</text>
  </svg>
</div>

6. La case devant **AV01** doit maintenant être vide. Appuyez sur **OK** pour
   enregistrer. Si vous appuyez sur **Annuler** ou **Cancel**, PipePipe ne gardera
   pas la modification.

<div class="screenshot-callout" role="img" aria-label="Fenêtre Formats avancés avec AV01 désactivé et OK surligné">
  <img src="/screenshots/pipepipe-advanced-formats-av01-off-5.5.0-api36.png" alt="Fenêtre Formats avancés de PipePipe avec une case vide devant AV01 et le bouton OK sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="60" y="1085" width="960" height="142" rx="24" />
    <path class="callout-arrow" d="M 940 1000 L 900 1075 M 940 1040 L 900 1075 L 910 1030" />
    <circle class="callout-number" cx="940" cy="1000" r="42" /><text x="940" y="1000">6</text>
    <rect class="callout-box" x="790" y="1490" width="195" height="162" rx="24" />
    <path class="callout-arrow" d="M 730 1730 L 820 1655 M 768 1670 L 820 1655 L 800 1705" />
    <circle class="callout-number" cx="730" cy="1730" r="42" /><text x="730" y="1730">7</text>
  </svg>
</div>

7. Revenez à la vidéo. Si son lecteur était déjà ouvert, quittez-le avec le
   bouton Retour, puis ouvrez de nouveau la vidéo. Elle devrait maintenant
   utiliser VP9. Il est inutile de vider le cache, de supprimer vos données ou
   de réinstaller PipePipe.

Essayez d'abord en 1080p, puis en 720p si nécessaire. Si la même erreur revient,
ouvrez de nouveau la liste des formats, décochez aussi VP9 et HEVC, laissez AV01
décoché, puis appuyez sur **OK**. PipePipe utilisera alors AVC ; réessayez en
720p. Si cela échoue encore, envoyez le nouveau rapport : le nom du codec nous
dira si PipePipe a bien changé de décodeur.

#### Pourquoi cette manipulation fonctionne

AV1 est désactivé dans les réglages d'origine. Si vous l'avez activé, PipePipe le
choisit actuellement avant VP9, HEVC et AVC pour une même résolution. Le repli
d'ExoPlayer ne peut pas passer automatiquement de la vidéo AV1 à la vidéo VP9
après un plantage en cours de lecture. Décochez AV01 pour que PipePipe choisisse
un autre flux dès l'ouverture de la vidéo.

### Deux réglages pour les cas rares

Dans **Paramètres > Avancé > Paramètres ExoPlayer**, deux options contournent les
défauts de certains appareils. Activez-en une seule à la fois, et seulement si
votre rapport contient le texte correspondant du tableau ci-dessus.

- **Désactiver la mise en file d'attente asynchrone de MediaCodec** peut rendre la lecture moins fluide.
- **Toujours utiliser le contournement de réglage de la surface de sortie vidéo
  d'ExoPlayer** concerne les erreurs quand l'image change de place : plein écran,
  rotation, popup.

Fermez le lecteur et rouvrez la vidéo après chaque changement. Désactivez l'option
si elle n'a rien apporté.

## Android Auto

Android Auto masque les apps qui ne viennent pas de Google Play.

1. Sur votre téléphone, ouvrez les paramètres d'Android Auto.
2. Touchez **Version** plusieurs fois jusqu'à ce que le mode développeur soit
   proposé, et acceptez.
3. Dans le menu **⋮**, ouvrez **Paramètres développeur** et activez **Sources
   inconnues**.
4. Reconnectez le téléphone à la voiture.
5. Si PipePipe manque toujours, vérifiez que **Paramètres > Avancé > Désactiver
   Android Auto**
   est désactivé dans PipePipe.

## Signaler un problème d'image

Donnez le modèle de l'appareil, la version d'Android, la résolution, et joignez le
rapport d'erreur. Dites si la même vidéo passe en 480p : cela aide beaucoup.

# Configuration, mises à jour et sauvegardes

## Mettez à jour d'abord

Beaucoup de problèmes signalés sont déjà corrigés dans une version plus récente.
Comparez la vôtre avec
[GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases), mettez à
jour, redémarrez PipePipe, puis réessayez.

<div class="screenshot-callout" role="img" aria-label="Réglages Mises à jour de PipePipe avec les préversions et la vérification manuelle surlignées">
  <img src="/screenshots/pipepipe-updates-5.5.0-api36.png" alt="Réglages Mises à jour de PipePipe sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="545" width="1056" height="190" rx="28" />
    <circle class="callout-number" cx="760" cy="545" r="42" /><text x="760" y="545">1</text>
    <rect class="callout-box" x="12" y="790" width="1056" height="175" rx="28" />
    <circle class="callout-number" cx="760" cy="790" r="42" /><text x="760" y="790">2</text>
  </svg>
</div>

***1** annonce aussi les versions de test. **2** cherche une nouvelle version
tout de suite.*

Si une issue dit « fixed in beta » ou « fixed in the next version », installez
exactement la version qu'elle nomme. Faites d'abord une
[sauvegarde](/fr/user-guide/backup-and-restore), et revenez à la version stable
quand elle contient le correctif.

### La nouvelle version n'est pas proposée

- Vous avez installé depuis F-Droid ou IzzyOnDroid : ils peuvent publier un peu
  plus tard que GitHub. Attendez, ou regardez la date sur GitHub Releases.
- Vous attendez une bêta : activez **Paramètres > Mises à jour > Afficher les
  pré-versions**.
- PipePipe vous avertit, mais n'installe pas la mise à jour tout seul.
  Installez-la depuis la source utilisée la première fois.

## Problèmes d'installation

### « Application non installée » ou « Un problème est survenu lors de l'analyse du package » {#application-non-installee-ou-un-probleme-est-survenu-lors-de-l-analyse-du-package}

1. Vérifiez votre version d'Android. PipePipe demande **Android 7.0 ou plus
   récent**.
2. Vérifiez que vous avez pris le bon fichier : `arm64-v8a` pour presque tous les
   téléphones, `armeabi-v7a` pour les très vieux téléphones et beaucoup de
   boîtiers TV. La [page d'installation](/fr/user-guide/installation#quel-fichier-telecharger)
   vous aide à choisir.
3. Téléchargez le fichier de nouveau : un téléchargement interrompu donne le même
   message.

### La mise à jour est en conflit avec l'app installée

Android n'accepte une mise à jour que si elle est signée avec la même clé que
l'app installée, et il refuse une version plus ancienne que la vôtre. GitHub,
F-Droid et IzzyOnDroid publient tous PipePipe avec la même signature ; vous pouvez
donc passer de l'un à l'autre. Un fichier modifié par quelqu'un est refusé.

1. Comparez les deux numéros de version. F-Droid et IzzyOnDroid ont parfois un peu
   de retard sur GitHub.
2. Téléchargez le fichier de nouveau depuis [l'une des sources
   officielles](/fr/user-guide/installation#ou-le-trouver).
3. Toujours refusé ? Le PipePipe de votre téléphone n'est peut-être pas l'app
   officielle : [comparez sa signature](/fr/user-guide/official-app#_4-la-signature).
4. Dans ce cas, [exportez vos données](/fr/user-guide/backup-and-restore) et
   vérifiez que le fichier est bien là. Désinstallez ensuite l'app, installez le
   fichier officiel, puis importez vos données.

::: warning Désinstaller efface tout
Abonnements, historique et playlists disparaissent avec l'app. Ne désinstallez
jamais avant d'avoir un export.
:::

### Deux apps semblables après l'installation

Vous avez installé PipePipe et l'ancienne app est toujours là, sous un autre nom :
c'était une copie. Pour Android, ce sont deux apps différentes, et l'une ne met jamais
l'autre à jour. Voyez
[Vous avez installé une copie](/fr/user-guide/official-app#vous-avez-installe-une-copie).

### PipePipe se ferme dès l'ouverture

Mettez PipePipe à jour sans le désinstaller. S'il se ferme encore, signalez le problème
avec le rapport d'erreur.

## Problèmes d'import

Un import **remplace** votre historique, vos abonnements et vos playlists.
Exportez l'état actuel avant d'essayer quoi que ce soit.

- **L'import d'une sauvegarde NewPipe échoue ou plante.** Refaites un export dans
  NewPipe et importez celui-là. Un fichier qui mélange deux bases ne peut pas
  être réparé.
- **Il manque des abonnements.** Regardez à quel service ils appartiennent :
  SoundCloud, Bandcamp, PeerTube et media.ccc.de demandent un
  [plugin](/fr/user-guide/plugins).
- **La sauvegarde planifiée échoue.** Choisissez son dossier de nouveau ; voyez
  [Sauvegarde et restauration](/fr/user-guide/backup-and-restore#echec-de-la-sauvegarde-planifiee).

Il n'y a pas de synchronisation entre deux appareils. Activez la sauvegarde
planifiée, laissez une app comme Syncthing copier le dossier, et importez le
fichier sur l'autre appareil quand vous en avez besoin.

## Ce qu'il faut signaler

Ne joignez jamais une sauvegarde à une issue publique : elle contient votre
historique.

```text
Version de PipePipe et provenance :
Version d'Android et appareil :
Version installée avant :
Message exact :
Ce que vous avez fait juste avant :
```

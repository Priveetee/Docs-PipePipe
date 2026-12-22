# Lecture YouTube, réseau et connexion

Repérez d'abord votre message dans ce schéma. Chaque cas a sa section plus bas.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/fr/playback-help.svg-->
</div>

## Premiers gestes

1. **Mettez PipePipe à jour.** YouTube change souvent, et une mise à jour
   règle la plupart des pannes. Comparez votre version avec
   [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases).
2. Touchez **Réessayer** une fois. Certains échecs ne durent qu'un essai.
3. Fermez complètement PipePipe, puis rouvrez-le.
4. Essayez une autre vidéo. Si une seule échoue, allez à
   [Une seule vidéo échoue](#une-seule-video-ou-quelques-unes-echoue-alors-que-les-autres-fonctionnent).

| Ce que vous voyez | Où regarder |
| --- | --- |
| YouTube « limite les requêtes provenant de votre réseau » ou « a signalé les requêtes de votre réseau comme inhabituelles » | [YouTube limite votre réseau](#youtube-limite-votre-reseau) |
| « Sign in to confirm you're not a bot », `AntiBotException`, « got HTML, expected JSON » | [YouTube limite votre réseau](#youtube-limite-votre-reseau) |
| **Erreur réseau** sur toutes les vidéos | [Filtrage DNS](#toutes-les-videos-youtube-echouent-verifiez-le-filtrage-dns) |
| Un compte à rebours avant la vidéo | [Un compte à rebours apparaît](#un-compte-a-rebours-apparait-avant-la-video) |
| La lecture s'arrête vers 0:59 | [La lecture s'arrête avec un 403](#la-lecture-s-arrete-vers-1-minute-avec-un-403) |
| « Could not get any stream » sur toutes les vidéos | [YouTube a changé son chiffrement](#could-not-get-any-stream-sur-toutes-les-videos) |
| « Échec de l'initialisation d'Android WebView » ou « Android WebView est requis » | [WebView](./webview) |

## YouTube limite votre réseau

YouTube décide parfois que les requêtes venant de votre connexion ressemblent à
celles d'un robot. Cela peut toucher toute une rue ou tous les utilisateurs d'un
VPN. Ce n'est pas un défaut de PipePipe, et réinstaller l'app n'y change rien.

<div class="screenshot-callout" role="img" aria-label="Écran indiquant que YouTube a signalé le réseau, avec les boutons Se connecter, Réessayer et Signaler numérotés">
  <img src="/screenshots/pipepipe-network-flagged-5.6.2-api36.png" alt="Message de PipePipe quand YouTube signale votre réseau">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="395" y="1170" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1235" r="42" /><text x="740" y="1235">1</text>
    <rect class="callout-box" x="395" y="1313" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1378" r="42" /><text x="740" y="1378">2</text>
    <rect class="callout-box" x="395" y="1456" width="290" height="130" rx="28" />
    <circle class="callout-number" cx="740" cy="1521" r="42" /><text x="740" y="1521">3</text>
  </svg>
</div>

***1** vous connecte à YouTube. **2** réessaie. **3** ouvre le rapport d'erreur.*

Essayez, dans l'ordre :

1. Attendez quelques minutes, puis touchez **Réessayer**. La limite est souvent
   temporaire.
2. **Changez de réseau.** Passez du Wi-Fi aux données mobiles, ou l'inverse. Si
   vous utilisez un VPN, choisissez un autre serveur ou coupez-le.
3. Si PipePipe affiche **Vérifier**, touchez ce bouton et terminez la vérification
   demandée par YouTube.
4. Si rien n'y fait, touchez **Se connecter**. YouTube accepte plus de requêtes
   d'un compte. Lisez d'abord
   [Avez-vous besoin d'un compte ?](./accounts-and-services#avez-vous-besoin-d-un-compte),
   car il y a des inconvénients.

Si le message est apparu après une vidéo restée ouverte pendant des heures,
redémarrer PipePipe suffit.

Les anciennes versions affichaient le même problème sous la forme « Sign in to
confirm you're not a bot », `AntiBotException` ou « got HTML, expected JSON ».
Mettez à jour pour avoir le message clair et les boutons.

## Toutes les vidéos YouTube échouent : vérifiez le filtrage DNS

Un bloqueur de publicités, un DNS privé, un VPN ou votre box peut bloquer une
adresse dont PipePipe a besoin. Toutes les vidéos YouTube échouent alors presque
tout de suite, tandis que les autres services fonctionnent.

### Étape 1 : vérifier qu'un filtre est en cause

Le test rapide : coupez le Wi-Fi et lancez la même vidéo avec les données mobiles.
Si elle se lance, le filtre est sur votre réseau Wi-Fi. Sinon, regardez le rapport
d'erreur.

PipePipe cache le rapport pour une erreur réseau. Allez tout en bas de **Paramètres >
Avancé**, activez **Autoriser le signalement de toutes les erreurs depuis le panneau
d'erreurs**, puis ouvrez la vidéo de nouveau. Sur l'écran d'erreur, touchez **Signaler**
(**Report**) :

<div class="screenshot-callout" role="img" aria-label="Bouton Report surligné sur l'écran Network error de PipePipe">
  <img src="/screenshots/pipepipe-network-error-5.7.1-api36.png" alt="Écran Network error de PipePipe avec les boutons Retry et Report">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="400" y="1256" width="280" height="140" rx="28" />
    <path class="callout-arrow" d="M 830 1200 C 790 1230, 750 1270, 700 1305" />
    <circle class="callout-number" cx="850" cy="1180" r="42" /><text x="850" y="1180">1</text>
  </svg>
</div>

Sur la page suivante, touchez l'icône de partage et copiez le texte dans une note :

<div class="screenshot-callout" role="img" aria-label="Bouton de partage surligné sur l'écran Error report de PipePipe">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="Écran Error report de PipePipe avec le bouton de partage">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="940" y="140" width="135" height="145" rx="24" />
    <path class="callout-arrow" d="M 815 600 C 870 480, 940 360, 990 290" />
    <circle class="callout-number" cx="800" cy="640" r="42" /><text x="800" y="640">2</text>
  </svg>
</div>

Cherchez `googleapis.com` et `google.com` dans ce texte. Si vous voyez l'une de ces
formes, un filtre bloque l'adresse :

```text
jnn-pa.googleapis.com/0.0.0.0:443
jnn-pa.googleapis.com/127.0.0.1:443
localhost/127.0.0.1:...
```

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/fr/dns-filtering.svg-->
</div>

### Étape 2 : trouver le filtre responsable

Vérifiez ces endroits un par un :

1. **Le DNS privé d'Android.** Ouvrez les paramètres d'Android, puis **Réseau et
   Internet > DNS privé**. Sur Samsung : **Connexions > Plus de paramètres de
   connexion > DNS privé**.
2. **Un VPN, un bloqueur de publicités ou un pare-feu** installé sur l'appareil.
   Regardez sa liste de requêtes bloquées.
3. **La box ou le routeur**, ou un service comme Pi-hole, AdGuard Home ou NextDNS.
   Regardez son journal.
4. **Le fichier hosts**, si votre appareil est rooté.

<div class="screenshot-callout" role="img" aria-label="Ligne DNS privé surlignée dans les paramètres Réseau et Internet Android">
  <img src="/screenshots/android-network-private-dns-api36.png" alt="Paramètres Réseau et Internet Android avec la ligne DNS privé">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="35" y="1700" width="1010" height="225" rx="28" />
    <path class="callout-arrow" d="M 970 1640 C 925 1670, 900 1710, 865 1760" />
    <circle class="callout-number" cx="985" cy="1620" r="42" /><text x="985" y="1620">3</text>
  </svg>
</div>

**3.** Ouvrez **DNS privé**. Cette page montre aussi si un VPN est actif.

<div class="screenshot-callout" role="img" aria-label="Fenêtre du mode DNS privé Android surlignée">
  <img src="/screenshots/android-private-dns-api36.png" alt="Fenêtre du mode DNS privé Android">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="105" y="805" width="860" height="410" rx="28" />
    <path class="callout-arrow" d="M 965 705 C 920 730, 900 775, 865 835" />
    <circle class="callout-number" cx="980" cy="690" r="42" /><text x="980" y="690">4</text>
  </svg>
</div>

**4.** Choisissez le mode automatique pour le test. Si les vidéos se lancent, c'est
le service inscrit dans cette fenêtre qui les bloquait.

### Étape 3 : autoriser les adresses nécessaires

Dans le filtre trouvé, ajoutez ces deux adresses **et tous leurs sous-domaines** à
la liste des adresses autorisées :

- `googleapis.com`
- `google.com`

Certains outils attendent `*.googleapis.com`. Inutile de couper le reste du
filtrage. PipePipe utilise ces adresses pour obtenir la preuve que YouTube demande
avant d'envoyer la vidéo ; les services Google Play ne sont pas nécessaires.

### Étape 4 : vérifier que cela marche

1. Activez puis désactivez le mode avion, pour oublier les anciennes réponses.
2. Fermez complètement PipePipe, rouvrez-le et relancez la même vidéo.

Le mainteneur tient la liste des adresses nécessaires dans
[#2757](https://github.com/InfinityLoop1308/PipePipe/issues/2757).

### Wi-Fi public, école ou travail

Certains réseaux bloquent complètement YouTube. Vous ne pouvez pas changer leur
filtre : utilisez les données mobiles, ou un VPN qui fait passer tout le trafic du
téléphone.

### « Unable to resolve host » ou délai dépassé {#unable-to-resolve-host-ou-delai-depasse}

Votre connexion a coupé un instant. Vérifiez qu'une page web s'ouvre, puis touchez
**Réessayer**. Si cela se répète sur un seul réseau, redémarrez la box.

## Un compte à rebours apparaît avant la vidéo

YouTube fait parfois attendre PipePipe avant d'envoyer la vidéo. PipePipe affiche
les secondes restantes, puis la lecture démarre toute seule. L'attente peut durer
quelques secondes ou aller jusqu'à une trentaine.

Elle dépend de votre réseau, de votre compte et de la vidéo ; elle change donc d'un
jour à l'autre. Il n'y a rien à réparer :

- laissez le compte à rebours se terminer : rouvrir la vidéo peut le relancer ;
- s'il est long à chaque fois, essayez un autre réseau ;
- voyez aussi [Choisir le point de terminaison](#choisir-le-point-de-terminaison).

En arrière-plan, c'est une notification qui vous prévient de cette attente.

## La lecture s'arrête vers 1 minute avec un 403

La vidéo démarre bien, puis s'arrête vers 0:59. Le rapport d'erreur contient
`Response code: 403` et `Endpoint: visionos`.

YouTube retire l'accès que PipePipe appelle **VisionOS**, utilisé par défaut quand
vous n'êtes pas connecté. Changez-le :

1. Ouvrez **Paramètres > Avancé > Point de terminaison d'extraction YouTube**.
2. Choisissez **MWEB (SABR)**. PipePipe redémarre.
3. Rouvrez la vidéo.

Le même choix aide quand une vidéo s'arrête plus tard, par exemple après une ou deux
minutes, avec un 403.

Si toutes les vidéos échouent après ce changement, voyez le
[filtrage DNS](#toutes-les-videos-youtube-echouent-verifiez-le-filtrage-dns) : MWEB
a besoin des adresses qui y sont indiquées.

## « Could not get any stream » sur toutes les vidéos {#could-not-get-any-stream-sur-toutes-les-videos}

YouTube a changé sa façon de chiffrer les vidéos, et PipePipe doit apprendre la
nouvelle. En général, tout le monde est touché au même moment.

1. Mettez PipePipe à jour.
2. S'il n'y a pas encore de nouvelle version, réessayez quelques heures plus tard.
   PipePipe s'appuie aussi sur un service en ligne que le mainteneur peut corriger
   sans mise à jour.
3. Si cela n'arrive que de temps en temps, **Réessayer** suffit.

## Une seule vidéo (ou quelques-unes) échoue alors que les autres fonctionnent

- **C'est un direct qui n'a pas commencé.** PipePipe peut afficher une page
  d'erreur au lieu de la page d'attente. Revenez quand le direct commence.
- **Elle est réservée aux membres, limitée par l'âge ou privée.** Il faut vous
  [connecter](./accounts-and-services) avec un compte qui a le droit de la voir.
- **Elle est bloquée dans votre pays.** Vérifiez dans un navigateur.
- **Elle saccade ou l'image est noire.** Voyez
  [Image, son et Android Auto](./android).

Sinon, touchez **Réessayer** une fois, puis essayez un autre
[point de terminaison](#choisir-le-point-de-terminaison) avec la même vidéo. Si elle
échoue encore, signalez-la avec son adresse.

## Choisir le point de terminaison

Ce réglage décide comment PipePipe demande une vidéo à YouTube. Ouvrez
**Paramètres > Avancé > Point de terminaison d'extraction YouTube**. Le changer
redémarre l'app.

<div class="screenshot-callout" role="img" aria-label="Choix du point de terminaison YouTube avec ses trois options surlignées">
  <img src="/screenshots/pipepipe-endpoint-picker-5.5.0-api36.png" alt="Choix du point de terminaison YouTube sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="55" y="1005" width="970" height="428" rx="24" />
    <circle class="callout-number" cx="1025" cy="1005" r="42" /><text x="1025" y="1005">1</text>
  </svg>
</div>

***1** montre les trois choix. Quand vous êtes connecté, seul MWEB est disponible.*

| Choix | Quand l'utiliser |
| --- | --- |
| **VisionOS** | Par défaut quand vous n'êtes pas connecté. Il démarre vite, mais YouTube le retire : la lecture peut s'arrêter vers 0:59. |
| **MWEB (SABR)** | Le choix le plus durable, et le seul quand vous êtes connecté. Un compte à rebours peut apparaître avant la vidéo. |
| **TV (Samsung)** | Un autre choix à essayer quand les deux premiers échouent. Il peut cesser de fonctionner un jour. |

Changez une seule chose à la fois, et testez toujours avec la même vidéo.

## Être connecté

Un compte peut débloquer un réseau limité, mais il apporte des contraintes : voyez
[Comptes et services](./accounts-and-services). Si un problème commence juste après
la connexion, déconnectez-vous et réessayez.

## Signaler un problème de lecture

Utilisez **Signaler** sur l'écran d'erreur : le texte généré contient déjà la
version, le point de terminaison et l'adresse de la vidéo. Ajoutez ce que vous avez
essayé :

```text
Rapport d'erreur :
Une autre vidéo se lance-t-elle ?
Est-ce que cela marche avec les données mobiles, ou sans le VPN ?
Points de terminaison essayés :
Moment de l'arrêt (début, temps, après un saut, au retour dans l'app) :
```

Ne publiez jamais votre adresse IP, un cookie ou un nom de compte.

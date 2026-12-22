# Référence des réglages

Cette référence visuelle complète les pages [Lecteur](./settings-player),
[Comportement](./settings-behavior) et [Gestes de lecture](./playback-gestures).
Les captures sont des exemples, pas la promesse que vos écrans seront
identiques. Les libellés peuvent changer ; utilisez la recherche des réglages si
besoin.

## Lecteur et gestes

L'écran Lecteur rassemble qualité, formats, action d'ouverture, changement
d'application, autoplay et file. L'écran Gestes règle séparément les interactions
du lecteur.

<div class="screenshot-callout" role="img" aria-label="Réglages Lecteur avec l'action d'ouverture préférée et la minimisation au changement d'application mises en évidence">
  <img src="/screenshots/pipepipe-player-5.5.0-api36.png" alt="Réglages Lecteur sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="1615" width="1056" height="195" rx="28" />
    <circle class="callout-number" cx="760" cy="1615" r="42" /><text x="760" y="1615">1</text>
    <rect class="callout-box" x="12" y="1820" width="1056" height="240" rx="28" />
    <circle class="callout-number" cx="760" cy="1820" r="42" /><text x="760" y="1820">2</text>
  </svg>
</div>

*Capture de référence : Android 16/API 36. **1** sert aux liens externes transmis à PipePipe ; **2** décide de ce qui se passe quand vous quittez le lecteur principal pour une autre application.*

![Réglages des gestes](/screenshots/pipepipe-gestures-5.5.0-api36.png)

## Apparence, contenu et flux

**Apparence** change le thème, la grille et les onglets. Ces réglages changent ce que
vous voyez ; ils ne réparent pas une vidéo qui échoue.

![Réglages Apparence](/screenshots/pipepipe-appearance-5.5.0-api36.png)

Plus bas sur l'écran :

- **Onglets de chaîne** choisit les onglets affichés sur la page d'une chaîne : Shorts,
  directs, playlists, albums, podcasts, cours et d'autres. Un onglet n'apparaît que si
  la chaîne a quelque chose à y mettre.
- **Boutons de lecture sur les pages de liste** choisit les pages qui affichent les
  boutons Arrière-plan, Tout lire et Popup au-dessus d'une liste. Toutes sont activées
  par défaut ; redémarrez l'app après un changement.
- **Afficher le chat en direct et les danmaku comme chat** et **Paramètres des
  danmaku** sont expliqués dans [Chat en direct et danmaku](./core-features#chat-en-direct-et-danmaku).

![Bas des réglages Apparence avec les boutons de lecture sur les pages de liste, le chat en direct et les danmaku](/screenshots/pipepipe-appearance-end-5.5.0-api36.png)

**Contenu** change la langue de l'app, le pays du contenu et la langue audio préférée.
La liste des instances PeerTube s'y trouve aussi, une fois le
[plugin PeerTube](./plugins#utiliser-un-autre-site-peertube) installé.

![Réglages Contenu](/screenshots/pipepipe-content-5.6.2-api36.png)

**Flux** règle la mise à jour de « Quoi de neuf » ; voyez
[Playlists, historique et abonnements](/fr/issues/library-and-feeds#quoi-de-neuf-ne-se-met-pas-a-jour).

![Réglages Flux](/screenshots/pipepipe-feed-5.7.1-api36.png)

## Données locales et filtres

Historique et cache, filtres et SponsorBlock touchent des données ou des écrans
différents. Changez une catégorie à la fois quand vous cherchez la cause d'un
résultat inattendu.

![Réglages Historique et cache](/screenshots/pipepipe-history-cache-5.5.0-api36.png)

### Filtre de contenu

**Paramètres > Filtre de contenu** a deux parties. **Filtrage vidéo** masque des
vidéos, des playlists et des chaînes ; **Filtrage des commentaires** masque des
commentaires.

![Réglages Filtre de contenu, filtrage vidéo](/screenshots/pipepipe-content-filter-5.5.0-api36.png)

- **Mots-clés bloqués** masque les éléments dont le titre contient l'un de vos
  mots-clés, sans tenir compte des majuscules. Entourez une entrée de barres
  obliques pour utiliser une expression régulière : `/trailer|teaser/` masque
  tous les titres qui contiennent « trailer » ou « teaser ».
- **Chaînes bloquées** masque les éléments de chaînes choisies par leur nom ;
  **ID de chaînes bloqués** fait de même par identifiant, écrit
  `Service:ID`, par exemple `YouTube:UCxxxxxxxxxxxxxxxxxxxxxx`, `BiliBili:12345`
  ou `NicoNico:12345`. Quand vous choisissez **Ajouter la chaîne à la liste de
  blocage** dans le menu d'appui long d'une vidéo, PipePipe enregistre
  l'identifiant de la chaîne si le service le fournit, sinon son nom.
- **Filtrer les vidéos courtes** (YouTube uniquement) et **Filtrer le contenu
  payant** sont désactivés par défaut ; **Filtrer les éléments à venir**
  (premières et autres éléments programmés) est activé.
- **Appliquer les filtres à** choisit où le filtrage vidéo s'applique :
  résultats de recherche, vidéos recommandées, éléments liés, vidéos des chaînes
  et playlists. Tout est sélectionné par défaut.

![Ajout de l'expression régulière /trailer|teaser/ comme mot-clé bloqué](/screenshots/pipepipe-filter-add-regex-5.5.0-api36.png)

Sous **Filtrage des commentaires**, **Mots-clés bloqués** (avec la même syntaxe
`/…/`), **Noms d'utilisateur bloqués** et **ID de chaînes bloqués** masquent les
commentaires correspondants. **J'aime minimum** n'affiche que les commentaires
qui ont au moins ce nombre de j'aime ; `0` désactive ce filtre, et les
commentaires épinglés restent toujours visibles.

![Réglages Filtre de contenu, filtrage des commentaires](/screenshots/pipepipe-content-filter-end-5.5.0-api36.png)

![Réglages SponsorBlock](/screenshots/pipepipe-sponsorblock-5.5.0-api36.png)

## Avancé

Avancé contient des contrôles de compatibilité proches du lecteur. Ne basculez
pas plusieurs options ensemble : notez la valeur initiale, changez-en une seule
et retestez la même vidéo. Pour les contournements décodeur/surface, consultez
[Lecture et intégration Android](/fr/issues/android).

![Réglages Avancé sur Android 16](/screenshots/pipepipe-advanced-5.5.0-api36.png)

### DeArrow

**Paramètres > Avancé > DeArrow** remplace les titres et miniatures YouTube
racoleurs par ceux proposés par la communauté DeArrow. Il est désactivé par
défaut ; une fois **Activer DeArrow** allumé, vous pouvez choisir de remplacer
les titres, de remplacer les miniatures, d'utiliser une image de la vidéo quand
personne n'a proposé de miniature, de garder la miniature originale quand aucune
image n'est disponible, et de remettre en casse normale les titres écrits en
majuscules. **Vider le cache de DeArrow** télécharge de nouveau tous les titres
et miniatures.

<div class="screenshot-callout" role="img" aria-label="Réglages DeArrow avec Enable DeArrow mis en évidence">
  <img src="/screenshots/pipepipe-dearrow-5.5.0-api36.png" alt="Réglages DeArrow sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="630" width="1056" height="215" rx="28" />
    <circle class="callout-number" cx="760" cy="630" r="42" /><text x="760" y="630">1</text>
  </svg>
</div>

*Capture de référence : Android 16/API 36. **1** active DeArrow ; les options en
dessous restent grisées tant qu'il n'est pas activé.*

### Autres options utiles

| Réglage dans **Paramètres > Avancé** | À quoi il sert |
| --- | --- |
| **Point de terminaison d'extraction YouTube** | La façon dont PipePipe demande une vidéo à YouTube : [lequel choisir](/fr/issues/youtube-playback#choisir-le-point-de-terminaison) |
| **Paramètres ExoPlayer** | Saccades, image noire, durée gardée en mémoire : [Image et son](/fr/issues/android), [Mise en mémoire](./settings-player#mise-en-memoire-tampon-apres-le-demarrage-ou-la-recherche) |
| **Activer le flux RSS pour YouTube** | Un « Quoi de neuf » plus rapide : [Mode rapide](/fr/issues/library-and-feeds#mode-rapide-ou-mode-normal) |
| **Recevoir des diffusions d'autres appareils PipePipe** | Permet à un autre PipePipe d'envoyer une vidéo ici : [Diffusion](./casting) |
| **Conserver la session web lors de la déconnexion** | Garde la connexion de la page web quand vous vous déconnectez : [Comptes](/fr/issues/accounts-and-services) |
| **Autoriser le signalement de toutes les erreurs depuis le panneau d'erreurs** | Affiche le bouton **Signaler** à chaque erreur : [Signaler un problème](/fr/issues/reporting#le-bouton-signaler-n-apparait-pas) |

## Autres écrans

- **Plugins** : [ajouter SoundCloud, Bandcamp, PeerTube ou media.ccc.de](./plugins).
- **Télécharger** : [dossiers et tentatives](/fr/issues/downloads).
- **Compte** : [connexion et déconnexion](/fr/issues/accounts-and-services).
- **Mises à jour** : [garder PipePipe à jour](./installation).
- **Sauvegarde** : [enregistrer et restaurer vos données](./backup-and-restore).

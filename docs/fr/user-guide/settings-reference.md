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

## Apparence, contenu et fil

Apparence change le thème, la grille et la disposition des onglets. Contenu
change la langue de l'application, le pays du contenu, la langue audio préférée
et les instances PeerTube. Fil règle l'expérience des abonnements. Ce sont des
réglages de présentation ; ils ne réparent pas une panne d'extraction ou de
lecture.

![Réglages Apparence](/screenshots/pipepipe-appearance-5.5.0-api36.png)

Plus bas sur l'écran Apparence :

- **Boutons de lecture sur les pages de liste** choisit les pages qui affichent
  les boutons Arrière-plan, Tout lire et Popup au-dessus d'une liste : What's
  New, les vidéos d'une chaîne, les playlists distantes, les playlists locales
  et l'historique. Toutes sont activées par défaut ; redémarrez l'application
  après un changement.
- **Afficher le chat en direct et les danmaku comme chat** et **Paramètres des
  danmaku** sont expliqués dans [Chat en direct et danmaku](./core-features#chat-en-direct-et-danmaku).

![Bas des réglages Apparence avec les boutons de lecture sur les pages de liste, le chat en direct et les danmaku](/screenshots/pipepipe-appearance-end-5.5.0-api36.png)

![Réglages Contenu](/screenshots/pipepipe-content-5.5.0-api36.png)

![Réglages Fil](/screenshots/pipepipe-feed-5.5.0-api36.png)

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

### Point de terminaison d'extraction YouTube

C'est le réglage Avancé qui décide quel client YouTube PipePipe interroge pour
une vidéo. Ouvrez **Paramètres → Avancé → Point de terminaison d'extraction
YouTube** :

<div class="screenshot-callout" role="img" aria-label="Sélecteur du point de terminaison d'extraction YouTube avec les choix VisionOS, TV (Samsung) et MWEB (SABR) mis en évidence">
  <img src="/screenshots/pipepipe-endpoint-picker-5.5.0-api36.png" alt="Sélecteur du point de terminaison d'extraction YouTube sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="55" y="1005" width="970" height="428" rx="24" />
    <circle class="callout-number" cx="1025" cy="1005" r="42" /><text x="1025" y="1005">1</text>
  </svg>
</div>

*Capture de référence : Android 16/API 36 sur une installation anonyme. **1**
montre le sélecteur et ses trois choix. Une installation connectée n'affiche que
MWEB.*

| Valeur | Ce que c'est | Quand cela casse |
| --- | --- | --- |
| **MWEB (SABR)** | Le chemin actuel basé sur des sessions, et le seul qui lit les formats SABR. Une session connectée y est limitée. | Nécessite `googleapis.com` et `google.com` joignables pour le jeton proof-of-origin, donc un filtrage DNS le casse. YouTube peut vous faire attendre avant le début de la lecture. |
| **VisionOS** | L'endpoint par défaut en mode anonyme, conservé pour les installations sans session. | YouTube retire ce client : la lecture peut s'arrêter vers 0:59 avec `Response code: 403`. |
| **TV (Samsung)** | Une alternative anonyme basée sur un client YouTube pour téléviseur. Les directs passent toujours par MWEB. | Il est arrivé le jour même où le mainteneur écrivait qu'un nouveau contournement sans attente « ne durera qu'un temps » et que SABR est la voie à long terme ([#3007](https://github.com/InfinityLoop1308/PipePipe/issues/3007)) ; considérez-le comme temporaire. |

Si un rapport affiche `Endpoint: visionos` et que la lecture s'arrête vers 0:59,
passez sur **MWEB (SABR)**. Le symptôme et les vérifications associées sont dans
[Lecture YouTube, réseau et connexion](/fr/issues/youtube-playback#la-lecture-s-arrete-vers-1-minute-avec-un-403).

![Ligne Point de terminaison d'extraction YouTube réglée sur MWEB (SABR) dans les réglages Avancé sur Android 16](/screenshots/pipepipe-advanced-endpoint-5.5.0-api36.png)

*Capture de référence : la même ligne dans la liste Avancé, ici réglée sur
MWEB (SABR). Votre valeur peut différer ; c'est celle à noter dans un rapport.*

## Écrans liés à une tâche

- [Téléchargements](/fr/issues/downloads) : destination et tentatives.
- [Comptes et services](/fr/issues/accounts-and-services) : services et cookies WebView.
- [Configuration, mises à jour et sauvegardes](/fr/issues/setup) : préversions et contrôle manuel.
- [Sauvegarde et restauration](./backup-and-restore) : export avant import.
- [Lecture YouTube, réseau et connexion](/fr/issues/youtube-playback#l-endpoint-est-une-information-pas-un-bouton-magique)
  : le choix d'endpoint et le cas du 403 à 0:59.

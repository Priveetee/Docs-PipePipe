# Dépannage

Partez de ce que vous voyez à l'écran. Chaque page donne la cause en quelques mots, puis
les étapes à suivre dans l'app.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/fr/issue-triage.svg-->
</div>

## Premiers gestes

1. Vérifiez que vous avez le PipePipe officiel. Il est gratuit, sans publicité, et n'est
   pas sur Google Play ; [contrôlez le vôtre](/fr/user-guide/official-app#verifier-votre-app)
   en cas de doute.
2. Mettez-le à jour. Comparez votre version avec
   [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases) : un problème
   déjà corrigé ne demande qu'une mise à jour.
3. Fermez complètement PipePipe, rouvrez-le et réessayez.
4. Cherchez votre problème dans la liste ci-dessous.

## Trouver votre problème

| Ce que vous voyez | Où regarder |
| --- | --- |
| YouTube « limite les requêtes », « Sign in to confirm you're not a bot », « got HTML, expected JSON » | [YouTube limite votre réseau](./youtube-playback#youtube-limite-votre-reseau) |
| **Erreur réseau** sur toutes les vidéos YouTube | [Filtrage DNS](./youtube-playback#toutes-les-videos-youtube-echouent-verifiez-le-filtrage-dns) |
| Un compte à rebours avant la vidéo | [Un compte à rebours apparaît](./youtube-playback#un-compte-a-rebours-apparait-avant-la-video) |
| La vidéo s'arrête vers 0:59 | [La lecture s'arrête avec un 403](./youtube-playback#la-lecture-s-arrete-vers-1-minute-avec-un-403) |
| « Could not get any stream » partout | [YouTube a changé son chiffrement](./youtube-playback#could-not-get-any-stream-sur-toutes-les-videos) |
| Une seule vidéo échoue | [Une seule vidéo échoue](./youtube-playback#une-seule-video-ou-quelques-unes-echoue-alors-que-les-autres-fonctionnent) |
| « Échec de l'initialisation d'Android WebView », « Android WebView est requis », « Erreur WebView » | [WebView](./webview) |
| L'image saccade, se fige ou est noire | [Image, son et Android Auto](./android) |
| La qualité est plus basse que prévu | [Quelle résolution vous obtenez](/fr/user-guide/settings-player#quelle-resolution-vous-obtenez) |
| Un problème sur une TV ou un boîtier | [PipePipe sur une TV](./tv) |
| Arrière-plan, popup, plein écran, file d'attente, gestes | [Arrière-plan, popup, plein écran et file](./player-modes) |
| Un téléchargement échoue, est lent ou dans la mauvaise langue | [Téléchargements](./downloads) |
| « Quoi de neuf » ne se met pas à jour, une chaîne vide | [Playlists, historique et abonnements](./library-and-feeds) |
| SoundCloud, Bandcamp, PeerTube ou media.ccc.de a disparu | [Plugins](/fr/user-guide/plugins) |
| Connexion, déconnexion, limite d'âge, vidéo réservée aux membres | [Comptes et services](./accounts-and-services) |
| Un filtre ou une chaîne bloquée ne marche pas, pas de sous-titres | [Filtres, commentaires et sous-titres](./content-controls) |
| Des titres dans une autre langue, un bouton disparu | [Interface et langue](./interface-and-language) |
| Une recherche vide ou fausse | [Recherche](./search) |
| « Application non installée », une mise à jour ou un import échoue | [Configuration, mises à jour et sauvegardes](./setup) |
| Des publicités dans l'app, un autre nom que PipePipe, une app venue de Google Play | [Est-ce le vrai PipePipe ?](/fr/user-guide/official-app) |

## Vous n'avez pas trouvé

Cherchez dans les [issues existantes](https://github.com/InfinityLoop1308/PipePipe/issues),
ouvertes et fermées, avec les mots exacts du message. Si personne ne l'a signalé, voyez
[Signaler un problème](./reporting).

::: tip Un réglage introuvable ?
Touchez la loupe en haut des **Paramètres** et tapez un mot de son nom.
:::

![Paramètres de PipePipe avec le bouton de recherche en haut à droite](/screenshots/pipepipe-settings-5.6.2-api36.png)

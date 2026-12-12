# Filtres, commentaires et sous-titres

## Un mot-clé ne masque rien

Ouvrez **Paramètres > Filtre de contenu > Mots-clés bloqués** et vérifiez ces points :

1. **Une entrée par mot-clé.** Touchez **+** pour chacun. Une ligne comme
   `trailer, teaser` cherche exactement ce texte, virgule comprise.
2. **Appliquer les filtres à** doit contenir l'endroit où vous voyez encore la vidéo :
   recherche, vidéos liées, chaînes, playlists.
3. Actualisez la liste : ce qui était déjà chargé ne change pas.

![Réglages Filtre de contenu](/screenshots/pipepipe-content-filter-5.5.0-api36.png)

Pour bloquer plusieurs mots sur une seule ligne, écrivez-les entre des barres obliques
et séparez-les par une barre verticale : `/trailer|teaser/`.

![Ajout d’une entrée qui bloque deux mots à la fois](/screenshots/pipepipe-filter-add-regex-5.5.0-api36.png)

Les mots-clés sont comparés au titre que PipePipe reçoit. Quand YouTube
[traduit un titre](./interface-and-language#les-titres-des-videos-sont-dans-une-autre-langue),
le mot que vous avez bloqué n'y est peut-être pas.

## Masquer les Shorts

Activez **Paramètres > Filtre de contenu > Filtrer les vidéos courtes**. Cela
fonctionne sur YouTube. Dans le flux des abonnements, des Shorts peuvent encore passer
avec le [mode rapide](./library-and-feeds#mode-rapide-ou-mode-normal), qui ne les
reconnaît pas.

## Bloquer une chaîne

Faites un appui long sur l'une de ses vidéos, puis choisissez **Ajouter la chaîne à la
liste de blocage**.

- **Cela ne vous désabonne pas** et ne retire rien de votre historique. Vous pouvez
  débloquer la chaîne sans rien perdre.
- **La page d'une chaîne bloquée reste fermée**, même si vous avez retiré tous les
  endroits de **Appliquer les filtres à**. Pour l'ouvrir, retirez la chaîne de
  **Chaînes bloquées** ou de **ID de chaînes bloqués**.
- Une chaîne bloquée par son nom revient si elle change de nom. La bloquer depuis le
  menu de l'appui long est plus sûr : PipePipe garde alors son ID quand il le peut.

## Une chaîne n'affiche que quelques vidéos

Quand vos filtres masquent la plupart des vidéos d'une page, PipePipe peut s'arrêter
avant de charger la suite. Retirez les vidéos de chaîne de **Appliquer les filtres à**,
puis rouvrez la chaîne. Si tout apparaît, l'un de vos filtres est trop large : remettez-les
un par un.

Un filtre ne peut pas s'appliquer à une seule chaîne : les entrées sont les mêmes
partout.

## Commentaires

- **Il manque des commentaires.** Regardez la seconde partie de **Paramètres > Filtre de
  contenu** : mots-clés bloqués, noms d'utilisateur bloqués, et **J'aime minimum**, qui
  doit être à `0` pour tout afficher.
- **Un message indique que des commentaires ont été filtrés.** Vos filtres ont masqué
  tous ceux de la page.
- **Aucun commentaire.** L'auteur les a peut-être désactivés. Vérifiez la page dans un
  navigateur.

Les commentaires qui défilent sur la vidéo chez BiliBili et NicoNico ont leurs propres
réglages ; voyez
[Chat en direct et danmaku](/fr/user-guide/core-features#chat-en-direct-et-danmaku).

## Sous-titres

- **La traduction automatique est grisée.** Elle demande un compte YouTube ; voyez
  [Comptes et services](./accounts-and-services).
- **Aucun sous-titre n'est proposé.** La vidéo n'en a peut-être pas. Vérifiez dans un
  navigateur.
- **Ils sont trop petits ou peu lisibles.** Ouvrez **Paramètres > Lecteur >
  Sous-titres**, puis redémarrez l'app.

## Signaler un problème de filtre

Copiez l'entrée exactement comme vous l'avez tapée, et dites où la vidéo apparaît
encore. Ajoutez l'adresse de la vidéo et précisez si **Appliquer les filtres à**
contient cet endroit.

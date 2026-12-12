# Plugins

PipePipe est livré avec YouTube, BiliBili et NicoNico. Les autres services sont
des plugins : de petits ajouts que vous installez depuis l'app.

**SoundCloud, Bandcamp, PeerTube et media.ccc.de sont des plugins.** Si l'un
d'eux a disparu de votre app après une mise à jour, installez son plugin et il
revient, avec vos abonnements et votre historique.

## Installer un plugin

1. Ouvrez **Paramètres > Plugins** et activez **Autoriser les plugins**.
2. Lisez l'avertissement, puis touchez **Activer**.
3. Sous **Disponibles**, touchez le service voulu, puis **Installer**.
4. Touchez **Redémarrer** quand PipePipe le propose. Le plugin ne fonctionne
   qu'après.

<div class="screenshot-callout" role="img" aria-label="Réglages Plugins avec l’autorisation et la liste des plugins disponibles surlignées">
  <img src="/screenshots/pipepipe-plugins-5.6.2-api36.png" alt="Réglages Plugins sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="322" width="1056" height="236" rx="28" />
    <circle class="callout-number" cx="900" cy="322" r="42" /><text x="900" y="322">1</text>
    <rect class="callout-box" x="12" y="1150" width="1056" height="1140" rx="28" />
    <circle class="callout-number" cx="900" cy="1150" r="42" /><text x="900" y="1150">2</text>
  </svg>
</div>

***1** autorise les plugins. **2** liste ceux que vous pouvez installer.*

Ouvrez ensuite le menu latéral (**☰**) et touchez le nom du service actuel, en
haut : le nouveau service est dans la liste.

<div class="screenshot-callout" role="img" aria-label="Liste des services dans le menu latéral, avec l’instance PeerTube surlignée">
  <img src="/screenshots/pipepipe-services-5.6.2-api36.png" alt="Menu latéral avec YouTube, BiliBili, NicoNico et une instance PeerTube">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="935" width="745" height="120" rx="28" />
    <circle class="callout-number" cx="697" cy="935" r="42" /><text x="697" y="935">1</text>
  </svg>
</div>

***1** est un plugin PeerTube, affiché sous le nom de son site.*

Si vos abonnements ou vos playlists ont besoin d'un plugin absent, PipePipe le
propose au démarrage (**Plugins nécessaires**).

::: warning N'installez que ce en quoi vous avez confiance
Un plugin a les mêmes accès que PipePipe, y compris à vos connexions. Les plugins
proposés au départ viennent du projet PipePipe. Ceux que vous ajoutez depuis un
autre dépôt ne sont pas vérifiés par PipePipe.
:::

## Ouvrir un lien d'un service en plugin

Un lien SoundCloud ou PeerTube n'ouvre pas PipePipe directement depuis votre
navigateur. Utilisez plutôt **Partager**, puis choisissez PipePipe.

## Utiliser un autre site PeerTube

PeerTube est fait de nombreux sites indépendants, appelés instances. Le plugin
démarre avec un seul. Pour ajouter le vôtre :

1. Ouvrez **Paramètres > Contenu > Instances de PeerTube**. L'entrée apparaît une
   fois le plugin installé.
2. Touchez le bouton d'ajout et tapez l'adresse du site, qui doit commencer par
   `https://`.
3. Dans le menu latéral, la petite flèche à côté du site PeerTube permet de
   passer de l'un à l'autre.

## Ajouter d'autres plugins

Sous **Dépôts**, en bas de l'écran Plugins :

- **Ajouter awesome-pipepipe-plugins** ajoute une liste tenue par la communauté ;
- **Ajouter un dépôt** accepte l'adresse de tout autre dépôt, si elle commence
  par `https://`.

Un dépôt ne fait que remplir la liste **Disponibles**. Rien n'est installé tant
que vous n'y touchez pas. Les plugins signalés comme contenu pour adultes restent
masqués, sauf si vous activez **Afficher les plugins NSFW**.

## Mettre à jour ou retirer un plugin

Ouvrez **Paramètres > Plugins** et touchez le plugin sous **Installés**. **Mettre
à jour** apparaît quand une nouvelle version existe ; **Désinstaller** le retire
et garde vos abonnements et votre historique pour ce service. Redémarrez PipePipe
ensuite.

## En cas de problème

| Ce que vous voyez | Ce qu'il faut faire |
| --- | --- |
| Le plugin est installé, mais le service n'est pas dans le menu | Redémarrez PipePipe complètement. |
| **Nécessite une version plus récente de PipePipe** | Mettez PipePipe à jour, puis installez le plugin. |
| Le plugin est signé avec une autre clé | Son éditeur a changé. Si vous faites confiance au nouveau, désinstallez le plugin, puis réinstallez-le. |
| Le plugin a été retiré par les responsables du dépôt | Désinstallez-le. |
| PipePipe plante quand vous changez de service, ou la liste des services est fausse | Mettez à jour les plugins et PipePipe, puis redémarrez. Si cela continue, désinstallez le dernier plugin ajouté. |
| Certaines pistes SoundCloud ne se lancent jamais | SoundCloud les protège (DRM). PipePipe ne peut pas les lire ; les autres pistes fonctionnent. |

Pour un problème qui ne touche qu'un plugin, signalez-le à l'auteur de ce
plugin : l'écran d'erreur propose **Signaler à l'auteur du plugin**. Pour les quatre services cités plus haut,
signalez-le à PipePipe.

Vous voulez écrire un plugin ? Voyez [Plugins](/fr/extractor/plugins) dans la
documentation de l'extracteur.

# Est-ce le vrai PipePipe ?

Certaines apps reprennent le code de PipePipe et sont publiées sous un autre nom, sur
Google Play et ailleurs, parfois avec des publicités en plus. Elles n'ont **aucun lien
avec PipePipe** : le projet ne les fabrique pas, ne les distribue pas et ne peut pas
vous aider à les utiliser. Le mainteneur l'explique dans
l'[avertissement officiel](https://github.com/InfinityLoop1308/PipePipe/issues/3293)
(en anglais).

Cette page vous aide à vérifier l'app que vous avez, et à passer à l'app officielle en
gardant vos abonnements.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/fr/official-app.svg-->
</div>

## L'app officielle

| | Le PipePipe officiel |
| --- | --- |
| Nom | **PipePipe** |
| Prix | Gratuit, sans publicité, open source |
| Où il est publié | [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases/latest), [F-Droid](https://f-droid.org/packages/InfinityLoop1309.NewPipeEnhanced/), [IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/InfinityLoop1309.NewPipeEnhanced) |
| Google Play | **Il n'y est pas** |
| Nom de paquet | `InfinityLoop1309.NewPipeEnhanced` |

Le **nom de paquet** est le nom technique qu'Android donne à une app. Le titre et
l'icône s'imitent facilement ; le nom de paquet est donc un meilleur indice.

Le compte GitHub se termine par **1308** et le nom de paquet par **1309** : les deux
sont corrects. `NewPipeEnhanced` est normal aussi, car PipePipe est issu de NewPipe.

Sur GitHub, vérifiez l'adresse avant de télécharger :

<div class="screenshot-callout" role="img" aria-label="Page de release GitHub avec l'adresse et le nom du projet InfinityLoop1308 / PipePipe surlignés">
  <img src="/screenshots/pipepipe-github-release-5.7.1-api36.png" alt="Page officielle des releases de PipePipe sur GitHub">
  <svg viewBox="0 0 1080 1500" aria-hidden="true">
    <rect class="callout-box" x="122" y="150" width="560" height="126" rx="28" />
    <circle class="callout-number" cx="700" cy="150" r="42" /><text x="700" y="150">1</text>
    <rect class="callout-box" x="36" y="470" width="566" height="100" rx="28" />
    <circle class="callout-number" cx="640" cy="520" r="42" /><text x="640" y="520">2</text>
  </svg>
</div>

***1** : le site est github.com. **2** : le projet est InfinityLoop1308 / PipePipe.*

::: info « Soutenez le projet » n'est pas une publicité
Après une mise à jour, l'app officielle peut afficher un message **Soutenez le projet**
avec un lien vers Ko-fi, ou une **Annonce**. Ces messages viennent du projet PipePipe
lui-même. Vous pouvez toucher **Non** et continuer à utiliser l'app comme avant.
:::

## Les copies connues

| Nom affiché | Nom de paquet |
| --- | --- |
| Tube Video Downloader &Mp3, ou Video Downloader | `com.video.downloader.ttypldre` |
| SuperVideo | `com.video.downloader.eopiu` |
| TubeDownloader | `com.tubeDownloader.video.dfdoo` |

Comparez le nom de paquet, pas le titre : un éditeur peut changer le titre à tout
moment, et il peut être différent de celui du tableau.

La liste n'est pas complète : si votre app n'y est pas, cela ne prouve pas qu'elle est
officielle. Les nouveaux noms sont ajoutés à
l'[avertissement officiel](https://github.com/InfinityLoop1308/PipePipe/issues/3293).

## Vérifier votre app

Voici quatre vérifications, de la plus rapide à la plus sûre. Arrêtez-vous dès que l'une
d'elles vous dit que c'est une copie.

### 1. Le nom

L'app officielle s'appelle **PipePipe**. Avec un autre nom, c'est une autre app, même si
ses écrans se ressemblent.

Toutes les apps qui se ressemblent ne sont pas mauvaises pour autant. NewPipe, par
exemple, est très proche parce que PipePipe en est issu ; c'est un projet séparé, avec
sa propre aide.

Une app appelée **PipePipe Debug** est une version de test. Vous ne l'avez que si vous
l'avez installée exprès, pour essayer un correctif.

### 2. D'où elle vient

1. Gardez le doigt appuyé sur l'icône de l'app, puis touchez **Infos sur l'appli**.
2. Descendez jusqu'en bas de la page, à la partie **Store**.
3. Lisez la ligne **Application installée depuis**.

<div class="screenshot-callout" role="img" aria-label="Bas de la page App info d'Android avec la ligne App installed from Chrome surlignée">
  <img src="/screenshots/pipepipe-app-info-5.7.1-api36.png" alt="Page App info de PipePipe dans Android">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="30" y="2010" width="1020" height="172" rx="28" />
    <path class="callout-arrow" d="M 860 1880 C 800 1910, 730 1950, 660 2000" />
    <circle class="callout-number" cx="890" cy="1860" r="42" /><text x="890" y="1860">1</text>
  </svg>
</div>

***1** : ce PipePipe a été téléchargé avec Chrome (ici, le téléphone est en anglais).*

| Ce que vous lisez | Ce que cela veut dire |
| --- | --- |
| Google Play Store | Ce n'est pas PipePipe |
| F-Droid | Bon signe, PipePipe y est publié |
| Obtainium | Officiel si la source que vous avez ajoutée est `https://github.com/InfinityLoop1308/PipePipe` |
| Chrome, un autre navigateur, un gestionnaire de fichiers | Cela dépend du site : passez à la vérification suivante |
| Rien du tout | Android ne le sait pas : passez à la vérification suivante |

Les mots peuvent changer un peu d'une marque de téléphone à l'autre.

### 3. Le nom de paquet

Il doit être exactement celui-ci :

```text
InfinityLoop1309.NewPipeEnhanced
```

Les paramètres d'Android ne l'affichent pas toujours. Vous pouvez le lire ici :

- **Sur une page Google Play.** Regardez l'adresse dans le navigateur : le nom de paquet
  se trouve après `id=`. Dans l'app Play Store, partagez la page et regardez le lien.
- **Dans un rapport d'erreur.** Lisez la ligne **Package**.
- **Dans AppVerifier.** Il est écrit au-dessus du nom de chaque app ; voyez la
  [vérification suivante](#_4-la-signature).

<div class="screenshot-callout" role="img" aria-label="Rapport d'erreur de PipePipe avec la ligne Package surlignée">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="Rapport d'erreur du PipePipe officiel">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="26" y="1159" width="1028" height="54" rx="16" />
    <path class="callout-arrow" d="M 880 1370 C 850 1330, 815 1280, 780 1232" />
    <circle class="callout-number" cx="900" cy="1405" r="42" /><text x="900" y="1405">1</text>
  </svg>
</div>

***1** : le nom de paquet de l'app officielle. Faites glisser la ligne vers la gauche
pour en lire la fin.*

Vous n'avez pas besoin d'attendre une vraie erreur pour voir cette page :

1. Activez **Paramètres > Avancé > Autoriser le signalement de toutes les erreurs depuis
   le panneau d'erreurs**, la dernière ligne de la page.
2. Coupez le Wi-Fi et les données mobiles, puis ouvrez une vidéo.
3. Touchez **Signaler**. Rien n'est envoyé tant que vous n'appuyez pas sur l'un des
   boutons en bas de la page.
4. Revenez en arrière, et remettez Internet.

### 4. La signature

C'est la vérification la plus sûre. Un développeur signe son app avec une clé secrète, et
personne d'autre ne peut produire la même signature. Une copie peut prendre le nom,
l'icône et même le nom de paquet de PipePipe, mais pas sa signature.

[AppVerifier](https://github.com/soupslurpr/AppVerifier) fait la comparaison pour vous.
C'est une app gratuite et open source, en anglais, qui fonctionne sans Internet et demande
Android 9 ou plus récent. Installez-la depuis
[Accrescent](https://accrescent.app/app/dev.soupslurpr.appverifier) ou depuis
[sa page GitHub](https://github.com/soupslurpr/AppVerifier/releases/latest), et acceptez
ses conditions à la première ouverture.

1. Copiez ces deux lignes, toutes les deux :

   ```text
   InfinityLoop1309.NewPipeEnhanced
   DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
   ```

2. Ouvrez AppVerifier, touchez **App List**, puis cherchez l'app à vérifier.
3. Touchez son nom, puis **Verify from clipboard**.
4. Lisez **Verification Status**, en bas.

<div class="screenshot-callout" role="img" aria-label="Liste des apps dans AppVerifier avec le nom de paquet de PipePipe surligné">
  <img src="/screenshots/appverifier-list-api36.png" alt="Liste des apps dans AppVerifier avec PipePipe Debug et PipePipe">
  <svg viewBox="0 0 1080 800" aria-hidden="true">
    <rect class="callout-box" x="24" y="548" width="1032" height="166" rx="28" />
    <circle class="callout-number" cx="960" cy="548" r="42" /><text x="960" y="548">1</text>
  </svg>
</div>

***1** : l'app officielle, avec son nom de paquet au-dessus. L'autre, qui se termine par
`.debug`, est une version de test.*

<div class="screenshot-pair">
<div class="screenshot-callout" role="img" aria-label="Résultat SUCCESS dans AppVerifier pour le PipePipe officiel">
  <img src="/screenshots/appverifier-success-api36.png" alt="AppVerifier affiche SUCCESS pour le PipePipe officiel">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="224" y="1880" width="632" height="168" rx="80" />
    <circle class="callout-number" cx="930" cy="1964" r="48" /><text x="930" y="1964">1</text>
  </svg>
</div>
<div class="screenshot-callout" role="img" aria-label="Résultat FAILURE dans AppVerifier pour une app qui n'est pas le PipePipe officiel">
  <img src="/screenshots/appverifier-failure-api36.png" alt="AppVerifier affiche FAILURE pour une autre app">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box thin" x="248" y="1880" width="584" height="168" rx="80" />
    <circle class="callout-number" cx="906" cy="1964" r="48" /><text x="906" y="1964">2</text>
  </svg>
</div>
</div>

- **1, SUCCESS en vert** : c'est le PipePipe officiel.
- **2, FAILURE en rouge** : ce n'est pas l'app officielle ; ici, nous avons comparé la
  version de test. Avant de conclure, vérifiez que vous avez copié les deux lignes en
  entier.
- **Internal Database Status: NOT FOUND** est normal. AppVerifier a sa propre liste
  d'apps, et PipePipe n'y figure pas. Seul l'état du bas compte.

**Avant d'installer un fichier**, vous pouvez faire la même vérification : touchez
**Verify APK File** dans AppVerifier, choisissez le fichier téléchargé, puis touchez
**Verify from clipboard**.

## Vous avez installé une copie

Ne la supprimez pas tout de suite : récupérez d'abord vos abonnements. Nous n'avons pas
essayé ces copies ; leurs menus peuvent donc être différents de ceux-ci.

1. **Sauvegardez vos abonnements.** Dans la copie, cherchez **Paramètres > Sauvegarde >
   Exporter les abonnements** et gardez le fichier. Laissez de côté la base de données
   complète, car elle peut apporter les réglages de la copie dans votre nouvelle app. Si
   ce menu n'existe pas, notez les chaînes que vous suivez.
2. **Déconnectez-vous.** Si vous vous êtes connecté à YouTube ou à un autre service dans
   la copie, déconnectez-vous là-bas. Regardez ensuite les
   [appareils connectés à votre compte Google](https://support.google.com/accounts/answer/3067630)
   et fermez les sessions que vous ne reconnaissez pas.
3. **Vérifiez vos paiements.** PipePipe est gratuit. Si vous avez payé quelque chose dans
   la copie, l'argent est allé à son éditeur. Désinstaller une app n'arrête pas un
   abonnement Google Play ; il faut
   [le résilier vous-même](https://support.google.com/googleplay/answer/7018481).
4. **Désinstallez la copie.** Installer PipePipe ne la remplace pas : pour Android, ce
   sont deux apps différentes.
5. **Installez l'app officielle** depuis l'une des sources de la
   [page d'installation](./installation#ou-le-trouver).
6. **Remettez vos abonnements** avec **Paramètres > Sauvegarde > Importer les
   abonnements**. Ouvrez quelques chaînes pour vérifier que tout est là.

Le projet PipePipe ne peut pas garantir ce que font ces apps, ni pour votre sécurité ni
pour votre vie privée.

## Demander de l'aide

- **Vous utilisez une copie.** Écrivez à son éditeur ; sur Google Play, son adresse est
  sur la page de l'app. Les copies ont gardé le rapport d'erreur de PipePipe, et peuvent
  donc vous proposer d'écrire au projet PipePipe. Ce n'est pas le bon endroit : le projet
  ne peut pas réparer une app qu'il ne publie pas.
- **Vous utilisez l'app officielle.** Suivez [Signaler un problème](/fr/issues/reporting).

# Installation et mises à jour

PipePipe n'est pas sur Google Play. Vous l'installez depuis l'une des sources
ci-dessous, et le plus simple est de garder ensuite la même source pour les mises
à jour.

::: warning Une app venue de Google Play n'est pas PipePipe
Certaines apps reprennent PipePipe sous un autre nom, parfois avec des publicités. Elles
n'ont aucun lien avec le projet. [Est-ce le vrai PipePipe ?](./official-app) vous aide à
les reconnaître, et à en quitter une sans perdre vos abonnements.
:::

## Avant de commencer

Il vous faut **Android 7.0 ou plus récent**. Pour le vérifier, ouvrez les
**Paramètres** d'Android et cherchez **À propos du téléphone**, puis **Version
d'Android**.

Une nouvelle version de PipePipe ne s'installe pas sur Android 6. Les anciennes
restent sur la page des releases, mais elles ne reçoivent plus de correctifs et
YouTube change trop souvent pour qu'elles continuent de fonctionner.

## Quel fichier télécharger

Chaque release contient plusieurs fichiers qui se terminent par `.apk`. C'est la
même app, préparée pour des processeurs différents. Un seul vous suffit.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/fr/which-apk.svg-->
</div>

- **arm64-v8a** convient à presque tous les téléphones et tablettes. Commencez
  par celui-ci.
- **armeabi-v7a** est destiné aux très vieux téléphones et à beaucoup de boîtiers
  et de clés TV.
- **x86_64** et **x86** servent aux PC et aux émulateurs Android.

Se tromper de fichier n'abîme rien : Android refuse de l'installer, et vous
pouvez en essayer un autre.

## Où le trouver

### GitHub Releases

1. Ouvrez [GitHub Releases](https://github.com/InfinityLoop1308/PipePipe/releases)
   sur votre téléphone.
2. Prenez la version la plus récente qui ne porte **pas** la mention
   **Pre-release**.
3. Sous **Assets**, touchez le fichier qui correspond à votre appareil.
4. Ouvrez le fichier téléchargé. Android peut vous demander d'autoriser votre
   navigateur à installer des apps : touchez **Paramètres**, activez **Autoriser
   depuis cette source**, puis confirmez.

<div class="screenshot-callout" role="img" aria-label="Fichiers d'une release de PipePipe sur GitHub, avec le fichier arm64-v8a surligné">
  <img src="/screenshots/pipepipe-github-assets-5.7.1-api36.png" alt="Liste des fichiers de PipePipe sur GitHub">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="70" y="1530" width="940" height="260" rx="28" />
    <circle class="callout-number" cx="960" cy="1530" r="42" /><text x="960" y="1530">1</text>
  </svg>
</div>

***1** : le fichier qui convient à presque tous les téléphones et tablettes.*

C'est la source qui reçoit les nouvelles versions en premier.

### Obtainium

[Obtainium](https://github.com/ImranR98/Obtainium/releases) surveille GitHub pour
vous et installe les mises à jour, sans compte de magasin d'applications.
Ajoutez `https://github.com/InfinityLoop1308/PipePipe` comme source, et comparez
le certificat de signature [ci-dessous](#verifier-l-apk) la première fois.

### F-Droid et IzzyOnDroid

[F-Droid](https://f-droid.org/packages/InfinityLoop1309.NewPipeEnhanced/) et
[IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/InfinityLoop1309.NewPipeEnhanced)
choisissent eux-mêmes le bon fichier pour votre appareil. Une nouvelle version
peut y arriver un peu plus tard que sur GitHub.

## Mettre à jour

Mettez à jour depuis la source que vous avez utilisée pour l'installation. Vos
abonnements, votre historique et vos réglages restent en place ; il n'est pas
nécessaire de désinstaller d'abord.

GitHub, F-Droid et IzzyOnDroid publient PipePipe avec la même signature ; vous pouvez
donc aussi changer de source sans désinstaller. Android refuse seulement de revenir à une
version plus ancienne que la vôtre : attendez alors que la nouvelle source ait rattrapé
son retard.

PipePipe peut vous prévenir quand une nouvelle version existe. Ouvrez
**Paramètres > Mises à jour** : le premier interrupteur affiche une notification
quand il y en a une, et **Vérifier les mises à jour** lance la recherche tout de
suite. Il vous avertit seulement, il n'installe rien tout seul.

**Afficher les pré-versions**, sur le même écran, annonce aussi les versions de
test. Laissez cette option désactivée, sauf si vous voulez essayer un correctif
précis, et faites une [sauvegarde](./backup-and-restore) avant.

## Vérifier l'APK

Cette vérification facultative confirme que le fichier vient bien de PipePipe. La
signature est la même pour toutes les sources et toutes les versions.

**Avec AppVerifier.** Copiez ces deux lignes, touchez **Verify APK File** et choisissez
le fichier, puis touchez **Verify from clipboard**. La réponse doit être **SUCCESS**. La
page [Est-ce le vrai PipePipe ?](./official-app#_4-la-signature) le montre en images, et
fait de même pour une app déjà installée.

```text
InfinityLoop1309.NewPipeEnhanced
DE:C7:34:29:CE:25:63:27:5F:5E:D1:98:25:E4:46:52:B3:2B:36:3A:46:F3:8B:DF:F9:AD:6D:CD:E4:84:2D:88
```

**Avec Obtainium.** Il accepte le SHA-256 sans deux-points comme clé de signature
autorisée :

```text
dec73429ce2563275f5ed19825e44652b32b363a46f38bdff9ad6dcde4842d88
```

L'installation est refusée ? Voyez [Configuration, mises à jour et
sauvegardes](/fr/issues/setup#problemes-d-installation).

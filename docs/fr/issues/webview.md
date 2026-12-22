# WebView et lecture YouTube

**WebView** est un petit navigateur intégré à Android. PipePipe s'en sert, sur votre
appareil, pour obtenir la preuve que YouTube demande avant d'envoyer une vidéo. Si
WebView ne démarre pas, les vidéos YouTube non plus.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/fr/webview-playback.svg-->
</div>

## « Échec de l'initialisation d'Android WebView »

Les anciennes versions affichaient « Erreur WebView. Veuillez réessayer. »

1. Touchez **Réessayer**. Cela suffit souvent.
2. Fermez complètement PipePipe, puis rouvrez-le.
3. Vérifiez qu'une page web s'ouvre sur votre téléphone. Sans connexion à Google, la
   preuve ne peut pas être obtenue ; voyez le
   [filtrage DNS](./youtube-playback#toutes-les-videos-youtube-echouent-verifiez-le-filtrage-dns).
4. Redémarrez le téléphone.
5. Si vous êtes connecté à YouTube, déconnectez-vous puis reconnectez-vous dans
   **Paramètres > Compte**.
6. Mettez WebView à jour, comme expliqué plus bas.

Si le message revient de temps en temps mais que **Réessayer** fonctionne, il n'y a
rien à changer sur votre téléphone.

Si le message est **« Android WebView est requis »**, WebView est absent ou désactivé :
voyez [quel WebView Android utilise](#voir-quel-webview-android-utilise).

Une ancienne version de PipePipe affichait **« WebView unavailable. Please make sure
your WebView version is higher than 80 »**. Cette limite n'existe plus : mettez
d'abord PipePipe à jour.

::: tip WebView n'est pas toujours en cause
Une vidéo qui s'arrête, un compte à rebours ou un message sur votre réseau sont
d'autres problèmes : voyez [Lecture YouTube](./youtube-playback).
:::

## Mettre WebView à jour

1. Ouvrez le Play Store et cherchez **Android System WebView**. S'il propose **Mettre
   à jour**, acceptez.
2. Faites de même pour **Google Chrome** : sur certains téléphones, Chrome joue le
   rôle de WebView.
3. Redémarrez le téléphone.

Sur un téléphone sans Play Store, WebView arrive avec les mises à jour du système.
Installez la dernière que votre téléphone ou votre ROM propose.

Ne téléchargez pas un WebView sur un site inconnu. Android n'accepte que ceux que le
fabricant a autorisés, et un fichier pris au hasard ne change rien.

## Voir quel WebView Android utilise

1. Ouvrez les paramètres d'Android et cherchez **Implémentation WebView**. Si rien
   n'apparaît, activez d'abord les options pour les développeurs : dans **À propos du
   téléphone**, touchez sept fois **Numéro de build**.
2. Vérifiez qu'une ligne est sélectionnée. Notez son nom et sa version complète.
3. Si plusieurs lignes sont proposées, choisissez-en une autre, puis redémarrez
   PipePipe.

![Écran Implémentation WebView d'Android](/screenshots/android-webview-provider-api36.png)

*Le nom et la version sont des exemples ; les vôtres seront différents.*

Si aucune ligne n'est sélectionnée, ou si la liste est vide, WebView est désactivé.
Ouvrez les paramètres d'Android, puis **Applications**, affichez les apps du système
et activez **Android System WebView**.

## Vieux téléphones et téléphones sans Google

PipePipe demande Android 7.0 ou plus récent, mais pas un WebView récent, ni aucun
service Google. Nous avons lu des vidéos YouTube sur des systèmes vierges, sans Play
Store ni Chrome, avec le WebView d'origine :

| Système | WebView |
| --- | --- |
| Android 7.0 | 52.0.2743.100 |
| Android 8.1 | 61.0.3163.98 |

::: details Voir les deux essais
<div class="screenshot-callout" role="img" aria-label="Lecture YouTube dans PipePipe sous Android 7 avec la WebView 52 d'origine">
  <img src="/screenshots/pipepipe-playback-5.5.0-android7-webview52.png" alt="Lecture YouTube dans PipePipe sous Android 7 avec WebView 52">
  <svg viewBox="0 0 1080 960" aria-hidden="true">
    <rect class="callout-box" x="12" y="66" width="1056" height="608" rx="28" />
    <path class="callout-arrow" d="M 920 770 L 990 692 M 950 706 L 990 692 L 980 734" />
    <circle class="callout-number" cx="920" cy="770" r="42" /><text x="920" y="770">1</text>
  </svg>
</div>

*Android 7.0 avec son WebView d'origine.*

<div class="screenshot-callout" role="img" aria-label="Lecture YouTube dans PipePipe sous Android 8.1 avec la WebView 61 d'origine">
  <img src="/screenshots/pipepipe-playback-5.5.0-android8-webview61.png" alt="Lecture YouTube dans PipePipe sous Android 8.1 avec WebView 61">
  <svg viewBox="0 0 1080 960" aria-hidden="true">
    <rect class="callout-box" x="12" y="66" width="1056" height="608" rx="28" />
    <path class="callout-arrow" d="M 920 770 L 990 692 M 950 706 L 990 692 L 980 734" />
    <circle class="callout-number" cx="920" cy="770" r="42" /><text x="920" y="770">1</text>
  </svg>
</div>

*Android 8.1 avec son WebView d'origine.*
:::

Un vieux WebView ne reçoit plus de correctifs de sécurité. Il suffit à PipePipe, mais
évitez de naviguer sur le web avec lui.

Un WebView trop récent pour le système peut échouer : la version 138, par exemple,
s'installe sur Android 8.1 mais ne démarre pas. Préférez celui que votre système
fournit.

## Signaler un problème WebView

Joignez le rapport d'erreur, et ajoutez :

```text
Version de PipePipe :
Version d'Android et appareil, ou nom de la ROM :
Nom et version complète du WebView :
Réessayer fonctionne-t-il ? Connecté à YouTube ou non ?
```

Les développeurs trouveront le détail dans
[Attestation](/fr/developer-guide/sabr-attestation).

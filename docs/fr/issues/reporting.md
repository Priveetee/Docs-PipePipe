# Signaler un problème

Un bon rapport permet au mainteneur de voir le problème sur un autre téléphone. Cinq
minutes suffisent.

## Avant d'écrire

1. Vérifiez que vous avez le PipePipe officiel, dont le nom de paquet est
   `InfinityLoop1309.NewPipeEnhanced`. Le projet ne peut pas réparer les
   [copies publiées sous un autre nom](/fr/user-guide/official-app) : leurs problèmes
   vont à leur propre éditeur.
2. Mettez PipePipe à jour et réessayez.
3. Regardez la [liste du dépannage](./) : votre message a peut-être déjà une réponse.
4. Cherchez dans les [issues](https://github.com/InfinityLoop1308/PipePipe/issues),
   ouvertes et fermées, avec les mots exacts du message. Si c'est le même problème,
   ajoutez vos informations à cet endroit.

Un problème qui ne concerne qu'un plugin va à l'auteur de ce plugin ; voyez
[Plugins](/fr/user-guide/plugins#en-cas-de-probleme).

## Joindre le rapport d'erreur

Quand quelque chose échoue, PipePipe affiche en général un bouton **Signaler**.
Touchez-le avant de réessayer. La page suivante contient la version, le service, l'adresse
de la vidéo, le point de terminaison et le détail de l'erreur.

<div class="screenshot-callout" role="img" aria-label="Rapport d'erreur de PipePipe avec l'icône de partage et la ligne Package surlignées">
  <img src="/screenshots/pipepipe-error-report-5.7.1-api36.png" alt="Rapport d'erreur généré par PipePipe">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="940" y="140" width="135" height="145" rx="24" />
    <circle class="callout-number" cx="890" cy="212" r="42" /><text x="890" y="212">1</text>
    <rect class="callout-box thin" x="26" y="1159" width="1028" height="54" rx="16" />
    <circle class="callout-number" cx="980" cy="1095" r="42" /><text x="980" y="1095">2</text>
  </svg>
</div>

***1** copie ou envoie le rapport. **2** doit commencer par
`InfinityLoop1309.NewPipeEnhanced` ; avec un autre nom, vous avez une
[copie](/fr/user-guide/official-app).*

Relisez-la avant de la publier, et retirez ce qui est privé : une adresse que vous ne
voulez pas partager, un nom de compte, une adresse IP. Ne publiez jamais un cookie, un mot
de passe ou une sauvegarde.

### Le bouton Signaler n'apparaît pas

PipePipe le cache quand il connaît déjà la cause : pas de réseau, une vidéo privée ou
payante, une connexion à faire. Suivez d'abord le message à l'écran. Si quelqu'un vous
demande quand même le rapport :

1. Allez tout en bas de **Paramètres > Avancé** et activez **Autoriser le signalement de
   toutes les erreurs depuis le panneau d'erreurs**.
2. Ouvrez la vidéo de nouveau. Le bouton est maintenant là pour chaque erreur.

<div class="screenshot-callout" role="img" aria-label="Bas des réglages avancés avec l'option de signalement de toutes les erreurs surlignée">
  <img src="/screenshots/pipepipe-advanced-errors-5.7.1-api36.png" alt="Partie Errors des réglages avancés de PipePipe">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="2160" width="1056" height="150" rx="28" />
    <circle class="callout-number" cx="860" cy="2160" r="42" /><text x="860" y="2160">1</text>
  </svg>
</div>

## Écrire les étapes

Écrivez ce que vous faites, une action par ligne, pour que quelqu'un d'autre puisse le
refaire.

- Clair : « Ouvrir cette vidéo, passer en plein écran, tourner le téléphone, appuyer sur
  Retour. »
- Pas clair : « Le plein écran est cassé depuis la mise à jour. »

Dites si cela arrive à chaque fois, et ce que vous avez déjà essayé.

## Un rapport à copier

Le projet travaille en anglais. Si vous le pouvez, écrivez dans cette langue, même
simplement.

```text
Version de PipePipe et provenance :
Version d'Android et appareil :
Adresse de la vidéo, ou recherche exacte :
Connecté ou non, VPN ou non :

Étapes :
1.
2.
3.

Ce qui devrait se passer :
Ce qui se passe :
Rapport d'erreur :
```

## Un problème par rapport

Deux problèmes demandent deux rapports, même s'ils ont commencé avec la même mise à jour.
Choisissez **bug report** quand quelque chose ne marche pas, et **feature request**
seulement pour une nouveauté.

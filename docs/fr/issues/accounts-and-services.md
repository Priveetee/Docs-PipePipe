# Comptes et services

## Avez-vous besoin d'un compte ?

En général, non. PipePipe fonctionne sans aucun compte, et vos abonnements restent
sur votre appareil. Connectez-vous à YouTube seulement pour l'une de ces raisons :

- YouTube bloque votre réseau et vous demande de vous connecter ;
- vous voulez regarder une vidéo avec une limite d'âge ;
- vous voulez regarder des vidéos réservées aux membres d'une chaîne ;
- vous voulez la traduction automatique des sous-titres de YouTube.

Être connecté a des inconvénients sur YouTube : seulement des formats vidéo AVC,
pas de téléchargement audio seul, pas de retour en arrière dans un direct en
cours, et une lecture un peu moins fiable. Si un problème commence juste après la
connexion, déconnectez-vous et réessayez.

## Se connecter, se déconnecter

Ouvrez **Paramètres > Compte**, choisissez le service, puis **Connexion** ou
**Déconnexion**.

<div class="screenshot-callout" role="img" aria-label="Réglages Compte avec la liste des services et l’effacement des cookies surlignés">
  <img src="/screenshots/pipepipe-account-5.6.2-api36.png" alt="Réglages Compte sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="304" width="1056" height="430" rx="28" />
    <circle class="callout-number" cx="900" cy="304" r="42" /><text x="900" y="304">1</text>
    <rect class="callout-box" x="12" y="888" width="1056" height="212" rx="28" />
    <circle class="callout-number" cx="900" cy="888" r="42" /><text x="900" y="888">2</text>
  </svg>
</div>

***1** ouvre chaque service. **2** vous déconnecte de partout et oublie tout.*

### Vous avez été déconnecté sans rien faire

PipePipe vérifie votre session une fois par jour. Si le site l'a fermée, PipePipe
affiche un message disant que la connexion a expiré et vous déconnecte.
Connectez-vous de nouveau.

### Changer de compte

Déconnectez-vous, puis connectez-vous avec l'autre compte. Si le site vous
reconnecte aussitôt à l'ancien :

1. Vérifiez que **Paramètres > Avancé > Conserver la session web lors de la
   déconnexion** est désactivé. Cette option garde exprès la session du site, pour
   que la reconnexion soit plus rapide.
2. Touchez **Paramètres > Compte > Effacer les cookies WebView et se
   déconnecter**, puis connectez-vous de nouveau. Vous serez déconnecté de
   **tous** les services.

### Une vidéo réservée aux membres ou avec limite d'âge refuse de se lancer

1. Vérifiez que vous êtes connecté, et que la vidéo se lance dans un navigateur
   avec le même compte.
2. Déconnectez-vous, touchez **Effacer les cookies WebView et se déconnecter**,
   puis reconnectez-vous. Une vieille session est la cause habituelle.

## YouTube vous demande de vous connecter ou de vérifier

Les messages qui concernent votre réseau, et ce qu'il faut faire, sont expliqués
dans [Lecture YouTube](./youtube-playback#youtube-limite-votre-reseau).

Si vous avez résolu un reCAPTCHA et qu'il revient sans cesse, ouvrez **Paramètres >
Historique et cache** et touchez **Effacer les cookies reCAPTCHA**. Cela ne vous
déconnecte pas.

## SoundCloud, Bandcamp, PeerTube ou media.ccc.de a disparu

Ces services sont maintenant des plugins. [Installez le
plugin](/fr/user-guide/plugins) et le service revient avec vos abonnements. Une
piste protégée par SoundCloud (DRM) ne peut pas être lue, avec ou sans le plugin.

## BiliBili et NicoNico

- **BiliBili : pas d'image, ou une erreur au démarrage de la vidéo.** Ouvrez
  **Paramètres > Lecteur > Activer les formats avancés** et décochez **HEVC**.
  PipePipe utilise alors AVC, que tous les appareils savent lire.
- **NicoNico : rien ne marche.** Le site lui-même est parfois en panne. Vérifiez
  dans un navigateur avant de signaler un problème.

Le point de terminaison d'extraction YouTube n'a aucun effet sur ces services.

## Signaler un problème de compte

Indiquez le service, si vous êtes connecté, et le message exact. Ne publiez jamais
un mot de passe, un cookie, une adresse e-mail ou un enregistrement de la page de
connexion.

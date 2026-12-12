# Paramètres du Lecteur

Ouvrez **Paramètres > Lecteur** pour choisir la qualité, les formats et le
comportement du lecteur. Quelques options de lecture se trouvent sur d'autres
écrans ; elles sont listées à la fin de cette page, avec leur chemin exact.

![Réglages Lecteur de PipePipe sur Android 16](/screenshots/pipepipe-player-5.5.0-api36.png)

*Capture de référence : Android 16/API 36. L'ordre et les options peuvent changer ; utilisez la recherche des paramètres si votre écran diffère.*

## Résolution par défaut

Définit la qualité vidéo préférée pour les vidéos lues dans le lecteur principal.

- **Options :** Meilleure résolution, 2160p, 1440p, 1080p, 720p, 480p, 360p, 240p, 144p.
- **Défaut :** 720p

::: tip
Choisir une résolution plus basse comme 720p peut aider à économiser des données mobiles et à réduire le temps de chargement sur des connexions lentes.
:::

## Résolution popup par défaut

Définit la qualité vidéo préférée pour les vidéos lues dans le lecteur popup.

- **Options :** Identiques à la résolution par défaut.
- **Défaut :** 480p

::: info
Une résolution plus basse est souvent suffisante pour la petite fenêtre du popup et consomme moins de ressources.
:::

## Quelle résolution vous obtenez

PipePipe part du réglage du lecteur que vous utilisez, puis regarde ce que la
vidéo propose vraiment.

<div class="tt-diagram" tabindex="0">
<!--@include: @/diagrams/fr/resolution-choice.svg-->
</div>

Si vous obtenez souvent moins que demandé, vérifiez ces points :

- La vidéo n'existe peut-être pas dans cette qualité.
- **Limiter la résolution lors de l'utilisation des données mobiles** est
  peut-être actif. Il s'applique à toute connexion qu'Android considère comme
  limitée, ce qui comprend certains Wi-Fi et les partages de connexion.
- Le 1440p et le 2160p sur YouTube demandent **VP9** ou **AV01** dans
  [Activer les formats avancés](#activer-les-formats-avances).
- Quand vous êtes connecté à YouTube, seuls les formats AVC sont disponibles ; ils
  s'arrêtent en général à 1080p.

### Changer la qualité pendant la lecture

1. Touchez la vidéo pour afficher les commandes.
2. Touchez la résolution affichée en haut, par exemple **480p**.
3. Choisissez-en une autre.

![Liste des résolutions ouverte pendant la lecture](/screenshots/pipepipe-quality-menu-5.6.2-api36.png)

Le lecteur garde ce choix pour les vidéos suivantes, jusqu'à ce que vous le
fermiez. Votre résolution par défaut ne change pas.

## Qualité audio préférée

Quand une vidéo propose plusieurs pistes audio de qualités différentes, ce
réglage décide laquelle PipePipe choisit.

- **Options :** Élevée (débit binaire le plus élevé), Moyenne (~128 kbps), Faible (débit binaire le plus bas, économise les données).
- **Défaut :** Élevée (débit binaire le plus élevé)

Quand [Limiter la résolution lors de l'utilisation des données mobiles](#limiter-la-resolution-lors-de-l-utilisation-des-donnees-mobiles)
est actif, PipePipe prend toujours la piste audio la plus légère, quel que soit
votre choix ici.

## Qualité pendant un direct

Certains directs proposent plusieurs qualités vidéo. Pendant la lecture, touchez
le bouton de qualité pour choisir une résolution, ou **Auto** pour laisser
PipePipe s'adapter. Le bouton n'apparaît que si le direct propose plusieurs
choix. Ce réglage ne change pas la résolution par défaut des vidéos classiques.

## Activer les formats avancés

**Chemin :** menu latéral de PipePipe > Paramètres > Lecteur > Activer les formats avancés

Inutile de tout cocher. Si les vidéos se lisent déjà correctement, gardez les
réglages par défaut : VP9 et HEVC cochés, AV1 et EC-3 décochés.

- **VP9** : un codec vidéo ouvert, largement pris en charge sur Android.
- **AV1** : un codec vidéo plus récent et efficace. Il peut être exigeant quand
  Android doit le décoder par logiciel.
- **HEVC** : un codec vidéo dont la prise en charge varie selon l'appareil.
- **EC-3** : l'audio Dolby Digital Plus, utile seulement si votre appareil le
  prend en charge.

Chaque case cochée autorise PipePipe à utiliser ce format. Elle ne garantit pas
que votre appareil saura toujours le décoder. À résolution égale, PipePipe
choisit actuellement AV1 avant VP9, HEVC et AVC. Si vous cochez AV1, PipePipe
peut donc le sélectionner sans vous redemander.

VP9/WebM ou AV1 doit être activé pour que les flux YouTube 2K/4K apparaissent.
AV1 seul n'est pas nécessaire.

::: tip
Si la vidéo saccade alors que le son continue normalement, essayez d'abord VP9
et une résolution plus basse. Les codecs passent par des décodeurs Android
différents : changer de codec peut aider sur un appareil et dégrader la lecture
sur un autre. Voir
[#2085](https://github.com/InfinityLoop1308/PipePipe/issues/2085) et
[#2045](https://github.com/InfinityLoop1308/PipePipe/issues/2045).
:::

::: warning
Si un rapport d'erreur contient `video/av01` ou
`c2.android.av1-dav1d.decoder`, décochez **AV01**, rouvrez complètement la
vidéo, puis essayez VP9 à la même résolution ou plus bas. Si VP9 échoue aussi,
décochez VP9 et HEVC pour laisser AVC disponible, puis essayez 720p. Suivez le
[guide de dépannage MediaCodec](/fr/issues/android#votre-video-s-arrete-apres-un-moment-avec-une-erreur-av1)
complet.
:::

## Épingler la vidéo en haut

Garde la vidéo en haut de l'écran pendant que vous faites défiler les
commentaires, la description ou les éléments liés en dessous.

- **Défaut :** Activé

## Minuterie de mise en veille

Définit la durée de la minuterie quand vous la lancez depuis la page de la vidéo
ou le lecteur. La lecture s'arrête une fois le temps écoulé.

- **Options :** 5, 10, 15, 20, 30 minutes, 1 heure.
- **Défaut :** 15 minutes

## Sous-titres

Ouvre l'écran de style des sous-titres : taille du texte et fond. Le changement
s'applique après un redémarrage de l'application. Les pistes de sous-titres
ordinaires sont fournies par le service et la vidéo ; cet écran ne change que
leur apparence.

La traduction automatique est une fonction YouTube à part, qui demande d'être
connecté à YouTube. Ses deux réglages sont dans **Paramètres > Avancé** :
**Afficher les sous-titres traduits automatiquement** et **Traduire
automatiquement les sous-titres en** (anglais par défaut). Un réglage de
traduction grisé signifie donc qu'aucune connexion YouTube n'est active, pas que
les sous-titres manquent.

![Réglages Lecteur avec Sous-titres et Retour/avance rapide au lieu de précédent/suivant sur Android 16](/screenshots/pipepipe-player-end-5.5.0-api36.png)

Pour signaler un problème de sous-titres, précisez votre cas : aucune piste
normale n'est proposée ; une piste normale ne s'affiche pas ; une traduction
automatique ne peut pas être choisie ; ou la traduction choisie est fausse.
Indiquez l'URL de la vidéo, les langues source et cible, la piste choisie,
l'état de connexion et la version de l'application. N'incluez jamais de cookies
ni d'identifiants de compte.

## Rotation et plein écran

- **Faire pivoter le plein écran selon l'orientation de la vidéo** tourne
  l'écran en portrait ou en paysage selon la vidéo quand vous êtes en plein
  écran. **Défaut :** Activé
- **Basculer automatiquement en plein écran lors de la rotation** passe en
  plein écran quand vous tournez le téléphone en paysage, et en sort quand vous
  revenez en portrait. Cela ne fonctionne que si la rotation automatique
  d'Android est activée. **Défaut :** Activé

## Retour/avance rapide au lieu de précédent/suivant

Remplace les boutons précédent et suivant de la notification de lecture par le
retour et l'avance rapides (Android 13 et plus récent), et fait reculer ou
avancer la vidéo avec les touches précédent et suivant des appareils Bluetooth et
des casques, au lieu de passer à une autre vidéo.

- **Défaut :** Désactivé

La longueur de chaque saut est la **Durée d'avance rapide/retour rapide** de
[Gestes de lecture](./playback-gestures#duree-d-avance-rapide-retour-rapide).

## Options de lecture sur d'autres écrans

Ces options changent aussi le comportement de la lecture, mais elles ne sont pas
sur l'écran Lecteur.

### Limiter la résolution lors de l'utilisation des données mobiles

**Chemin :** Paramètres > Avancé > Limiter la résolution lors de l'utilisation des données mobiles

Plafonne la résolution vidéo quand votre connexion est limitée, et prend la piste
audio la plus légère. C'est Android qui décide quelles connexions sont limitées :
les données mobiles, les partages de connexion et les Wi-Fi que vous avez marqués
comme tels.

- **Options :** Aucune limite, 2160p, 1440p, 1080p, 720p, 480p, 360p, 240p, 144p.
- **Défaut :** Aucune limite

### Mise en mémoire tampon après le démarrage ou la recherche

**Chemin :** Paramètres > Avancé > Paramètres ExoPlayer > Mise en mémoire tampon
après le démarrage ou la recherche

Décide combien de vidéo PipePipe charge d'avance au démarrage, et après un saut à
un autre moment. Une fois 30 secondes lues d'affilée, le chargement redevient
normal.

- **Options :** Tampon complet, 10 secondes, 20 secondes, 30 secondes.
- **Défaut :** Tampon complet

<div class="screenshot-callout" role="img" aria-label="Paramètres ExoPlayer avec la mise en mémoire tampon au démarrage surlignée">
  <img src="/screenshots/pipepipe-exoplayer-5.6.2-api36.png" alt="Paramètres ExoPlayer sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="612" width="1056" height="330" rx="28" />
    <circle class="callout-number" cx="900" cy="612" r="42" /><text x="900" y="612">1</text>
  </svg>
</div>

Choisissez une durée courte si vous quittez souvent les vidéos tôt ou si vous
sautez d'un moment à l'autre, et que vous voulez consommer moins de données.
Gardez **Tampon complet** si votre connexion est instable. Fermez le lecteur et
rouvrez la vidéo pour appliquer le changement.

### Nécessiter l'accent audio

**Chemin :** Paramètres > Avancé > Nécessiter l'accent audio

S'assure que PipePipe est la seule application à jouer du son : les autres
applications, comme un lecteur de musique, se mettent en pause quand une vidéo
PipePipe démarre.

- **Défaut :** Activé

### Reprendre la lecture après une interruption

**Chemin :** Paramètres > Avancé > Reprendre la lecture

Reprend la lecture après une interruption, comme un appel téléphonique.

- **Défaut :** Désactivé

::: warning
Sur certaines versions, passer en plein écran peut relancer une vidéo mise en pause. Si cela arrive, notez le mode de lecture choisi et la séquence exacte (pause, plein écran, rotation, retour, etc.) pour un rapport ; ce n'est pas le même réglage que la reprise après une interruption.
:::

### Reprendre à la dernière position et Toujours commencer depuis le début

**Reprendre la lecture** dans **Paramètres > Historique et cache** (activé par
défaut) rouvre une vidéo déjà commencée là où vous l'avez arrêtée. **Toujours
commencer la lecture depuis le début** dans **Paramètres > Avancé** (désactivé
par défaut) ignore cette position, et chaque vidéo démarre à 00:00. Les deux
réglages « Reprendre la lecture » portent le même nom en français : celui
d'Historique et cache concerne la position, celui d'Avancé concerne les
interruptions.

### Utiliser la recherche approximative rapide

**Chemin :** Paramètres > Avancé > Utiliser la recherche approximative rapide

Avance ou recule plus vite, mais moins précisément. Avec ce réglage, les sauts
de 5, 15 ou 25 secondes ne tombent pas exactement.

- **Défaut :** Désactivé

### Délai d'attente pour le chargement de la vidéo

**Chemin :** Paramètres > Avancé > Délai d'attente pour le chargement de la vidéo

Le temps pendant lequel PipePipe attend les informations de la vidéo. Une fois
ce délai dépassé, le chargement s'arrête et vous voyez une erreur claire au lieu
d'un chargement sans fin.

- **Options :** 5, 10, 15, 20, 25, 30 secondes.
- **Défaut :** 10 secondes

### Forcer l'arrêt en cas de dépassement

**Chemin :** Paramètres > Avancé > Forcer l'arrêt en cas de dépassement

Arrête la lecture quand la position dépasse la durée de la vidéo, pour
contourner les flux qui ne s'arrêtent jamais d'eux-mêmes.

- **Défaut :** Désactivé

### Gestes, chat et danmaku

Les gestes de balayage, le pincement pour zoomer, le bouton de verrouillage, la
durée des sauts et la vitesse de l'appui long sont dans **Paramètres >
Paramètres des gestes** : voir [Gestes de lecture](./playback-gestures). Le chat
en direct et les commentaires défilants (danmaku) sont dans **Paramètres >
Apparence** : voir [Chat en direct et danmaku](./core-features#chat-en-direct-et-danmaku).

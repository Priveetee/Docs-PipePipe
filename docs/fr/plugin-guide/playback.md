# Liens, lecture et reprise

Quelqu'un ouvre un enregistrement depuis la recherche, l'ajoute à une playlist locale et le rouvre la semaine suivante. Entre-temps, le site a peut-être donné trois URL de média différentes. PipePipe a besoin d'un seul lien stable pour cet enregistrement.

## Quelle URL renvoyer ? {#which-url-should-i-return}

L'**URL reçue** est le lien que PipePipe reçoit, par exemple quand on choisit PipePipe dans le menu Partager du navigateur. Ce peut être un lien mobile, un lien court ou un lien vers un moment précis. C'est le plugin qui décide de ce qu'il désigne.

Prenons `https://m.example.org/v/42?share=xyz&t=90`. Ici, `42` identifie le concert, `share=xyz` dit au site d'où vient la visite et `t=90` demande de commencer au deuxième morceau. Ces valeurs n'ont pas le même rôle :

- **Gardez le lien d'origine pour cette visite.** Lisez-y le moment de départ et renvoyez `90` secondes par `getTimeStamp()` si vous gérez les liens horodatés.
- **Renvoyez une seule URL de page canonique**, comme `https://example.org/watch/42`, pour l'enregistrement. Utilisez-la dans les listes et dans les détails. Un lien vers le deuxième morceau et un lien vers le premier doivent désigner le même concert dans l'historique.
- **Cherchez l'adresse du média au moment d'ouvrir l'enregistrement.** Une URL comme `https://cdn.example.org/file.mp4?expires=…` appartient à la source lisible. Elle aura peut-être expiré à la prochaine visite.

Sur un autre site, l'id de l'enregistrement peut être un paramètre de l'URL, comme dans `/watch?v=42`. Gardez ce qui identifie l'enregistrement avant d'écarter les paramètres de suivi.

La [table des flux](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamEntity.kt) utilise **l'id du service et l'URL** comme clé unique. Deux URL peuvent donc créer deux entrées, même si l'extracteur renvoie le même id. Continuez à reconnaître les liens enregistrés par les versions précédentes. Pour un service aux instances indépendantes, gardez l'instance dans l'identité quand deux serveurs peuvent avoir chacun un enregistrement numéro `42`.

PipePipe vérifie les liens de flux avant les chaînes et les playlists. Sur un site de direct où `/alice` est à la fois la page du diffuseur et son direct en cours, décidez où mène un lien partagé. Donnez à l'autre destination un lien distinct et reconnaissable. Une rediffusion a besoin de son propre lien permanent : ouvrir le concert de la semaine dernière ne doit jamais lancer celui de ce soir.

## Pourquoi la reprise repart-elle de zéro ? {#resume}

PipePipe enregistre la progression. Avant de reprendre, il regarde si l'enregistrement est déjà terminé. Le [lecteur](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/player/PlayerHistoryController.kt) utilise la durée de l'élément qu'il va lire. La [vérification de fin](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/database/stream/model/StreamStateEntity.java) exige **à la fois** que les trois quarts au moins soient lus et qu'il reste une minute au plus.

| Position enregistrée | Durée annoncée | Décision |
| --- | --- | --- |
| 30 minutes | 2 heures | Reprise à 30 minutes. |
| 119 minutes 30 secondes | 2 heures | Considéré comme terminé. |
| 30 minutes | 0 | Les deux conditions sont remplies. La lecture repart du début. |

`StreamInfoItemExtractor.getDuration()` renseigne l'élément de la liste. Une durée correcte dans la recherche ne dit rien de `StreamExtractor.getLength()` sur la page de détail : cette méthode renvoie `0` par défaut. Donnez la durée de l'enregistrement en **secondes** aux deux endroits, y compris pour les rediffusions et les extraits. Un direct sans fin prévue peut très bien avoir une durée de zéro.

## Quelles qualités proposer ? {#which-qualities-should-i-expose}

Un direct et un enregistrement peuvent tous deux utiliser HLS. Choisissez le type de contenu d'après ce qui est lu, et la méthode de livraison d'après la façon dont le site le sert.

| Ce que le site propose | Ce dont PipePipe a besoin |
| --- | --- |
| Un fichier avec image et son | Un flux vidéo complet, avec son vrai format et sa vraie résolution. |
| Image et son séparés | Des flux vidéo seuls et des flux audio compatibles. Déclarer l'image comme complète peut donner une vidéo muette. |
| Du son en plusieurs langues | Des pistes distinctes, avec leur langue et leur identité quand elles sont connues. Deux pistes peuvent avoir le même débit. |
| HLS ou DASH | Pour un enregistrement, un flux dont le contenu est le manifeste. Pour un direct, l'URL du manifeste. Voir [Fichiers et manifestes](#manifests). Vérifiez le déplacement dans les enregistrements et le bord du direct. |

Proposez les choix existants avant d'ajouter un réglage de résolution au plugin. Le [sélecteur de qualité de l'application](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/util/VideoStreamSelector.java) ne peut choisir que parmi ce qu'il reçoit. Si votre plugin retient d'office un seul fichier 720p, changer le réglage de l'application ne fera pas revenir le 1080p. Un manifeste adaptatif peut aussi contenir plusieurs variantes sans qu'elles aient chacune leur ligne dans le menu.

### Fichiers et manifestes {#manifests}

Avec un fichier progressif, le lecteur lit le média directement depuis une URL. Un fichier par qualité peut donner un choix par qualité. Avec HLS ou DASH, le lecteur lit d'abord un manifeste qui décrit des pistes ou des segments. Renvoyer le premier segment comme s'il était le fichier ne lirait que quelques secondes.

L'endroit où placer le manifeste dépend de ce qui est lu :

| Ce qui est lu | Où placer le manifeste |
| --- | --- |
| Un direct | `getHlsUrl()` pour une playlist HLS principale, `getDashMpdUrl()` pour un manifeste DASH. |
| Un enregistrement, une rediffusion ou un extrait | Un flux dans `getVideoStreams()`, ou dans `getAudioStreams()` pour de l'audio seul. |

Pour un enregistrement, donnez au flux l'URL du manifeste et sa méthode de livraison :

```java
new VideoStream.Builder()
        .setId("hls")
        .setContent(manifestUrl, true)
        .setDeliveryMethod(DeliveryMethod.HLS)   // ou DeliveryMethod.DASH
        .setIsVideoOnly(false)
        .setResolution("")                       // vide si le manifeste en contient plusieurs
        .build();
```

Le [lecteur](https://github.com/InfinityLoop1308/PipePipeClient/blob/994c63ddd3596e713557ba0db6caec796c705f24/app/src/main/java/org/schabi/newpipe/player/resolver/MediaSourceBuilder.kt#L121-L133) ne lit `getHlsUrl()` et `getDashMpdUrl()` que si le type de flux est un direct. Un enregistrement qui ne fournit rien d'autre ouvre sa page normalement, puis s'arrête aussitôt sur un écran noir.

### Sous-titres {#subtitles}

PipePipe lit les sous-titres disponibles dans `getSubtitlesDefault()`. Donnez pour chacun la langue, le vrai format (par exemple WebVTT) et la source. Signalez ceux qui sont générés automatiquement. Si le site propose des sous-titres anglais et des sous-titres anglais automatiques, les garder séparés laisse le choix. Un texte déjà incrusté dans l'image ne peut pas être désactivé comme une piste de sous-titres.

### Chapitres {#chapters}

Pour un long enregistrement, `getStreamSegments()` donne le titre et le début de chaque chapitre, en **secondes depuis le début**. Une liste avec *Opening* à `00:00`, *Overture* à `01:30` et *Encore* à `1:02:00` devient `0`, `90` et `3720`. Choisir un chapitre se déplace dans le même enregistrement. Utilisez plutôt une playlist quand les morceaux sont des éléments séparés.

## Pourquoi cela ne marche-t-il que la première fois ? {#why-does-it-only-work-the-first-time}

L'application peut réutiliser des informations déjà extraites. Par défaut, `getInfoCacheExpirationMillis()` vaut une heure. Si les liens du média durent dix minutes, choisissez une durée plus courte, avec de la marge pour lancer la lecture. Cette valeur décide quand PipePipe redemande les détails. `Stream.setCacheable()` indique si le lecteur peut garder les données du média en cache.

Les images, les manifestes et le média sont des requêtes séparées. Un site peut exiger un `Referer` pour ses images et aucun pour la lecture. Utilisez `getImageRequestHeaders(url)` pour les images, `getManifestRequestHeaders()` pour les manifestes et les en-têtes du flux pour le média.

## Téléchargements {#downloads}

La [fenêtre de téléchargement](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/download/DownloadDialog.java) construit ses choix à partir des flux et des sous-titres qu'elle peut utiliser. Un manifeste qui se lit ne prouve pas à lui seul qu'un fichier ou une piste audio peut être téléchargé.

Par exemple, la liste audio exclut l'audio HLS fourni sous forme de texte de playlist. Un flux audio HLS avec une URL peut y apparaître. C'est pourquoi une lecture en arrière-plan qui marche ne garantit pas un téléchargement audio.

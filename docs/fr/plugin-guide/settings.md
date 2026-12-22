# Réglages, comptes et erreurs

Avant d'ajouter un réglage, notez ce qui change quand on l'active. « Montrer les festivals dans les derniers ajouts » modifie une requête au site : ce réglage a sa place dans le plugin. « Préférer le 720p » est en général une décision que le [lecteur sait déjà prendre](./playback#which-qualities-should-i-expose).

## Que peut afficher l'application ? {#what-can-the-app-display}

PipePipe construit la page de réglages à partir de `plugin.json`. Donnez à chaque choix une valeur enregistrée stable et un titre compréhensible. Changer un titre laisse alors intact le choix enregistré.

| Préférence du site | Type de réglage | Exemple |
| --- | --- | --- |
| Inclure les festivals | `boolean` | Désactivé par défaut |
| Région du catalogue | `select` | L'un des codes de région du site |
| Types de sorties | `multiselect` | Les albums et les singles, mais pas les extraits |
| Adresse de catalogue personnalisée | `string` | Une URL que le site accepte |

La valeur par défaut d'un `select` est l'une des valeurs autorisées ; celle d'un `multiselect` est un tableau de valeurs autorisées. Lisez-les avec `getString` et `getStringSet`. Le manifeste fournit les valeurs par défaut : `getString(key)` n'a donc pas besoin d'une seconde copie dans le code Java. Si une version suivante retire une option, PipePipe ignore cette valeur enregistrée.

Une adresse personnalisée convient pour un seul point d'accès. Pour un service comme PeerTube, où l'on passe d'un serveur à l'autre, regardez `ServiceInstances`. L'application fournit le sélecteur et le service gère sa liste d'instances. Changez de site, puis rouvrez un élément enregistré sur le premier : il doit toujours s'ouvrir sur son site d'origine.

Pour l'identité visuelle, fournissez une icône carrée, transparente et d'une seule couleur, qui reste lisible une fois teintée. Le thème peut définir des couleurs primaires claire et sombre. Le mode noir utilise la couleur sombre.

## Quelles fonctions demandent un compte ? {#which-features-need-an-account}

Si le catalogue ou la lecture est inutilisable sans compte, faites de la connexion la première étape. Des archives réservées aux membres peuvent exiger une connexion pour tout le service. Des archives publiques peuvent s'en passer complètement. Pour un catalogue mixte, expliquez quels enregistrements ou quelles actions demandent une connexion.

Déclarez `login` dans `plugin.json` pour obtenir l'écran de compte. PipePipe gère la connexion web pour les comptes à cookies et la saisie manuelle d'un jeton. Si le service n'a besoin que d'un seul mode, n'ajoutez pas `login.functions`. Ne déclarez des choix séparés que s'il y a une raison d'utiliser le compte pour une fonction et pas pour une autre.

**PipePipe met le service à jour tout seul** au démarrage et quand les réglages du compte changent, y compris à la déconnexion. Un plugin qui lit l'état du compte du service à chaque requête n'a pas besoin d'écouter les changements. Si le plugin crée un client d'API à part qui copie ces valeurs une seule fois, seule cette copie doit être rafraîchie. La [mise à jour du compte par l'application](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/plugin/PluginManager.kt) agit sur le service, pas sur les objets privés créés par le plugin.

## Que doit dire un échec ? {#what-should-a-failure-mean}

Quand quelqu'un ouvre un concert réservé aux abonnés, il doit savoir si se connecter aiderait. Une erreur d'analyse générique ferait passer une restriction normale pour un plugin cassé. Choisissez la raison la plus précise que le site donne vraiment.

| Ce qui s'est passé | Signal |
| --- | --- |
| Le site demande explicitement une connexion | `NeedLoginException` |
| L'élément est privé, payant, limité par l'âge ou par la région | Le sous-type correspondant d'`AccessRestrictedException`, comme `PaidContentException` |
| L'enregistrement a été supprimé | `ContentNotAvailableException` |
| Le direct n'a pas commencé | `LiveNotStartException` |
| Le site a renvoyé une autre structure et des données indispensables sont illisibles | `ParsingException`, avec l'opération en échec et sa cause |
| Un champ facultatif est absent | La valeur vide documentée pour ce champ ; le reste de l'élément reste utilisable |

Attraper `ParsingException` ne couvre ni les restrictions ni les contenus indisponibles. Un WebView manquant est un problème de l'appareil. Séparez ces cas pour décider si un nouvel essai peut aider. La hiérarchie complète est dans [Erreurs et exceptions](/fr/extractor/errors).

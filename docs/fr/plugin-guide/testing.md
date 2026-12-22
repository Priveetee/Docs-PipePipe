# Construire, installer et publier un plugin

Utilisez une **version debug de PipePipe** et l'émulateur Android standard pour installer un paquet depuis votre ordinateur. L'émulateur peut atteindre un dépôt local, sans publication. Une version normale de PipePipe exige un dépôt HTTPS.

## Construire le premier paquet {#build-the-first-package}

Placez-vous à la racine de votre copie de [PipePipePluginTemplate](https://github.com/InfinityLoop1308/PipePipePluginTemplate#requirements). Utilisez le JDK 25 et les paquets `build-tools;37.0.0` et `platforms;android-36` du SDK Android. Indiquez l'emplacement du SDK avec `ANDROID_HOME`, ou avec `sdk.dir` dans `local.properties`. Pour utiliser un extracteur cloné à côté, ajoutez `extractorDir=../PipePipeExtractor` dans `local.properties` ; sinon, la construction suit la branche `main` de l'extracteur.

```sh
./gradlew :tools:genKey   # La première fois seulement, si vous n'avez pas signing.key
./gradlew :tools:index
python3 -m http.server 8000 --bind 127.0.0.1 --directory build/repo
```

Gardez `signing.key` privé et sauvegardé. Lancez le serveur depuis la racine du projet, en ne servant **que `build/repo`**. Ce dossier doit contenir `index.json` et le `.ppp` qu'il désigne. Vérifiez qu'il ne reste pas de paquets d'anciennes constructions : la tâche d'index prend tous les `.ppp` du dossier.

## Installer dans l'émulateur {#install-on-the-emulator}

1. Dans le navigateur de l'émulateur, ouvrez `http://10.0.2.2:8000/index.json`. Vous devez recevoir l'index. `10.0.2.2` désigne l'ordinateur de développement vu depuis l'émulateur ; `localhost` désignerait l'émulateur lui-même.
2. Dans l'application debug, activez **Paramètres > Plugins > Autoriser les plugins**. Choisissez **Ajouter un dépôt** et saisissez la même URL, avec `index.json`.
3. Trouvez le service sous **Disponibles**, installez-le et redémarrez PipePipe. Ouvrez le menu des services et sélectionnez-le. Voir les [captures de l'installation](/fr/user-guide/plugins).
4. Pour la construction suivante, augmentez `versionCode`, relancez `./gradlew :tools:index` dans un autre terminal et actualisez le dépôt. Installez la mise à jour et redémarrez, puis vérifiez la version installée.

Si le navigateur reçoit l'index mais que PipePipe refuse l'adresse, vérifiez la variante de l'application. L'exception pour HTTP se trouve dans l'[application debug](https://github.com/InfinityLoop1308/PipePipeClient/blob/HEAD/app/src/main/java/org/schabi/newpipe/settings/PluginSettingsFragment.kt). Un plugin compilé en local ne transforme pas une version publiée en version debug.

## Distinguer les problèmes de construction et d'appareil {#separate-build-problems-from-device-problems}

Il y a trois vérifications de version différentes :

- **L'API de plugins.** L'hôte accepte la même version majeure, avec une mineure qui ne dépasse pas la sienne. Un plugin qui vise `1.3` a besoin d'un hôte qui gère au moins `1.3` dans la version majeure 1. Baisser ce numéro ne fait pas apparaître les classes manquantes.
- **L'extracteur et les bibliothèques.** Le modèle compile avec l'extracteur, nanojson, jsoup, commons-lang3 et les annotations spotbugs fournis par PipePipe. Une bibliothèque visible par Gradle n'est pas forcément présente sur le téléphone. Utilisez des API stables et vérifiez l'hôte que vous comptez prendre en charge.
- **Le système Android.** Le JDK 25 construit le projet, mais c'est Android qui l'exécute. Une variante de méthode présente sur l'ordinateur peut manquer sur Android 7 (API 24), le minimum du modèle. L'[encodage d'URL dans la recherche Twitch](https://github.com/MohrJonas/TwitchPipePipePlugin/issues/3) en était un exemple.

## Si quelque chose ne va pas {#if-something-goes-wrong}

Notez la version de l'application, le niveau d'API d'Android, la version installée du plugin, le mode de compte et la plus petite action qui échoue. Dans Android Studio, ouvrez Logcat sur le processus PipePipe en cours. Videz la vue, refaites l'action une fois, puis cherchez la première cause et la première ligne qui appartient au plugin. Dans l'API 1.3, `PluginContext` fournit les préférences et l'id du plugin, pas de journal dédié.

| Symptôme | Première comparaison |
| --- | --- |
| Un lien marche depuis la recherche, mais pas depuis Partager | Comparez l'URL d'origine et le [lien canonique](./playback#which-url-should-i-return). |
| La lecture n'échoue qu'à la deuxième visite | Rouvrez après l'[expiration de l'URL du média](./playback#why-does-it-only-work-the-first-time). |
| La page s'ouvre, mais un enregistrement s'arrête aussitôt sur un écran noir | Vérifiez [où va le manifeste](./playback#manifests). |
| La progression est visible, mais la lecture repart du début | Vérifiez la [durée sur la page de détail](./playback#resume) d'une longue rediffusion. |
| Une seule catégorie de recherche échoue | Comparez la [requête et sa suite](./discovery#keep-the-same-search-across-pages) avec la recherche sans filtre. |
| La chaîne marche, mais rien n'arrive dans les abonnements | Comparez la [liste principale et les onglets](./subscriptions#what-does-a-refresh-read). |
| Cela ne marche que sur ordinateur ou sur un téléphone récent | Cherchez la première classe ou méthode manquante sur la plus ancienne version d'Android. |

## Partager le plugin est facultatif {#sharing-the-plugin-is-optional}

Pour un usage personnel, vous pouvez vous arrêter après l'installation. Pour une mise à jour, gardez le même `pluginId`, la même clé de signature et les mêmes liens enregistrés. Augmentez `versionCode` à chaque publication ; `versionName` est le libellé affiché.

**Votre propre dépôt.** Hébergez l'index et les paquets en HTTPS. Les gens ajoutent l'URL d'`index.json`. Si `package` est relatif, placez le paquet au chemin correspondant à côté de l'index. Vérifiez l'adresse depuis un autre appareil.

**Le dépôt communautaire.** Suivez les [règles de soumission](https://github.com/InfinityLoop1308/awesome-pipepipe-plugins#submit-your-plugin). Utilisez une URL de paquet absolue en HTTPS, donnez un lien vers les sources publiques, indiquez honnêtement le type de contenu et ajoutez la ligne du tableau. La première inscription est relue par un mainteneur. Pour les versions suivantes, envoyez-y aussi la nouvelle entrée : une release GitHub seule laisse cet index pointer vers l'ancien paquet. Les mises à jour éligibles sont fusionnées quand les vérifications du dépôt passent ; cela n'installe rien sur les appareils.

Activez le suivi des problèmes du projet et mettez son adresse HTTPS dans `issueUrl`. PipePipe peut alors diriger les rapports vers l'auteur du plugin. Pour un problème qui demande un changement dans l'application ou l'extracteur, joignez une reproduction minimale et les versions concernées. Retirez des rapports toute information privée sur le compte.

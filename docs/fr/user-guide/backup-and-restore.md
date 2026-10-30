# Sauvegarde et restauration

PipePipe conserve sa base de données sur l'appareil. Une sauvegarde peut contenir
abonnements, historique, playlists, positions de lecture et réglages. Gardez un
export avant une réinitialisation, une migration ou le test d'une préversion.

## Créer une sauvegarde

1. Ouvrez **Paramètres → Sauvegarde**.
2. Sélectionnez **Exporter la base de données**.
3. Choisissez un emplacement que vous retrouverez et terminez le sélecteur de fichiers Android.
4. Copiez le fichier hors de l'appareil si cette sauvegarde compte réellement.

<div class="screenshot-callout" role="img" aria-label="Écran Sauvegarde PipePipe avec Import database et Export database surlignés">
  <img src="/screenshots/pipepipe-backup-5.5.0-api36.png" alt="Réglages Sauvegarde PipePipe sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="300" width="1056" height="230" rx="28" />
    <circle class="callout-number" cx="760" cy="300" r="42" /><text x="760" y="300">1</text>
    <rect class="callout-box" x="12" y="545" width="1056" height="185" rx="28" />
    <circle class="callout-number" cx="760" cy="545" r="42" /><text x="760" y="545">2</text>
  </svg>
</div>

*Capture de référence : Android 16/API 36. **1** importe et peut remplacer les données locales ; **2** crée l'export de récupération à faire d'abord.*

::: warning Une sauvegarde peut contenir des données de visionnage personnelles
Traitez l'export comme une archive privée. Ne le joignez pas à une issue publique
et ne l'envoyez pas à une personne non fiable.
:::

## Restaurer une sauvegarde

1. Créez d'abord un export actuel : l'import peut remplacer historique,
   abonnements, playlists et, selon le choix, les réglages.
2. Ouvrez **Paramètres → Sauvegarde → Importer la base de données**.
3. Sélectionnez le fichier et lisez les choix d'import avant confirmation.
4. Redémarrez PipePipe si Android ou l'application le demande.

## Migrer vers une autre application

PipePipe n'exporte pas toute sa base de données au format d'une autre
application. Pour emporter vos abonnements ailleurs, utilisez **Paramètres →
Sauvegarde → Exporter les abonnements**, qui les écrit dans un fichier JSON,
puis vérifiez que l'application de destination sait importer ce fichier.
Conservez l'export PipePipe normal comme copie de récupération.

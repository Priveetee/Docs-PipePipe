# Sauvegarde et restauration

PipePipe garde tout sur votre appareil : abonnements, historique, playlists,
positions de lecture et réglages. Il n'existe pas de compte PipePipe pour les
récupérer ; une sauvegarde est donc votre seule copie. Faites-en une avant de
réinitialiser l'app, de changer de téléphone ou d'essayer une préversion.

<div class="screenshot-callout" role="img" aria-label="Écran Sauvegarde avec l'import, l'export et la sauvegarde planifiée surlignés">
  <img src="/screenshots/pipepipe-backup-5.6.2-api36.png" alt="Réglages Sauvegarde de PipePipe sur Android 16">
  <svg viewBox="0 0 1080 2400" aria-hidden="true">
    <rect class="callout-box" x="12" y="322" width="1056" height="186" rx="28" />
    <circle class="callout-number" cx="900" cy="322" r="42" /><text x="900" y="322">1</text>
    <rect class="callout-box" x="12" y="566" width="1056" height="140" rx="28" />
    <circle class="callout-number" cx="900" cy="566" r="42" /><text x="900" y="566">2</text>
    <rect class="callout-box" x="12" y="766" width="1056" height="186" rx="28" />
    <circle class="callout-number" cx="900" cy="766" r="42" /><text x="900" y="766">3</text>
  </svg>
</div>

***1** restaure une sauvegarde et remplace ce que contient l'app. **2** en crée
une. **3** en crée une régulièrement, sans que vous ayez à y penser.*

## Faire une sauvegarde

1. Ouvrez **Paramètres > Sauvegarde**.
2. Touchez **Exporter la base de données**.
3. Choisissez un dossier que vous retrouverez facilement, puis enregistrez le
   fichier.
4. Si cette sauvegarde compte pour vous, copiez le fichier sur un autre appareil.

::: warning Une sauvegarde est privée
Elle contient ce que vous avez regardé et les chaînes que vous suivez. Ne la
joignez pas à une issue publique et ne l'envoyez pas à une personne en qui vous
n'avez pas confiance.
:::

## Sauvegarder automatiquement

1. Ouvrez **Paramètres > Sauvegarde** et activez **Sauvegarde planifiée**.
2. Android demande un dossier. Choisissez-en un dans **Documents**, par exemple,
   puis confirmez l'accès.
3. Touchez **Intervalle de sauvegarde planifiée** pour choisir la fréquence :
   toutes les 12 heures, tous les jours (par défaut), tous les 3 jours ou tous
   les 7 jours.

![Sauvegarde planifiée activée, avec son dossier et son intervalle](/screenshots/pipepipe-backup-scheduled-5.6.2-api36.png)

La première sauvegarde est écrite tout de suite ; vérifiez que le fichier est
bien là. Son nom commence par `PipePipeData-auto-`, suivi de la date et de
l'heure. PipePipe attend quand la batterie est faible.

Les anciennes sauvegardes ne sont jamais supprimées. Ouvrez le dossier de temps
en temps et retirez celles dont vous n'avez plus besoin.

Pour garder les copies sur un second appareil, laissez une app de
synchronisation de fichiers comme Syncthing surveiller ce dossier. PipePipe n'a
pas de synchronisation intégrée.

### « Échec de la sauvegarde planifiée » {#echec-de-la-sauvegarde-planifiee}

PipePipe ne peut plus écrire dans le dossier : il a été supprimé, renommé, ou
Android a retiré l'accès. Ouvrez **Paramètres > Sauvegarde > Dossier de
sauvegarde planifiée** et choisissez le dossier de nouveau.

## Restaurer une sauvegarde

1. Exportez d'abord l'état actuel. L'import **remplace** votre historique, vos
   abonnements et vos playlists ; il ne s'y ajoute pas.
2. Ouvrez **Paramètres > Sauvegarde > Importer la base de données**.
3. Choisissez le fichier. PipePipe demande ensuite s'il faut aussi importer les
   réglages.
4. Redémarrez PipePipe s'il le demande, puis vérifiez quelques abonnements et
   une playlist.

Si l'import d'une sauvegarde NewPipe échoue, refaites un export dans NewPipe et
utilisez ce nouveau fichier.

## Seulement vos réglages

En bas du même écran, trois entrées concernent uniquement les réglages. Votre
historique et vos abonnements ne sont pas touchés.

- **Importer les paramètres** remplace vos réglages par ceux d'un fichier.
- **Exporter les paramètres** les enregistre dans un fichier.
- **Réinitialiser les paramètres** remet chaque réglage à sa valeur par défaut.

![Sections Abonnements et Paramètres de l'écran Sauvegarde](/screenshots/pipepipe-backup-end-5.6.2-api36.png)

## Passer à une autre app

Une autre app ne sait pas lire une base PipePipe. Emportez plutôt vos
abonnements :

1. Ouvrez **Paramètres > Sauvegarde > Exporter les abonnements** et enregistrez
   le fichier JSON.
2. Vérifiez dans l'autre app qu'elle peut importer des abonnements depuis un tel
   fichier.
3. Gardez l'export PipePipe complet comme copie de secours jusqu'à ce que tout
   soit en place.

Vous quittez une app qui copie PipePipe ? Les étapes sont dans
[Vous avez installé une copie](./official-app#vous-avez-installe-une-copie).

**Effacer les abonnements**, juste en dessous, retire toutes les chaînes
que vous suivez. Il n'y a pas de retour en arrière ; exportez d'abord.

Un import s'est mal passé ? Voyez [Configuration, mises à jour et
sauvegardes](/fr/issues/setup#problemes-d-import).

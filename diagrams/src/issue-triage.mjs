export default (d) => {
    d.title(
        ["Finding the right page", "Trouver la bonne page", "Encontrar la página correcta"],
        [
            "Start from what you see on the screen. Each box is a page of this guide.",
            "Partez de ce que vous voyez à l'écran. Chaque case est une page de ce guide.",
            "Empieza por lo que ves en la pantalla. Cada recuadro es una página de esta guía.",
        ]
    );
    const update = d.one({
        icon: "download",
        fill: "yellow",
        title: ["Update, then try once more", "Mettez à jour, puis réessayez", "Actualiza y vuelve a probar"],
    });
    const what = d.one(
        { icon: "search", fill: "orange", title: ["What goes wrong?", "Qu'est-ce qui ne va pas ?", "¿Qué falla?"] },
        { before: 34, width: 0.62 }
    );
    d.arrow(update, what, { color: "flow" });
    const rows = [
        [
            ["circle-play", ["A video", "Une vidéo", "Un vídeo"], ["does not start, stops or buffers", "ne démarre pas, s'arrête ou charge", "no empieza, se para o carga"], "red"],
            ["tv", ["The picture", "L'image", "La imagen"], ["stutters, is black, or on a TV", "saccade, est noire, ou sur une TV", "va a saltos, está negra o en una TV"], "red"],
            ["maximize", ["The player", "Le lecteur", "El reproductor"], ["fullscreen, popup, queue", "plein écran, fenêtre, file", "pantalla completa, ventana, cola"], "red"],
        ],
        [
            ["rss", ["Feed and lists", "Flux et listes", "Feed y listas"], ["missing channel or video", "chaîne ou vidéo absente", "falta un canal o un vídeo"], "blue"],
            ["funnel", ["Filters", "Filtres", "Filtros"], ["a blocked item still shows", "un élément bloqué s'affiche", "aparece algo bloqueado"], "blue"],
            ["hard-drive-download", ["Downloads", "Téléchargements", "Descargas"], ["stuck, slow or failed", "bloqués, lents ou ratés", "paradas, lentas o fallidas"], "blue"],
        ],
        [
            ["user", ["Accounts", "Comptes", "Cuentas"], ["login, missing service", "connexion, service absent", "sesión, servicio ausente"], "purple"],
            ["archive", ["Setup", "Installation", "Instalación"], ["install, update, backup", "installer, sauvegarder", "instalar, copia de seguridad"], "purple"],
            ["languages", ["Display", "Affichage", "Pantalla"], ["language, titles, menus", "langue, titres, menus", "idioma, títulos, menús"], "purple"],
        ],
    ];
    let bottom = null;
    rows.forEach((row, i) => {
        const boxes = d.row(
            row.map(([icon, title, sub, fill]) => ({ icon, title, sub, fill })),
            { before: i ? 20 : 50, gap: 22 }
        );
        if (!i) boxes.forEach((b, k) => d.arrow(what, b, { color: "flow", from: [0.2, 0.5, 0.8][k] }));
        bottom = boxes[1];
    });
    const report = d.one(
        {
            icon: "message-square-warning",
            fill: "grey",
            title: ["Still not solved? Send a report", "Toujours là ? Envoyez un rapport", "¿Sigue igual? Envía un informe"],
        },
        { before: 40 }
    );
    d.arrow(bottom, report, { dashed: true });
};

export default (d) => {
    d.title(
        ["First request and next requests", "Première requête et suivantes", "Primera petición y siguientes"],
        [
            "The first one prepares the formats. The next ones say what is already there.",
            "La première prépare les formats. Les suivantes disent ce qui est déjà là.",
            "La primera prepara los formatos. Las siguientes dicen lo que ya está.",
        ]
    );
    d.sequence(
        [
            { icon: "smartphone", fill: "yellow", title: "PipePipe" },
            { icon: "server", fill: "purple", title: ["SABR server", "Serveur SABR", "Servidor SABR"] },
        ],
        [
            { note: ["Preparation", "Préparation", "Preparación"] },
            {
                from: 0,
                to: 1,
                label: [
                    "start position, preferred formats, no buffered range",
                    "position de départ, formats préférés, aucune plage en mémoire",
                    "posición inicial, formatos preferidos, ningún rango en búfer",
                ],
            },
            {
                from: 1,
                to: 0,
                reply: true,
                label: [
                    "initialization of each format, first segments",
                    "initialisation de chaque format, premiers segments",
                    "inicialización de cada formato, primeros segmentos",
                ],
            },
            { note: ["Playback, repeated", "Lecture, en boucle", "Reproducción, en bucle"], fill: "green" },
            {
                from: 0,
                to: 1,
                label: [
                    "selected tracks, buffered ranges, player time, cookie",
                    "pistes choisies, plages en mémoire, position, cookie",
                    "pistas elegidas, rangos en búfer, posición, cookie",
                ],
            },
            {
                from: 1,
                to: 0,
                reply: true,
                label: [
                    "next segments, next cookie, wait time if any",
                    "segments suivants, nouveau cookie, attente éventuelle",
                    "siguientes segmentos, nueva cookie, espera si la hay",
                ],
            },
        ],
        { gap: 190 }
    );
};

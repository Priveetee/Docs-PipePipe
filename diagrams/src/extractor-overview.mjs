export default (d) => {
    d.title(
        ["The app and the extractor", "L'application et l'extracteur", "La aplicación y el extractor"],
        [
            "The app shows and plays. The extractor talks to each site and returns the same kind of data.",
            "L'application affiche et lit. L'extracteur parle à chaque site et rend toujours le même type de données.",
            "La aplicación muestra y reproduce. El extractor habla con cada sitio y devuelve siempre el mismo tipo de datos.",
        ]
    );
    const app = d.one({
        icon: "smartphone",
        fill: "yellow",
        title: ["PipePipe app", "Application PipePipe", "Aplicación PipePipe"],
        sub: ["Screens, player, downloads, network access", "Écrans, lecteur, téléchargements, accès au réseau", "Pantallas, reproductor, descargas, acceso a la red"],
    });
    const core = d.one(
        {
            icon: "puzzle",
            fill: "blue",
            title: ["Extractor", "Extracteur", "Extractor"],
            sub: ["One set of interfaces for every service", "Les mêmes interfaces pour tous les services", "Las mismas interfaces para todos los servicios"],
        },
        { before: 66 }
    );
    d.arrow(app, core, { color: "flow", from: 0.3, to: 0.3, label: ["link or search", "lien ou recherche", "enlace o búsqueda"] });
    d.arrow(core, app, {
        from: 0.62,
        to: 0.62,
        label: ["videos, channels, comments", "vidéos, chaînes, commentaires", "vídeos, canales, comentarios"],
    });
    const zones = d.zones(
        [
            {
                icon: "package-check",
                label: ["Built in", "Intégrés", "Integrados"],
                draw: () => {
                    d.one({ icon: "si:siYoutube", side: true, title: "YouTube", fill: "red" });
                    d.one({ icon: "si:siBilibili", side: true, title: "BiliBili", fill: "red" }, { before: 12 });
                    d.one({ icon: "si:siNiconico", side: true, title: "NicoNico", fill: "red" }, { before: 12 });
                },
            },
            {
                icon: "blocks",
                label: ["Plugins to install", "Plugins à installer", "Plugins por instalar"],
                draw: () => {
                    d.row(
                        [
                            { title: "SoundCloud", fill: "purple" },
                            { title: "Bandcamp", fill: "purple" },
                        ],
                        { gap: 12 }
                    );
                    d.row(
                        [
                            { title: "PeerTube", fill: "purple" },
                            { title: "media.ccc.de", fill: "purple" },
                        ],
                        { gap: 12, before: 12 }
                    );
                    d.one({ title: ["Any other service", "Tout autre service", "Cualquier otro servicio"], fill: "purple", dashed: true }, { before: 12 });
                },
                w: 1.5,
            },
        ],
        { before: 50, gap: 30 }
    );
    for (const zone of zones) d.arrow(core, zone, { color: "flow" });
};

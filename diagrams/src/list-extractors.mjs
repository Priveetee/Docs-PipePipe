export default (d) => {
    d.title(
        ["The list extractors", "Les extracteurs de listes", "Los extractores de listas"],
        [
            "They all give a first page, then the next one on request.",
            "Ils donnent tous une première page, puis la suivante à la demande.",
            "Todos dan una primera página y luego la siguiente a petición.",
        ]
    );
    const base = d.one({
        icon: "list-video",
        fill: "yellow",
        title: "ListExtractor",
        sub: "getInitialPage(), getPage(next)",
    });
    const top = d.row(
        [
            { title: "Channel", fill: "blue", sub: ["videos of a channel", "vidéos d'une chaîne", "vídeos de un canal"] },
            { title: "Playlist", fill: "blue", sub: ["videos of a playlist", "vidéos d'une playlist", "vídeos de una lista"] },
            { title: "Search", fill: "blue", sub: ["results of a search", "résultats de recherche", "resultados de búsqueda"] },
        ],
        { before: 46, gap: 26 }
    );
    for (const box of top) d.arrow(base, box, { color: "flow" });
    d.row(
        [
            { title: "Comments", fill: "blue", sub: ["and their replies", "et leurs réponses", "y sus respuestas"] },
            { title: "Kiosk", fill: "blue", sub: ["trending and charts", "tendances et classements", "tendencias y listas"] },
            { title: "Feed", fill: "blue", sub: ["fast feed, if the service has one", "flux rapide, si le service en a un", "feed rápido, si el servicio lo tiene"] },
        ],
        { before: 16, gap: 26 }
    );
    d.row(
        [
            { title: "BulletComments", fill: "blue", sub: ["comments shown over the video", "commentaires affichés sur la vidéo", "comentarios sobre el vídeo"] },
            {
                title: "ChannelTab",
                fill: "green",
                w: 2,
                sub: [
                    "videos, shorts, livestreams, playlists, podcasts, courses, albums, tracks, channels",
                    "vidéos, shorts, directs, playlists, podcasts, cours, albums, pistes, chaînes",
                    "vídeos, shorts, directos, listas, pódcast, cursos, álbumes, pistas, canales",
                ],
            },
        ],
        { before: 16, gap: 26 }
    );
};

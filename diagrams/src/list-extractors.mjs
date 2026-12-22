export default (d) => {
    d.title(
        ["The list extractors", "Les extracteurs de listes", "Los extractores de listas", "列表提取器"],
        [
            "They all give a first page, then the next one on request.",
            "Ils donnent tous une première page, puis la suivante à la demande.",
            "Todos dan una primera página y luego la siguiente a petición.",
            "它们都先给出第一页，再按需给出下一页。",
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
            { title: "Channel", fill: "blue", sub: ["videos of a channel", "vidéos d'une chaîne", "vídeos de un canal", "频道的视频"] },
            { title: "Playlist", fill: "blue", sub: ["videos of a playlist", "vidéos d'une playlist", "vídeos de una lista", "播放列表的视频"] },
            { title: "Search", fill: "blue", sub: ["results of a search", "résultats de recherche", "resultados de búsqueda", "搜索结果"] },
        ],
        { before: 46, gap: 26 }
    );
    for (const box of top) d.arrow(base, box, { color: "flow" });
    d.row(
        [
            { title: "Comments", fill: "blue", sub: ["and their replies", "et leurs réponses", "y sus respuestas", "以及回复"] },
            { title: "Kiosk", fill: "blue", sub: ["trending and charts", "tendances et classements", "tendencias y listas", "热门和排行榜"] },
            { title: "Feed", fill: "blue", sub: ["fast feed, if the service has one", "flux rapide, si le service en a un", "feed rápido, si el servicio lo tiene", "快速推送，如果服务提供"] },
        ],
        { before: 16, gap: 26 }
    );
    d.row(
        [
            { title: "BulletComments", fill: "blue", sub: ["comments shown over the video", "commentaires affichés sur la vidéo", "comentarios sobre el vídeo", "显示在视频上的弹幕"] },
            {
                title: "ChannelTab",
                fill: "green",
                w: 2,
                sub: [
                    "videos, shorts, livestreams, playlists, podcasts, courses, albums, tracks, channels",
                    "vidéos, shorts, directs, playlists, podcasts, cours, albums, pistes, chaînes",
                    "vídeos, shorts, directos, listas, pódcast, cursos, álbumes, pistas, canales",
                    "视频、短视频、直播、播放列表、播客、课程、专辑、曲目、频道",
                ],
            },
        ],
        { before: 16, gap: 26 }
    );
};

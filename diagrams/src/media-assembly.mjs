export default (d) => {
    d.title(
        ["From segments to tracks", "Des segments aux pistes", "De los segmentos a las pistas", "从分段到轨道"],
        [
            "Each format is rebuilt on its own, in order, starting with its initialization.",
            "Chaque format est reconstruit à part, dans l'ordre, à partir de son initialisation.",
            "Cada formato se reconstruye por separado, en orden, desde su inicialización.",
            "每种格式单独按顺序重建，从初始化数据开始。",
        ]
    );
    const track = (label, icon, fill, before) => {
        let segments;
        const zone = d.zone(
            {
                icon,
                label,
                draw: () => {
                    segments = d.row(
                        [
                            { title: ["init", "init", "init", "init"], sub: ["codec and index", "codec et index", "códec e índice", "编码和索引"], fill: "orange", w: 2 },
                            { title: "1", fill },
                            { title: "2", fill },
                            { title: "…", fill },
                            { title: "n", fill },
                        ],
                        { gap: 30 }
                    );
                },
            },
            { before }
        );
        for (let i = 1; i < segments.length; i++) d.arrow(segments[i - 1], segments[i], { color: "flow" });
        return zone;
    };
    const video = track(["Video format", "Format vidéo", "Formato de vídeo", "视频格式"], "film", "blue");
    const audio = track(["Audio format", "Format audio", "Formato de audio", "音频格式"], "audio-lines", "purple", 22);
    void video;
    const player = d.one(
        {
            icon: "circle-play",
            fill: "green",
            title: ["The player reads both tracks", "Le lecteur lit les deux pistes", "El reproductor lee las dos pistas", "播放器读取两条轨道"],
        },
        { before: 40 }
    );
    d.arrow(audio, player, { color: "flow" });
    d.note([
        "Ended livestream: there is no separate initialization, every segment carries its own.",
        "Direct terminé : pas d'initialisation à part, chaque segment contient la sienne.",
        "Directo terminado: no hay inicialización aparte, cada segmento lleva la suya.",
        "已结束的直播：没有单独的初始化数据，每个分段都自带。",
    ]);
};

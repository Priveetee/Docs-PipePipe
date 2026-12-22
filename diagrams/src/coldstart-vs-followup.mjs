export default (d) => {
    d.title(
        ["First request and next requests", "Première requête et suivantes", "Primera petición y siguientes", "第一个请求和后续请求"],
        [
            "The first one prepares the formats. The next ones say what is already there.",
            "La première prépare les formats. Les suivantes disent ce qui est déjà là.",
            "La primera prepara los formatos. Las siguientes dicen lo que ya está.",
            "第一个请求准备格式，后续请求说明已经收到了什么。",
        ]
    );
    d.sequence(
        [
            { icon: "smartphone", fill: "yellow", title: "PipePipe" },
            { icon: "server", fill: "purple", title: ["SABR server", "Serveur SABR", "Servidor SABR", "SABR 服务器"] },
        ],
        [
            { note: ["Preparation", "Préparation", "Preparación", "准备"] },
            {
                from: 0,
                to: 1,
                label: [
                    "start position, preferred formats, no buffered range",
                    "position de départ, formats préférés, aucune plage en mémoire",
                    "posición inicial, formatos preferidos, ningún rango en búfer",
                    "起始位置、首选格式、没有已缓冲范围",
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
                    "每种格式的初始化数据、最初的分段",
                ],
            },
            { note: ["Playback, repeated", "Lecture, en boucle", "Reproducción, en bucle", "播放，不断重复"], fill: "green" },
            {
                from: 0,
                to: 1,
                label: [
                    "selected tracks, buffered ranges, player time, cookie",
                    "pistes choisies, plages en mémoire, position, cookie",
                    "pistas elegidas, rangos en búfer, posición, cookie",
                    "所选轨道、已缓冲范围、播放位置、cookie",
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
                    "后续分段、新的 cookie、可能的等待时间",
                ],
            },
        ],
        { gap: 190 }
    );
};

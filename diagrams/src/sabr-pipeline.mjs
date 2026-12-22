export default (d) => {
    d.title(
        ["How SABR playback works", "Comment marche la lecture SABR", "Cómo funciona la reproducción SABR", "SABR 播放的工作方式"],
        [
            "The same loop runs again and again until the end of the video.",
            "La même boucle tourne jusqu'à la fin de la vidéo.",
            "El mismo bucle se repite hasta el final del vídeo.",
            "同一个循环不断重复，直到视频结束。",
        ]
    );
    d.right -= 34;
    const player = d.one({
        icon: "file-text",
        fill: "grey",
        title: ["Player response", "Réponse « player »", "Respuesta «player»", "player 响应"],
        sub: [
            "Server address, formats and stream configuration",
            "Adresse du serveur, formats et configuration du flux",
            "Dirección del servidor, formatos y configuración",
            "服务器地址、格式和流配置",
        ],
    });
    const request = d.one(
        {
            icon: "send",
            fill: "yellow",
            title: ["Build the request", "Construire la requête", "Construir la petición", "构建请求"],
            sub: [
                "Position, chosen tracks, buffered ranges, PO token",
                "Position, pistes choisies, plages en mémoire, jeton PO",
                "Posición, pistas elegidas, rangos en búfer, token PO",
                "位置、所选轨道、已缓冲范围、PO 令牌",
            ],
        },
        { before: 36 }
    );
    const server = d.one(
        { icon: "server", fill: "purple", title: ["YouTube SABR server", "Serveur SABR de YouTube", "Servidor SABR de YouTube", "YouTube SABR 服务器"] },
        { before: 36 }
    );
    const ump = d.one(
        {
            icon: "layers",
            fill: "blue",
            title: ["UMP response", "Réponse UMP", "Respuesta UMP", "UMP 响应"],
            sub: ["Media parts mixed with instructions", "Des morceaux de média et des consignes", "Partes de media mezcladas con instrucciones", "媒体部分与指令混在一起"],
        },
        { before: 36 }
    );
    const [media, token] = d.row(
        [
            {
                icon: "circle-play",
                fill: "green",
                title: ["Media received", "Média reçu", "Media recibida", "收到媒体"],
                sub: ["Segments go to the player", "Les segments vont au lecteur", "Los segmentos van al reproductor", "分段交给播放器"],
            },
            {
                icon: "key-round",
                fill: "red",
                title: ["Token refused", "Jeton refusé", "Token rechazado", "令牌被拒绝"],
                sub: ["PipePipe makes a new one", "PipePipe en crée un autre", "PipePipe crea otro", "PipePipe 生成新的令牌"],
            },
        ],
        { before: 50, gap: 40 }
    );
    d.arrow(player, request, { color: "flow" });
    d.arrow(request, server, { color: "flow" });
    d.arrow(server, ump, { color: "flow" });
    d.arrow(ump, media, { color: "flow" });
    d.arrow(ump, token, { color: "flow" });
    const next = d.one(
        {
            icon: "refresh-cw",
            fill: "orange",
            title: ["Next request, with the new state", "Requête suivante, avec le nouvel état", "Siguiente petición, con el nuevo estado", "带着新状态发出下一个请求"],
        },
        { before: 36 }
    );
    d.arrow(media, next, { color: "flow" });
    d.arrow(token, next, { color: "flow" });
    d.arrow(next, request, { loop: "right" });
};

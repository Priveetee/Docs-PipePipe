const list = (d, fill, items) =>
    items.forEach(([title, sub], i) => d.one({ title, sub, fill }, { before: i ? 10 : 0 }));

export default (d) => {
    d.title(
        ["What a UMP response contains", "Ce que contient une réponse UMP", "Qué contiene una respuesta UMP", "UMP 响应包含什么"],
        [
            "One body, many parts in a row. The number is the part type.",
            "Un seul corps, plusieurs parties à la suite. Le numéro est le type de partie.",
            "Un solo cuerpo, varias partes seguidas. El número es el tipo de parte.",
            "一个响应正文，多个部分依次排列。数字是部分的类型。",
        ]
    );
    const [, , body] = d.row(
        [
            { title: ["type", "type", "tipo", "类型"], fill: "orange", w: 2 },
            { title: ["size", "taille", "tamaño", "大小"], fill: "orange", w: 2 },
            { title: ["content", "contenu", "contenido", "内容"], fill: "grey", w: 5 },
            { title: ["type", "type", "tipo", "类型"], fill: "orange", dashed: true, w: 2 },
            { title: "…", fill: "grey", dashed: true, w: 1 },
        ],
        { gap: 6 }
    );
    const zones = d.zones(
        [
            {
                icon: "film",
                label: ["Media", "Média", "Media", "媒体"],
                draw: () =>
                    list(d, "green", [
                        ["20", ["start of a segment", "début d'un segment", "inicio de un segmento", "分段开始"]],
                        ["21", ["its bytes", "ses octets", "sus bytes", "分段的字节"]],
                        ["22", ["end of the segment", "fin du segment", "fin del segmento", "分段结束"]],
                    ]),
            },
            {
                icon: "signpost",
                label: ["Instructions", "Consignes", "Instrucciones", "指令"],
                draw: () =>
                    list(d, "yellow", [
                        ["35", ["wait time and cookie", "attente et cookie", "espera y cookie", "等待时间和 cookie"]],
                        ["43", ["other server", "autre serveur", "otro servidor", "换服务器"]],
                        ["57", ["context to send back", "contexte à renvoyer", "contexto a devolver", "需要发回的上下文"]],
                        ["58", ["protection status", "état de protection", "estado de protección", "保护状态"]],
                    ]),
            },
            {
                icon: "info",
                label: ["Description", "Description", "Descripción", "描述"],
                draw: () =>
                    list(d, "blue", [
                        ["31", ["live window", "fenêtre du direct", "ventana del directo", "直播窗口"]],
                        ["42", ["initialization of a format", "initialisation d'un format", "inicialización de un formato", "某个格式的初始化数据"]],
                    ]),
            },
        ],
        { gap: 18, before: 50 }
    );
    zones.forEach((zone, i) => d.arrow(body, zone, { color: "flow", from: [0.1, 0.5, 0.9][i] }));
    d.note([
        "Audio and video parts can be mixed: a number in each part says which segment it belongs to.",
        "L'audio et la vidéo peuvent être mélangés : un numéro dans chaque partie indique son segment.",
        "Audio y vídeo pueden ir mezclados: un número en cada parte indica su segmento.",
        "音频和视频部分可以混在一起：每个部分里的数字说明它属于哪个分段。",
    ]);
};

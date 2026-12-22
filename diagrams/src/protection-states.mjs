export default (d) => {
    d.title(
        ["Protection status", "L'état de protection", "El estado de protección", "保护状态"],
        [
            "The server says with a number whether it still sends media.",
            "Le serveur indique par un numéro s'il envoie encore du média.",
            "El servidor indica con un número si sigue enviando media.",
            "服务器用一个数字说明是否还会发送媒体。",
        ]
    );
    const states = d.row(
        [
            {
                icon: "lock-open",
                fill: "green",
                title: ["1: open", "1 : ouvert", "1: abierto", "1：开放"],
                sub: ["Media flows", "Le média arrive", "La media llega", "媒体正常传输"],
            },
            {
                icon: "hourglass",
                fill: "yellow",
                title: ["2: pending", "2 : en attente", "2: pendiente", "2：待定"],
                sub: ["Token not accepted yet", "Jeton pas encore accepté", "Token aún no aceptado", "令牌尚未被接受"],
            },
            {
                icon: "lock",
                fill: "red",
                title: ["3: required", "3 : exigé", "3: exigido", "3：必需"],
                sub: ["No media at all", "Plus aucun média", "Nada de media", "完全没有媒体"],
            },
        ],
        { gap: 40 }
    );
    d.arrow(states[0], states[1], { dashed: true });
    d.arrow(states[1], states[2], { dashed: true });
    const retry = d.one(
        {
            icon: "key-round",
            fill: "blue",
            title: ["Make a new token", "Créer un nouveau jeton", "Crear un token nuevo", "生成新令牌"],
            sub: [
                "The old token maker is thrown away, because all its tokens would be refused",
                "L'ancien générateur est jeté, car tous ses jetons seraient refusés",
                "El generador anterior se descarta, porque todos sus tokens serían rechazados",
                "旧的令牌生成器会被丢弃，因为它的所有令牌都会被拒绝",
            ],
        },
        { before: 74 }
    );
    d.arrow(states[1], retry, {
        color: "flow",
        label: ["3 answers without media", "3 réponses sans média", "3 respuestas sin media", "连续 3 次响应没有媒体"],
        side: "left",
        max: 170,
    });
    d.arrow(states[2], retry, { color: "flow", label: ["at once", "aussitôt", "enseguida", "立即"] , max: 90 });
    const [back, stop] = d.row(
        [
            {
                icon: "circle-play",
                fill: "green",
                title: ["Media is back", "Le média revient", "Vuelve la media", "媒体恢复"],
                sub: ["The count starts again", "Le compteur repart à zéro", "El contador vuelve a cero", "计数重新开始"],
            },
            {
                icon: "circle-x",
                fill: "red",
                title: ["Still refused", "Toujours refusé", "Sigue rechazado", "仍被拒绝"],
                sub: ["Error after 3 new tokens", "Erreur après 3 nouveaux jetons", "Error tras 3 tokens nuevos", "3 个新令牌后报错"],
            },
        ],
        { before: 46, gap: 50 }
    );
    d.arrow(retry, back, { color: "flow" });
    d.arrow(retry, stop, { color: "flow" });
};

export default (d) => {
    d.title(
        ["Protection status", "L'état de protection", "El estado de protección"],
        [
            "The server says with a number whether it still sends media.",
            "Le serveur indique par un numéro s'il envoie encore du média.",
            "El servidor indica con un número si sigue enviando media.",
        ]
    );
    const states = d.row(
        [
            {
                icon: "lock-open",
                fill: "green",
                title: ["1: open", "1 : ouvert", "1: abierto"],
                sub: ["Media flows", "Le média arrive", "La media llega"],
            },
            {
                icon: "hourglass",
                fill: "yellow",
                title: ["2: pending", "2 : en attente", "2: pendiente"],
                sub: ["Token not accepted yet", "Jeton pas encore accepté", "Token aún no aceptado"],
            },
            {
                icon: "lock",
                fill: "red",
                title: ["3: required", "3 : exigé", "3: exigido"],
                sub: ["No media at all", "Plus aucun média", "Nada de media"],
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
            title: ["Make a new token", "Créer un nouveau jeton", "Crear un token nuevo"],
            sub: [
                "The old token maker is thrown away, because all its tokens would be refused",
                "L'ancien générateur est jeté, car tous ses jetons seraient refusés",
                "El generador anterior se descarta, porque todos sus tokens serían rechazados",
            ],
        },
        { before: 74 }
    );
    d.arrow(states[1], retry, {
        color: "flow",
        label: ["3 answers without media", "3 réponses sans média", "3 respuestas sin media"],
        side: "left",
        max: 170,
    });
    d.arrow(states[2], retry, { color: "flow", label: ["at once", "aussitôt", "enseguida"] , max: 90 });
    const [back, stop] = d.row(
        [
            {
                icon: "circle-play",
                fill: "green",
                title: ["Media is back", "Le média revient", "Vuelve la media"],
                sub: ["The count starts again", "Le compteur repart à zéro", "El contador vuelve a cero"],
            },
            {
                icon: "circle-x",
                fill: "red",
                title: ["Still refused", "Toujours refusé", "Sigue rechazado"],
                sub: ["Error after 3 new tokens", "Erreur après 3 nouveaux jetons", "Error tras 3 tokens nuevos"],
            },
        ],
        { before: 46, gap: 50 }
    );
    d.arrow(retry, back, { color: "flow" });
    d.arrow(retry, stop, { color: "flow" });
};

export default (d) => {
    d.title(
        ["What a session remembers", "Ce qu'une session retient", "Lo que recuerda una sesión"],
        [
            "Each answer changes the state, and the state shapes the next request.",
            "Chaque réponse change l'état, et l'état prépare la requête suivante.",
            "Cada respuesta cambia el estado, y el estado prepara la siguiente petición.",
        ]
    );
    d.right -= 120;
    const request = d.one({
        icon: "send",
        fill: "yellow",
        title: ["Send a request", "Envoyer une requête", "Enviar una petición"],
        sub: ["Numbered from zero", "Numérotée à partir de zéro", "Numerada desde cero"],
    });
    const read = d.one(
        {
            icon: "layers",
            fill: "blue",
            title: ["Read the answer", "Lire la réponse", "Leer la respuesta"],
            sub: ["Each finished segment goes out at once", "Chaque segment fini part aussitôt", "Cada segmento completo sale enseguida"],
        },
        { before: 36 }
    );
    let state;
    const zone = d.zone(
        {
            icon: "database",
            label: ["Session state", "État de la session", "Estado de la sesión"],
            fill: "grey",
            draw: () => {
                state = d.row(
                    [
                        { title: "Cookie", sub: ["given by the server", "donné par le serveur", "dado por el servidor"], fill: "paper" },
                        { title: ["Contexts", "Contextes", "Contextos"], sub: ["sent back as is", "renvoyés tels quels", "se devuelven tal cual"], fill: "paper" },
                        { title: ["Server", "Serveur", "Servidor"], sub: ["after a redirect", "après redirection", "tras redirección"], fill: "paper" },
                    ],
                    { gap: 12 }
                );
            },
        },
        { before: 36 }
    );
    void state;
    const wait = d.one(
        {
            icon: "hourglass",
            fill: "orange",
            title: ["Wait if the server asks", "Attendre si le serveur le demande", "Esperar si el servidor lo pide"],
            sub: ["30 seconds at most", "30 secondes au plus", "30 segundos como máximo"],
        },
        { before: 36 }
    );
    d.arrow(request, read, { color: "flow" });
    d.arrow(read, zone, { color: "flow" });
    d.arrow(zone, wait, { color: "flow" });
    d.arrow(wait, request, { loop: "right", label: ["until the end", "jusqu'à la fin", "hasta el final"] });
};

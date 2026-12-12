export default (d) => {
    d.title(
        ["From a link to a video", "D'un lien à une vidéo", "De un enlace a un vídeo"],
        [
            "The path of StreamInfo.getInfo(url), with YouTube as the example.",
            "Le chemin de StreamInfo.getInfo(url), avec YouTube comme exemple.",
            "El recorrido de StreamInfo.getInfo(url), con YouTube como ejemplo.",
        ]
    );
    const zone = d.zone({
        icon: "link",
        label: ["Without network", "Sans réseau", "Sin red"],
        fill: "grey",
        draw: () => {
            const boxes = d.row(
                [
                    { title: ["Find the service", "Trouver le service", "Buscar el servicio"], sub: "getServiceByUrl", fill: "yellow" },
                    { title: ["Clean the link", "Nettoyer le lien", "Limpiar el enlace"], sub: "fromUrl", fill: "yellow" },
                    { title: ["Create the extractor", "Créer l'extracteur", "Crear el extractor"], sub: "getStreamExtractor", fill: "yellow" },
                ],
                { gap: 34 }
            );
            d.arrow(boxes[0], boxes[1], { color: "flow" });
            d.arrow(boxes[1], boxes[2], { color: "flow" });
        },
    });
    const net = d.zone(
        {
            icon: "globe",
            label: ["fetchPage(): requests sent together", "fetchPage() : requêtes lancées ensemble", "fetchPage(): peticiones lanzadas a la vez"],
            fill: "grey",
            draw: () => {
                d.row(
                    [
                        { title: "player", sub: ["chosen endpoint", "endpoint choisi", "endpoint elegido"], fill: "purple" },
                        { title: "player", sub: "web", fill: "purple" },
                        { title: "next", sub: ["title, related", "titre, suggestions", "título, sugerencias"], fill: "purple" },
                        { title: ["dislikes", "dislikes", "dislikes"], sub: ["optional", "facultatif", "opcional"], fill: "purple", dashed: true },
                    ],
                    { gap: 14 }
                );
            },
        },
        { before: 40 }
    );
    const steps = d.row(
        [
            { title: ["Essential", "Essentiel", "Esencial"], sub: ["id, title, type. Must succeed", "id, titre, type. Doit réussir", "id, título, tipo. Debe funcionar"], fill: "red" },
            { title: ["Streams", "Flux", "Flujos"], sub: ["at least one is needed", "il en faut au moins un", "hace falta al menos uno"], fill: "blue" },
            { title: ["Optional", "Facultatif", "Opcional"], sub: ["an error here is only noted", "une erreur ici est juste notée", "aquí un error solo se anota"], fill: "blue" },
        ],
        { before: 46, gap: 34 }
    );
    const info = d.one({ icon: "circle-play", fill: "green", title: "StreamInfo" }, { before: 40 });
    d.arrow(zone, net, { color: "flow" });
    d.arrow(net, steps[0], { color: "flow" });
    d.arrow(steps[0], steps[1], { color: "flow" });
    d.arrow(steps[1], steps[2], { color: "flow" });
    d.arrow(steps[2], info, { color: "flow" });
};

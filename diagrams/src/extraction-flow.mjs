export default (d) => {
    d.title(
        ["From a link to a video", "D'un lien à une vidéo", "De un enlace a un vídeo", "从链接到视频"],
        [
            "The path of StreamInfo.getInfo(url), with YouTube as the example.",
            "Le chemin de StreamInfo.getInfo(url), avec YouTube comme exemple.",
            "El recorrido de StreamInfo.getInfo(url), con YouTube como ejemplo.",
            "以 YouTube 为例，看 StreamInfo.getInfo(url) 的过程。",
        ]
    );
    const zone = d.zone({
        icon: "link",
        label: ["Without network", "Sans réseau", "Sin red", "不访问网络"],
        fill: "grey",
        draw: () => {
            const boxes = d.row(
                [
                    { title: ["Find the service", "Trouver le service", "Buscar el servicio", "找到服务"], sub: "getServiceByUrl", fill: "yellow" },
                    { title: ["Clean the link", "Nettoyer le lien", "Limpiar el enlace", "整理链接"], sub: "fromUrl", fill: "yellow" },
                    { title: ["Create the extractor", "Créer l'extracteur", "Crear el extractor", "创建提取器"], sub: "getStreamExtractor", fill: "yellow" },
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
            label: ["fetchPage(): requests sent together", "fetchPage() : requêtes lancées ensemble", "fetchPage(): peticiones lanzadas a la vez", "fetchPage()：同时发出的请求"],
            fill: "grey",
            draw: () => {
                d.row(
                    [
                        { title: "player", sub: ["chosen endpoint", "endpoint choisi", "endpoint elegido", "所选端点"], fill: "purple" },
                        { title: "player", sub: "web", fill: "purple" },
                        { title: "next", sub: ["title, related", "titre, suggestions", "título, sugerencias", "标题、相关视频"], fill: "purple" },
                        { title: ["dislikes", "dislikes", "dislikes", "点踩数"], sub: ["optional", "facultatif", "opcional", "可选"], fill: "purple", dashed: true },
                    ],
                    { gap: 14 }
                );
            },
        },
        { before: 40 }
    );
    const steps = d.row(
        [
            { title: ["Essential", "Essentiel", "Esencial", "必需"], sub: ["id, title, type. Must succeed", "id, titre, type. Doit réussir", "id, título, tipo. Debe funcionar", "id、标题、类型，必须成功"], fill: "red" },
            { title: ["Streams", "Flux", "Flujos", "流"], sub: ["at least one is needed", "il en faut au moins un", "hace falta al menos uno", "至少需要一个"], fill: "blue" },
            { title: ["Optional", "Facultatif", "Opcional", "可选"], sub: ["an error here is only noted", "une erreur ici est juste notée", "aquí un error solo se anota", "这里出错只会被记录"], fill: "blue" },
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

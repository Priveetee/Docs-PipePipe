export default (d) => {
    d.title(
        ["The pieces of one service", "Les pièces d'un service", "Las piezas de un servicio", "一个服务的组成部分"],
        [
            "Every service has this shape. Only the content of each box changes.",
            "Tous les services ont cette forme. Seul le contenu des cases change.",
            "Todos los servicios tienen esta forma. Solo cambia el contenido de cada recuadro.",
            "每个服务都是这个结构，变化的只是每个框里的内容。",
        ]
    );
    const list = d.one({
        icon: "list",
        fill: "grey",
        title: "ServiceList",
        sub: ["Built-in services, plus those added by plugins", "Services intégrés, plus ceux des plugins", "Servicios integrados y los de los plugins", "内置服务，加上插件提供的服务"],
    });
    const service = d.one(
        {
            icon: "factory",
            fill: "yellow",
            title: "StreamingService",
            sub: ["Creates everything below and lists what the service can do", "Crée tout le reste et déclare ce que le service sait faire", "Crea todo lo demás y declara lo que sabe hacer el servicio", "创建下面的一切，并声明服务的能力"],
        },
        { before: 34 }
    );
    const [link, extractor] = d.row(
        [
            {
                icon: "link",
                fill: "orange",
                title: "LinkHandlerFactory",
                sub: ["Recognizes a link, gives an id. No network", "Reconnaît un lien, donne un id. Sans réseau", "Reconoce un enlace y da un id. Sin red", "识别链接并给出 id，不访问网络"],
            },
            {
                icon: "download",
                fill: "blue",
                title: "Extractor",
                sub: ["Fetches the page once, then answers", "Charge la page une fois, puis répond", "Carga la página una vez y luego responde", "只抓取一次页面，然后回答"],
            },
        ],
        { before: 46, gap: 70 }
    );
    const [one, many] = d.row(
        [
            {
                icon: "circle-play",
                fill: "blue",
                title: "StreamExtractor",
                sub: ["One video or track", "Une vidéo ou une piste", "Un vídeo o una pista", "一个视频或一首曲目"],
            },
            {
                icon: "list-video",
                fill: "blue",
                title: "ListExtractor",
                sub: ["Channel, playlist, search, comments", "Chaîne, playlist, recherche, commentaires", "Canal, lista, búsqueda, comentarios", "频道、播放列表、搜索、评论"],
            },
        ],
        { before: 50, gap: 70 }
    );
    const [info, items] = d.row(
        [
            { fill: "green", title: "StreamInfo" },
            { fill: "green", title: "InfoItem", sub: ["page by page", "page par page", "página a página", "逐页"] },
        ],
        { before: 40, gap: 70 }
    );
    d.arrow(list, service, { color: "flow" });
    d.arrow(service, link, { color: "flow" });
    d.arrow(service, extractor, { color: "flow" });
    d.arrow(link, extractor, { color: "flow", label: "id" });
    d.arrow(extractor, one, { color: "flow", from: 0.2, to: 0.6 });
    d.arrow(extractor, many, { color: "flow", from: 0.6, to: 0.6 });
    d.arrow(one, info, { color: "flow" });
    d.arrow(many, items, { color: "flow" });
};

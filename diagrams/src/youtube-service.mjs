export default (d) => {
    d.title(
        ["Inside the YouTube service", "Dans le service YouTube", "Dentro del servicio de YouTube"],
        [
            "The endpoint chosen in the settings decides how the media arrives.",
            "L'endpoint choisi dans les paramètres décide comment le média arrive.",
            "El endpoint elegido en los ajustes decide cómo llega la media.",
        ]
    );
    const ends = d.row(
        [
            { title: "VisionOS", sub: ["default without an account", "par défaut sans compte", "por defecto sin cuenta"], fill: "purple" },
            { title: "TV (Samsung)", sub: ["without an account", "sans compte", "sin cuenta"], fill: "purple" },
            { title: "MWEB (SABR)", sub: ["always used with an account", "toujours avec un compte", "siempre con una cuenta"], fill: "purple" },
        ],
        { gap: 26 }
    );
    const decode = d.one(
        {
            icon: "key-round",
            fill: "orange",
            title: ["Unlock the signature and n values", "Déverrouiller la signature et n", "Desbloquear la firma y n"],
            sub: [
                "In WebView first. If it fails, api.pipepipe.dev does it",
                "D'abord dans WebView. En cas d'échec, api.pipepipe.dev",
                "Primero en WebView. Si falla, lo hace api.pipepipe.dev",
            ],
        },
        { before: 46 }
    );
    for (const end of ends) d.arrow(end, decode, { color: "flow" });
    const [direct, sabr] = d.row(
        [
            {
                title: ["Direct addresses", "Adresses directes", "Direcciones directas"],
                sub: ["VisionOS and TV, ordinary videos", "VisionOS et TV, vidéos ordinaires", "VisionOS y TV, vídeos normales"],
                fill: "blue",
            },
            {
                title: "SABR",
                sub: ["MWEB, ordinary videos and ended livestreams", "MWEB, vidéos ordinaires et directs terminés", "MWEB, vídeos normales y directos terminados"],
                fill: "blue",
            },
            {
                title: "HLS",
                sub: ["livestreams, from every endpoint", "directs, pour tous les endpoints", "directos, con cualquier endpoint"],
                fill: "blue",
            },
        ],
        { before: 46, gap: 26 }
    );
    void direct;
    void sabr;
    d.arrow(decode, direct, { color: "flow" });
    d.arrow(decode, sabr, { color: "flow" });
    d.arrow(decode, { ...sabr, x: sabr.x + sabr.w + 26 }, { color: "flow" });
};

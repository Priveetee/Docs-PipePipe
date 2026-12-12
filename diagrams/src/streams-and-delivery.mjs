export default (d) => {
    d.title(
        ["From StreamInfo to the player", "De StreamInfo au lecteur", "De StreamInfo al reproductor"],
        [
            "Each stream says what it contains, and how to get it.",
            "Chaque flux dit ce qu'il contient, et comment l'obtenir.",
            "Cada flujo dice qué contiene y cómo obtenerlo.",
        ]
    );
    const info = d.one({ icon: "circle-play", fill: "yellow", title: "StreamInfo" });
    const zone = d.zone(
        {
            label: ["What it contains", "Ce qu'il contient", "Qué contiene"],
            fill: "grey",
            draw: () =>
                d.row(
                    [
                        { title: "videoStreams", sub: ["video with sound", "vidéo avec le son", "vídeo con sonido"], fill: "blue" },
                        { title: "videoOnlyStreams", sub: ["video alone", "vidéo seule", "solo vídeo"], fill: "blue" },
                        { title: "audioStreams", sub: ["sound alone", "son seul", "solo sonido"], fill: "blue" },
                    ],
                    { gap: 14 }
                ),
        },
        { before: 36 }
    );
    const how = d.one(
        {
            icon: "truck",
            fill: "orange",
            title: "DeliveryMethod",
            sub: ["How to get it", "Comment l'obtenir", "Cómo obtenerlo"],
        },
        { before: 36 }
    );
    const methods = d.row(
        [
            { title: "Progressive, DASH, HLS", sub: ["an address or a manifest", "une adresse ou un manifeste", "una dirección o un manifiesto"], fill: "green", w: 3 },
            { title: "SABR", sub: ["no address: a session to keep alive", "pas d'adresse : une session à entretenir", "sin dirección: una sesión que mantener"], fill: "red", w: 3 },
        ],
        { before: 44, gap: 44 }
    );
    const [media, bridge] = d.row(
        [
            { title: "Media3 ExoPlayer", sub: ["downloads by itself", "télécharge seul", "descarga por sí solo"], fill: "yellow", w: 3 },
            { title: ["SABR bridge of the app", "Pont SABR de l'app", "Puente SABR de la app"], sub: ["gives the segments to ExoPlayer", "donne les segments à ExoPlayer", "entrega los segmentos a ExoPlayer"], fill: "yellow", w: 3 },
        ],
        { before: 40, gap: 44 }
    );
    d.arrow(info, zone, { color: "flow" });
    d.arrow(zone, how, { color: "flow" });
    d.arrow(how, methods[0], { color: "flow" });
    d.arrow(how, methods[1], { color: "flow" });
    d.arrow(methods[0], media, { color: "flow" });
    d.arrow(methods[1], bridge, { color: "flow" });
    d.arrow(bridge, media, { color: "flow" });
};

export default (d) => {
    d.title(
        ["Inside the YouTube service", "Dans le service YouTube", "Dentro del servicio de YouTube", "YouTube 服务内部"],
        [
            "The endpoint chosen in the settings decides how the media arrives.",
            "L'endpoint choisi dans les paramètres décide comment le média arrive.",
            "El endpoint elegido en los ajustes decide cómo llega la media.",
            "设置中选择的端点决定媒体的获取方式。",
        ]
    );
    const ends = d.row(
        [
            { title: "VisionOS", sub: ["default without an account", "par défaut sans compte", "por defecto sin cuenta", "未登录时的默认值"], fill: "purple" },
            { title: "TV (Samsung)", sub: ["without an account", "sans compte", "sin cuenta", "未登录"], fill: "purple" },
            { title: "MWEB (SABR)", sub: ["always used with an account", "toujours avec un compte", "siempre con una cuenta", "登录后始终使用"], fill: "purple" },
        ],
        { gap: 26 }
    );
    const decode = d.one(
        {
            icon: "key-round",
            fill: "orange",
            title: ["Unlock the signature and n values", "Déverrouiller la signature et n", "Desbloquear la firma y n", "解出 signature 和 n 的值"],
            sub: [
                "In WebView first. If it fails, api.pipepipe.dev does it",
                "D'abord dans WebView. En cas d'échec, api.pipepipe.dev",
                "Primero en WebView. Si falla, lo hace api.pipepipe.dev",
                "先在 WebView 中进行，失败时由 api.pipepipe.dev 完成",
            ],
        },
        { before: 46 }
    );
    for (const end of ends) d.arrow(end, decode, { color: "flow" });
    const [direct, sabr] = d.row(
        [
            {
                title: ["Direct addresses", "Adresses directes", "Direcciones directas", "直接地址"],
                sub: ["VisionOS and TV, ordinary videos", "VisionOS et TV, vidéos ordinaires", "VisionOS y TV, vídeos normales", "VisionOS 和 TV，普通视频"],
                fill: "blue",
            },
            {
                title: "SABR",
                sub: ["MWEB, ordinary videos and ended livestreams", "MWEB, vidéos ordinaires et directs terminés", "MWEB, vídeos normales y directos terminados", "MWEB，普通视频和已结束的直播"],
                fill: "blue",
            },
            {
                title: "HLS",
                sub: ["livestreams, from every endpoint", "directs, pour tous les endpoints", "directos, con cualquier endpoint", "直播，适用于所有端点"],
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

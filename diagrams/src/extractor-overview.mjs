export default (d) => {
    d.title(
        ["The app and the extractor", "L'application et l'extracteur", "La aplicación y el extractor", "应用和提取器"],
        [
            "The app shows and plays. The extractor talks to each site and returns the same kind of data.",
            "L'application affiche et lit. L'extracteur parle à chaque site et rend toujours le même type de données.",
            "La aplicación muestra y reproduce. El extractor habla con cada sitio y devuelve siempre el mismo tipo de datos.",
            "应用负责显示和播放，提取器与各个网站交互，始终返回同一类数据。",
        ]
    );
    const app = d.one({
        icon: "smartphone",
        fill: "yellow",
        title: ["PipePipe app", "Application PipePipe", "Aplicación PipePipe", "PipePipe 应用"],
        sub: ["Screens, player, downloads, network access", "Écrans, lecteur, téléchargements, accès au réseau", "Pantallas, reproductor, descargas, acceso a la red", "界面、播放器、下载、网络访问"],
    });
    const core = d.one(
        {
            icon: "puzzle",
            fill: "blue",
            title: ["Extractor", "Extracteur", "Extractor", "提取器"],
            sub: ["One set of interfaces for every service", "Les mêmes interfaces pour tous les services", "Las mismas interfaces para todos los servicios", "所有服务共用一套接口"],
        },
        { before: 66 }
    );
    d.arrow(app, core, { color: "flow", from: 0.3, to: 0.3, label: ["link or search", "lien ou recherche", "enlace o búsqueda", "链接或搜索"] });
    d.arrow(core, app, {
        from: 0.62,
        to: 0.62,
        label: ["videos, channels, comments", "vidéos, chaînes, commentaires", "vídeos, canales, comentarios", "视频、频道、评论"],
    });
    const zones = d.zones(
        [
            {
                icon: "package-check",
                label: ["Built in", "Intégrés", "Integrados", "内置"],
                draw: () => {
                    d.one({ icon: "si:siYoutube", side: true, title: "YouTube", fill: "red" });
                    d.one({ icon: "si:siBilibili", side: true, title: "BiliBili", fill: "red" }, { before: 12 });
                    d.one({ icon: "si:siNiconico", side: true, title: "NicoNico", fill: "red" }, { before: 12 });
                },
            },
            {
                icon: "blocks",
                label: ["Plugins to install", "Plugins à installer", "Plugins por instalar", "需要安装的插件"],
                draw: () => {
                    d.row(
                        [
                            { title: "SoundCloud", fill: "purple" },
                            { title: "Bandcamp", fill: "purple" },
                        ],
                        { gap: 12 }
                    );
                    d.row(
                        [
                            { title: "PeerTube", fill: "purple" },
                            { title: "media.ccc.de", fill: "purple" },
                        ],
                        { gap: 12, before: 12 }
                    );
                    d.one({ title: ["Any other service", "Tout autre service", "Cualquier otro servicio", "任何其他服务"], fill: "purple", dashed: true }, { before: 12 });
                },
                w: 1.5,
            },
        ],
        { before: 50, gap: 30 }
    );
    for (const zone of zones) d.arrow(core, zone, { color: "flow" });
};

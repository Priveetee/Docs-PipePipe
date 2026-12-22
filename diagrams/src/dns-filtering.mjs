export default (d) => {
    d.title(
        ["How a DNS filter stops YouTube", "Comment un filtre DNS arrête YouTube", "Cómo un filtro DNS detiene YouTube", "DNS 过滤如何让 YouTube 无法播放"],
        [
            "PipePipe needs Google addresses to prepare a video. A filter can hide them.",
            "PipePipe a besoin d'adresses Google pour préparer une vidéo. Un filtre peut les cacher.",
            "PipePipe necesita direcciones de Google para preparar un vídeo. Un filtro puede ocultarlas.",
            "PipePipe 需要访问 Google 的地址才能准备视频，过滤器可能会把它们藏起来。",
        ]
    );
    const app = d.one({
        icon: "smartphone",
        fill: "yellow",
        title: ["PipePipe opens a video", "PipePipe ouvre une vidéo", "PipePipe abre un vídeo", "PipePipe 打开视频"],
    });
    const dns = d.one(
        {
            icon: "signpost",
            fill: "orange",
            title: ["Where is googleapis.com?", "Où se trouve googleapis.com ?", "¿Dónde está googleapis.com?", "googleapis.com 在哪里？"],
            sub: [
                "Private DNS, ad blocker, VPN or router answers",
                "Le DNS privé, le bloqueur, le VPN ou la box répond",
                "Responde el DNS privado, el bloqueador, la VPN o el router",
                "由私人 DNS、广告拦截器、VPN 或路由器回答",
            ],
        },
        { before: 34 }
    );
    const [ok, blocked] = d.row(
        [
            {
                icon: "globe",
                fill: "purple",
                title: ["A real address", "Une vraie adresse", "Una dirección real", "真实的地址"],
                sub: ["Google replies", "Google répond", "Google responde", "Google 作出响应"],
            },
            {
                icon: "ban",
                fill: "red",
                title: "0.0.0.0, 127.0.0.1",
                sub: ["The request never leaves the phone", "La demande ne quitte pas le téléphone", "La petición no sale del teléfono", "请求根本没有离开手机"],
            },
        ],
        { before: 50, gap: 50 }
    );
    const [plays, allow] = d.row(
        [
            { icon: "circle-play", fill: "green", title: ["The video plays", "La vidéo se lance", "El vídeo se reproduce", "视频正常播放"] },
            {
                icon: "shield-check",
                fill: "blue",
                title: ["Allow in your filter", "Autorisez dans le filtre", "Permite en tu filtro", "在过滤器中放行"],
                sub: "googleapis.com\ngoogle.com",
            },
        ],
        { before: 40, gap: 50 }
    );
    d.arrow(app, dns, { color: "flow" });
    d.arrow(dns, ok, { color: "flow", from: 0.24 });
    d.arrow(dns, blocked, { color: "flow", from: 0.76 });
    d.arrow(ok, plays, { color: "flow" });
    d.arrow(blocked, allow, { color: "flow" });
    d.arrow(allow, plays, { dashed: true });
};

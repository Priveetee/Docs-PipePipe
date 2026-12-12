export default (d) => {
    d.title(
        ["How a DNS filter stops YouTube", "Comment un filtre DNS arrête YouTube", "Cómo un filtro DNS detiene YouTube"],
        [
            "PipePipe needs Google addresses to prepare a video. A filter can hide them.",
            "PipePipe a besoin d'adresses Google pour préparer une vidéo. Un filtre peut les cacher.",
            "PipePipe necesita direcciones de Google para preparar un vídeo. Un filtro puede ocultarlas.",
        ]
    );
    const app = d.one({
        icon: "smartphone",
        fill: "yellow",
        title: ["PipePipe opens a video", "PipePipe ouvre une vidéo", "PipePipe abre un vídeo"],
    });
    const dns = d.one(
        {
            icon: "signpost",
            fill: "orange",
            title: ["Where is googleapis.com?", "Où se trouve googleapis.com ?", "¿Dónde está googleapis.com?"],
            sub: [
                "Private DNS, ad blocker, VPN or router answers",
                "Le DNS privé, le bloqueur, le VPN ou la box répond",
                "Responde el DNS privado, el bloqueador, la VPN o el router",
            ],
        },
        { before: 34 }
    );
    const [ok, blocked] = d.row(
        [
            {
                icon: "globe",
                fill: "purple",
                title: ["A real address", "Une vraie adresse", "Una dirección real"],
                sub: ["Google replies", "Google répond", "Google responde"],
            },
            {
                icon: "ban",
                fill: "red",
                title: "0.0.0.0, 127.0.0.1",
                sub: ["The request never leaves the phone", "La demande ne quitte pas le téléphone", "La petición no sale del teléfono"],
            },
        ],
        { before: 50, gap: 50 }
    );
    const [plays, allow] = d.row(
        [
            { icon: "circle-play", fill: "green", title: ["The video plays", "La vidéo se lance", "El vídeo se reproduce"] },
            {
                icon: "shield-check",
                fill: "blue",
                title: ["Allow in your filter", "Autorisez dans le filtre", "Permite en tu filtro"],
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

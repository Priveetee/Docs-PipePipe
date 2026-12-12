export default (d) => {
    d.title(
        ["One challenge, many tokens", "Un seul défi, beaucoup de jetons", "Un desafío, muchos tokens"],
        [
            "The slow part is done once, then each video only needs a quick step.",
            "La partie lente est faite une fois, puis chaque vidéo demande une étape rapide.",
            "La parte lenta se hace una vez; después cada vídeo solo necesita un paso rápido.",
        ]
    );
    d.right -= 130;
    const run = d.one({
        icon: "app-window",
        fill: "yellow",
        title: ["Run the challenge", "Exécuter le défi", "Ejecutar el desafío"],
        sub: ["At app start, in WebView", "Au démarrage de l'app, dans WebView", "Al iniciar la app, en WebView"],
    });
    const maker = d.one(
        {
            icon: "stamp",
            fill: "blue",
            title: ["Token maker", "Générateur de jetons", "Generador de tokens"],
            sub: ["Kept until the lifetime given by Google ends", "Gardé jusqu'à la fin de la durée donnée par Google", "Se conserva hasta que acaba el plazo dado por Google"],
        },
        { before: 36 }
    );
    const videos = d.row(
        ["A", "B", "C"].map((name) => ({
            icon: "key-round",
            fill: "green",
            title: [`Video ${name}`, `Vidéo ${name}`, `Video ${name}`],
        })),
        { before: 46, gap: 26 }
    );
    const end = d.one(
        {
            icon: "refresh-cw",
            fill: "red",
            title: ["Expired or refused", "Expiré ou refusé", "Caducado o rechazado"],
            sub: ["The maker is thrown away", "Le générateur est jeté", "El generador se descarta"],
        },
        { before: 40 }
    );
    d.arrow(run, maker, { color: "flow" });
    for (const video of videos) d.arrow(maker, video, { color: "flow" });
    d.arrow(videos[1], end, { dashed: true });
    d.arrow(end, run, { loop: "right", label: ["start again", "on recommence", "se empieza de nuevo"] });
};

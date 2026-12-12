export default (d) => {
    d.title(
        ["Where the resolution comes from", "D'où vient la résolution", "De dónde sale la resolución"],
        [
            "PipePipe starts from your setting, then keeps what the video and your connection allow.",
            "PipePipe part de votre réglage, puis garde ce que la vidéo et votre connexion permettent.",
            "PipePipe parte de tu ajuste y luego conserva lo que permiten el vídeo y tu conexión.",
        ]
    );
    const setting = d.one({
        icon: "settings",
        fill: "yellow",
        title: ["Your default resolution", "Votre résolution par défaut", "Tu resolución predeterminada"],
        sub: [
            "One setting for the main player, another for the popup player.",
            "Un réglage pour le lecteur principal, un autre pour la fenêtre flottante.",
            "Un ajuste para el reproductor principal y otro para la ventana emergente.",
        ],
    });
    const metered = d.one(
        {
            icon: "signal",
            fill: "orange",
            title: ["On mobile data?", "En données mobiles ?", "¿Con datos móviles?"],
            sub: [
                "If you set a limit, PipePipe does not go above it.",
                "Si vous avez fixé une limite, PipePipe ne la dépasse pas.",
                "Si has puesto un límite, PipePipe no lo supera.",
            ],
        },
        { before: 34 }
    );
    const video = d.one(
        {
            icon: "list-video",
            fill: "purple",
            title: ["What the video offers", "Ce que la vidéo propose", "Lo que ofrece el vídeo"],
            sub: [
                "Formats you turned off are left out.",
                "Les formats que vous avez désactivés sont écartés.",
                "Los formatos que has desactivado quedan fuera.",
            ],
        },
        { before: 34 }
    );
    const [yes, no] = d.row(
        [
            { fill: "green", title: ["That resolution", "Cette résolution", "Esa resolución"] },
            {
                fill: "green",
                title: ["The closest one below", "La plus proche en dessous", "La más cercana por debajo"],
            },
        ],
        { before: 74, gap: 50 }
    );
    const tap = d.one(
        {
            icon: "hand",
            fill: "blue",
            title: ["You change it while watching", "Vous la changez pendant la lecture", "La cambias durante la reproducción"],
            sub: [
                "Your choice also applies to the next videos of this player. The setting stays the same.",
                "Votre choix vaut aussi pour les vidéos suivantes de ce lecteur. Le réglage, lui, ne change pas.",
                "Tu elección vale también para los siguientes vídeos de este reproductor. El ajuste no cambia.",
            ],
        },
        { before: 40 }
    );
    d.arrow(setting, metered, { color: "flow" });
    d.arrow(metered, video, { color: "flow" });
    d.arrow(video, yes, {
        color: "flow",
        from: 0.24,
        label: ["available", "disponible", "disponible"],
    });
    d.arrow(video, no, {
        color: "flow",
        from: 0.76,
        label: ["not available", "absente", "no disponible"],
    });
    d.arrow(yes, tap, { dashed: true });
    d.arrow(no, tap, { dashed: true });
};

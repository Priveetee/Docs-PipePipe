export default (d) => {
    d.title(
        ["Where the resolution comes from", "D'où vient la résolution", "De dónde sale la resolución", "分辨率是怎么决定的"],
        [
            "PipePipe starts from your setting, then keeps what the video and your connection allow.",
            "PipePipe part de votre réglage, puis garde ce que la vidéo et votre connexion permettent.",
            "PipePipe parte de tu ajuste y luego conserva lo que permiten el vídeo y tu conexión.",
            "PipePipe 从你的设置出发，再保留视频和网络允许的部分。",
        ]
    );
    const setting = d.one({
        icon: "settings",
        fill: "yellow",
        title: ["Your default resolution", "Votre résolution par défaut", "Tu resolución predeterminada", "你的默认分辨率"],
        sub: [
            "One setting for the main player, another for the popup player.",
            "Un réglage pour le lecteur principal, un autre pour la fenêtre flottante.",
            "Un ajuste para el reproductor principal y otro para la ventana emergente.",
            "主播放器一项设置，悬浮窗播放器另一项。",
        ],
    });
    const metered = d.one(
        {
            icon: "signal",
            fill: "orange",
            title: ["On mobile data?", "En données mobiles ?", "¿Con datos móviles?", "正在使用移动数据？"],
            sub: [
                "If you set a limit, PipePipe does not go above it.",
                "Si vous avez fixé une limite, PipePipe ne la dépasse pas.",
                "Si has puesto un límite, PipePipe no lo supera.",
                "如果你设了上限，PipePipe 不会超过它。",
            ],
        },
        { before: 34 }
    );
    const video = d.one(
        {
            icon: "list-video",
            fill: "purple",
            title: ["What the video offers", "Ce que la vidéo propose", "Lo que ofrece el vídeo", "视频提供的格式"],
            sub: [
                "Formats you turned off are left out.",
                "Les formats que vous avez désactivés sont écartés.",
                "Los formatos que has desactivado quedan fuera.",
                "你关闭的格式会被排除。",
            ],
        },
        { before: 34 }
    );
    const [yes, no] = d.row(
        [
            { fill: "green", title: ["That resolution", "Cette résolution", "Esa resolución", "就用这个分辨率"] },
            {
                fill: "green",
                title: ["The closest one below", "La plus proche en dessous", "La más cercana por debajo", "低于它的最接近的分辨率"],
            },
        ],
        { before: 74, gap: 50 }
    );
    const tap = d.one(
        {
            icon: "hand",
            fill: "blue",
            title: ["You change it while watching", "Vous la changez pendant la lecture", "La cambias durante la reproducción", "你在观看时更改"],
            sub: [
                "Your choice also applies to the next videos of this player. The setting stays the same.",
                "Votre choix vaut aussi pour les vidéos suivantes de ce lecteur. Le réglage, lui, ne change pas.",
                "Tu elección vale también para los siguientes vídeos de este reproductor. El ajuste no cambia.",
                "你的选择也适用于这个播放器接下来的视频，设置本身不变。",
            ],
        },
        { before: 40 }
    );
    d.arrow(setting, metered, { color: "flow" });
    d.arrow(metered, video, { color: "flow" });
    d.arrow(video, yes, {
        color: "flow",
        from: 0.24,
        label: ["available", "disponible", "disponible", "可用"],
    });
    d.arrow(video, no, {
        color: "flow",
        from: 0.76,
        label: ["not available", "absente", "no disponible", "不可用"],
    });
    d.arrow(yes, tap, { dashed: true });
    d.arrow(no, tap, { dashed: true });
};

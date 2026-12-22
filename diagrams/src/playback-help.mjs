export default (d) => {
    d.title(
        ["A YouTube video does not play", "Une vidéo YouTube ne se lance pas", "Un vídeo de YouTube no se reproduce", "YouTube 视频无法播放"],
        [
            "Read the message on your screen, then do what its line says.",
            "Lisez le message affiché, puis faites ce qu'indique sa ligne.",
            "Lee el mensaje de la pantalla y haz lo que dice su línea.",
            "先看屏幕上的提示，再按对应的一行操作。",
        ]
    );
    let previous = d.one({
        icon: "download",
        fill: "yellow",
        title: ["First, update PipePipe", "D'abord, mettez PipePipe à jour", "Primero, actualiza PipePipe", "首先，更新 PipePipe"],
        sub: [
            "Many of these problems are already fixed in the latest version.",
            "Beaucoup de ces problèmes sont déjà réglés dans la dernière version.",
            "Muchos de estos problemas ya están resueltos en la última versión.",
            "其中很多问题在最新版本中已经修复。",
        ],
    });
    const lines = [
        {
            icon: "cloud-off",
            sub: ["YouTube limits or flags your network", "YouTube limite ou signale votre réseau", "YouTube limita o marca tu red", "YouTube 限制或标记了你的网络"],
            do: [
                "Use another network, or wait. If you see “Log in”, that works too.",
                "Changez de réseau, ou attendez. Si « Se connecter » s'affiche, cela marche aussi.",
                "Usa otra red o espera. Si aparece «Iniciar sesión», también sirve.",
                "换一个网络，或稍等一会儿。如果出现“登录”，登录也可以。",
            ],
        },
        {
            icon: "wifi-off",
            sub: ["Network error, on every video", "Erreur réseau, sur toutes les vidéos", "Error de red, en todos los vídeos", "所有视频都出现网络错误"],
            do: [
                "Look for an ad blocker, private DNS or VPN that blocks Google addresses.",
                "Cherchez un bloqueur de publicités, un DNS privé ou un VPN qui bloque des adresses Google.",
                "Busca un bloqueador de anuncios, DNS privado o VPN que bloquee direcciones de Google.",
                "检查是否有广告拦截器、私人 DNS 或 VPN 拦截了 Google 的地址。",
            ],
        },
        {
            icon: "timer-off",
            sub: ["It stops after about one minute", "Elle s'arrête après une minute environ", "Se detiene al cabo de un minuto", "大约一分钟后停止"],
            do: [
                "In the advanced settings, choose the endpoint MWEB (SABR).",
                "Dans les paramètres avancés, choisissez le point de terminaison MWEB (SABR).",
                "En los ajustes avanzados, elige el endpoint MWEB (SABR).",
                "在高级设置中选择端点 MWEB (SABR)。",
            ],
        },
        {
            icon: "app-window",
            sub: ["WebView error", "Erreur WebView", "Error de WebView", "WebView 错误"],
            do: [
                "Tap Retry, then restart PipePipe.",
                "Appuyez sur Réessayer, puis redémarrez PipePipe.",
                "Toca Reintentar y luego reinicia PipePipe.",
                "点按“重试”，然后重启 PipePipe。",
            ],
        },
        {
            icon: "hourglass",
            sub: ["A countdown before the video", "Un compte à rebours avant la vidéo", "Una cuenta atrás antes del vídeo", "视频开始前有倒计时"],
            do: [
                "Just wait: YouTube asks for this delay.",
                "Patientez : c'est YouTube qui impose ce délai.",
                "Espera: es YouTube quien impone esta pausa.",
                "等待即可：这是 YouTube 要求的延迟。",
            ],
        },
        {
            icon: "circle-help",
            sub: ["Another message", "Un autre message", "Otro mensaje", "其他提示"],
            do: ["Try again once, then send a report.", "Réessayez une fois, puis envoyez un rapport.", "Reintenta una vez y envía un informe.", "再试一次，然后发送报告。"],
        },
    ];
    lines.forEach((line, i) => {
        const [message, action] = d.row(
            [
                { icon: line.icon, sub: line.sub, fill: i === 4 ? "green" : "red", w: 5 },
                { sub: line.do, fill: "blue", w: 7, align: "left" },
            ],
            { before: i ? 16 : 40, gap: 40 }
        );
        if (!i) d.arrow(previous, message, { color: "flow", from: 0.2 });
        d.arrow(message, action, { color: "flow" });
    });
};

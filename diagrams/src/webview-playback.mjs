export default (d) => {
    d.title(
        ["What WebView does for a YouTube video", "À quoi sert WebView pour une vidéo YouTube", "Para qué sirve WebView en un vídeo de YouTube", "WebView 为 YouTube 视频做了什么"],
        [
            "WebView is a small browser already in Android. PipePipe uses it to run YouTube's own code.",
            "WebView est un petit navigateur déjà présent dans Android. PipePipe y fait tourner le code de YouTube.",
            "WebView es un pequeño navegador incluido en Android. PipePipe ejecuta en él el código de YouTube.",
            "WebView 是 Android 自带的小型浏览器，PipePipe 用它运行 YouTube 自己的代码。",
        ]
    );
    const open = d.one({ icon: "circle-play", fill: "yellow", title: ["You open a video", "Vous ouvrez une vidéo", "Abres un vídeo", "你打开一个视频"] });
    const ready = d.one(
        {
            icon: "app-window",
            fill: "orange",
            title: ["Does Android provide a WebView?", "Android fournit-il un WebView ?", "¿Android ofrece un WebView?", "Android 是否提供 WebView？"],
            sub: ["Its age alone is not a problem", "Son âge seul ne pose pas de problème", "Que sea antiguo no es un problema", "版本旧本身不是问题"],
        },
        { before: 34 }
    );
    const [zone, error] = d.row([{ empty: true, w: 9 }, { empty: true, w: 5 }], { before: 50, gap: 40 });
    d.y = zone.y;
    d.fresh = true;
    const { left, right } = d;
    d.right = zone.x + zone.w;
    let decode, token;
    const frame = d.zone({
        icon: "app-window",
        label: ["Inside WebView", "Dans WebView", "Dentro de WebView", "在 WebView 内"],
        fill: "grey",
        draw: () => {
            decode = d.one({
                icon: "key-round",
                fill: "blue",
                title: ["Unlock the links", "Déverrouiller les liens", "Desbloquear los enlaces", "解锁链接"],
                sub: ["Video addresses are scrambled", "Les adresses sont brouillées", "Las direcciones van cifradas", "视频地址经过混淆"],
            });
            token = d.one(
                {
                    icon: "badge-check",
                    fill: "blue",
                    title: ["Prepare a token", "Préparer un jeton", "Preparar un token", "准备令牌"],
                    sub: ["Needed by MWEB (SABR)", "Nécessaire pour MWEB (SABR)", "Necesario para MWEB (SABR)", "MWEB (SABR) 需要它"],
                },
                { before: 34 }
            );
        },
    });
    const bottom = d.y;
    d.left = error.x;
    d.right = right;
    d.y = frame.y;
    d.fresh = true;
    const bad = d.one({
        icon: "triangle-alert",
        fill: "red",
        title: ["WebView error", "Erreur WebView", "Error de WebView", "WebView 错误"],
        sub: [
            "Tap Retry, restart PipePipe, then check the WebView chosen in Android",
            "Réessayez, redémarrez PipePipe, puis vérifiez le WebView choisi dans Android",
            "Reintenta, reinicia PipePipe y comprueba el WebView elegido en Android",
            "点按“重试”，重启 PipePipe，再检查 Android 中选用的 WebView",
        ],
    });
    d.left = left;
    d.right = right;
    d.y = Math.max(bottom, d.y);
    d.fresh = false;
    const plays = d.one({ icon: "tv-minimal-play", fill: "green", title: ["The video plays", "La vidéo se lance", "El vídeo se reproduce", "视频正常播放"] }, { before: 40 });
    d.arrow(open, ready, { color: "flow" });
    d.arrow(ready, frame, { color: "flow", from: 0.3, label: ["yes", "oui", "sí", "是"] });
    d.arrow(ready, bad, { color: "flow", from: 0.82, label: ["no", "non", "no", "否"] });
    d.arrow(decode, token, { color: "flow" });
    d.arrow(frame, plays, { color: "flow" });
};

export default (d) => {
    d.title(
        ["Finding the right page", "Trouver la bonne page", "Encontrar la página correcta", "找到合适的页面"],
        [
            "Start from what you see on the screen. Each box is a page of this guide.",
            "Partez de ce que vous voyez à l'écran. Chaque case est une page de ce guide.",
            "Empieza por lo que ves en la pantalla. Cada recuadro es una página de esta guía.",
            "从你在屏幕上看到的情况开始，每个框对应本指南的一页。",
        ]
    );
    const update = d.one({
        icon: "download",
        fill: "yellow",
        title: ["Update, then try once more", "Mettez à jour, puis réessayez", "Actualiza y vuelve a probar", "先更新，再试一次"],
    });
    const what = d.one(
        { icon: "search", fill: "orange", title: ["What goes wrong?", "Qu'est-ce qui ne va pas ?", "¿Qué falla?", "哪里出了问题？"] },
        { before: 34, width: 0.62 }
    );
    d.arrow(update, what, { color: "flow" });
    const rows = [
        [
            ["circle-play", ["A video", "Une vidéo", "Un vídeo", "视频"], ["does not start, stops or buffers", "ne démarre pas, s'arrête ou charge", "no empieza, se para o carga", "无法开始、中断或一直缓冲"], "red"],
            ["tv", ["The picture", "L'image", "La imagen", "画面"], ["stutters, is black, or on a TV", "saccade, est noire, ou sur une TV", "va a saltos, está negra o en una TV", "卡顿、黑屏，或在电视上"], "red"],
            ["maximize", ["The player", "Le lecteur", "El reproductor", "播放器"], ["fullscreen, popup, queue", "plein écran, fenêtre, file", "pantalla completa, ventana, cola", "全屏、悬浮窗、队列"], "red"],
        ],
        [
            ["rss", ["Feed and lists", "Flux et listes", "Feed y listas", "推送和列表"], ["missing channel or video", "chaîne ou vidéo absente", "falta un canal o un vídeo", "缺少频道或视频"], "blue"],
            ["funnel", ["Filters", "Filtres", "Filtros", "过滤器"], ["a blocked item still shows", "un élément bloqué s'affiche", "aparece algo bloqueado", "已屏蔽的内容仍然出现"], "blue"],
            ["hard-drive-download", ["Downloads", "Téléchargements", "Descargas", "下载"], ["stuck, slow or failed", "bloqués, lents ou ratés", "paradas, lentas o fallidas", "卡住、缓慢或失败"], "blue"],
        ],
        [
            ["user", ["Accounts", "Comptes", "Cuentas", "账户"], ["login, missing service", "connexion, service absent", "sesión, servicio ausente", "登录、缺少服务"], "purple"],
            ["archive", ["Setup", "Installation", "Instalación", "安装"], ["install, update, backup", "installer, sauvegarder", "instalar, copia de seguridad", "安装、更新、备份"], "purple"],
            ["languages", ["Display", "Affichage", "Pantalla", "显示"], ["language, titles, menus", "langue, titres, menus", "idioma, títulos, menús", "语言、标题、菜单"], "purple"],
        ],
    ];
    let bottom = null;
    rows.forEach((row, i) => {
        const boxes = d.row(
            row.map(([icon, title, sub, fill]) => ({ icon, title, sub, fill })),
            { before: i ? 20 : 50, gap: 22 }
        );
        if (!i) boxes.forEach((b, k) => d.arrow(what, b, { color: "flow", from: [0.2, 0.5, 0.8][k] }));
        bottom = boxes[1];
    });
    const report = d.one(
        {
            icon: "message-square-warning",
            fill: "grey",
            title: ["Still not solved? Send a report", "Toujours là ? Envoyez un rapport", "¿Sigue igual? Envía un informe", "还没解决？发送报告"],
        },
        { before: 40 }
    );
    d.arrow(bottom, report, { dashed: true });
};

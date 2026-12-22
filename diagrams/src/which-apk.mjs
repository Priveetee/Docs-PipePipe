export default (d) => {
    d.title(
        ["Which file do I install?", "Quel fichier installer ?", "¿Qué archivo instalo?", "该安装哪个文件？"],
        [
            "Only needed if you download PipePipe from GitHub yourself.",
            "Utile seulement si vous téléchargez PipePipe vous-même depuis GitHub.",
            "Solo hace falta si descargas PipePipe de GitHub por tu cuenta.",
            "只有自己从 GitHub 下载 PipePipe 时才需要看。",
        ]
    );
    const [store, github] = d.row(
        [
            {
                icon: "store",
                fill: "green",
                title: "Obtainium, F-Droid",
                sub: ["Nothing to choose", "Rien à choisir", "Nada que elegir", "无需选择"],
            },
            {
                icon: "si:siGithub",
                fill: "yellow",
                title: "GitHub",
                sub: ["Look at your device", "Regardez votre appareil", "Mira tu dispositivo", "看看你的设备"],
            },
        ],
        { gap: 60 }
    );
    void store;
    const rows = [
        [
            "smartphone",
            ["Phone or tablet", "Téléphone ou tablette", "Teléfono o tableta", "手机或平板"],
            ["Nearly all of them", "Presque tous", "Casi todos", "几乎所有设备"],
            "arm64-v8a",
            "green",
        ],
        [
            "tv",
            ["Some TV boxes, very old phones", "Certains boîtiers TV, vieux téléphones", "Algunos TV box, teléfonos muy antiguos", "部分电视盒子、很旧的手机"],
            ["Android refuses the first file", "Android refuse le premier fichier", "Android rechaza el primer archivo", "Android 拒绝安装第一个文件"],
            "armeabi-v7a",
            "blue",
        ],
        [
            "monitor",
            ["Android emulator on a PC", "Émulateur Android sur PC", "Emulador de Android en un PC", "电脑上的 Android 模拟器"],
            ["64-bit system", "Système 64 bits", "Sistema de 64 bits", "64 位系统"],
            "x86_64",
            "blue",
        ],
        [
            "monitor",
            ["Old emulator on a PC", "Ancien émulateur sur PC", "Emulador antiguo en un PC", "电脑上的旧模拟器"],
            ["32-bit system", "Système 32 bits", "Sistema de 32 bits", "32 位系统"],
            "x86",
            "grey",
        ],
    ];
    rows.forEach(([icon, title, sub, file, fill], i) => {
        const [device, apk] = d.row(
            [
                { icon, title, sub, w: 8 },
                { icon: "package", title: file, fill, w: 5 },
            ],
            { before: i ? 18 : 46, gap: 60 }
        );
        if (!i) d.arrow(github, device, { color: "flow", from: 0.3, to: 0.7 });
        d.arrow(device, apk, { color: "flow" });
    });
    d.note([
        "PipePipe needs Android 7.0 or newer.",
        "PipePipe demande Android 7.0 ou plus récent.",
        "PipePipe necesita Android 7.0 o posterior.",
        "PipePipe 需要 Android 7.0 或更高版本。",
    ]);
};

export default (d) => {
    d.title(
        ["Which file do I install?", "Quel fichier installer ?", "¿Qué archivo instalo?"],
        [
            "Only needed if you download PipePipe from GitHub yourself.",
            "Utile seulement si vous téléchargez PipePipe vous-même depuis GitHub.",
            "Solo hace falta si descargas PipePipe de GitHub por tu cuenta.",
        ]
    );
    const [store, github] = d.row(
        [
            {
                icon: "store",
                fill: "green",
                title: "Obtainium, F-Droid",
                sub: ["Nothing to choose", "Rien à choisir", "Nada que elegir"],
            },
            {
                icon: "si:siGithub",
                fill: "yellow",
                title: "GitHub",
                sub: ["Look at your device", "Regardez votre appareil", "Mira tu dispositivo"],
            },
        ],
        { gap: 60 }
    );
    void store;
    const rows = [
        [
            "smartphone",
            ["Phone or tablet", "Téléphone ou tablette", "Teléfono o tableta"],
            ["Nearly all of them", "Presque tous", "Casi todos"],
            "arm64-v8a",
            "green",
        ],
        [
            "tv",
            ["Some TV boxes, very old phones", "Certains boîtiers TV, vieux téléphones", "Algunos TV box, teléfonos muy antiguos"],
            ["Android refuses the first file", "Android refuse le premier fichier", "Android rechaza el primer archivo"],
            "armeabi-v7a",
            "blue",
        ],
        [
            "monitor",
            ["Android emulator on a PC", "Émulateur Android sur PC", "Emulador de Android en un PC"],
            ["64-bit system", "Système 64 bits", "Sistema de 64 bits"],
            "x86_64",
            "blue",
        ],
        [
            "monitor",
            ["Old emulator on a PC", "Ancien émulateur sur PC", "Emulador antiguo en un PC"],
            ["32-bit system", "Système 32 bits", "Sistema de 32 bits"],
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
    ]);
};

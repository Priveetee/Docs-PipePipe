export default (d) => {
    d.title(
        ["Is it the real PipePipe?", "Est-ce le vrai PipePipe ?", "¿Es el PipePipe auténtico?", "这是官方版 PipePipe 吗？"],
        [
            "From the quickest check to the most reliable one.",
            "De la vérification la plus rapide à la plus sûre.",
            "De la comprobación más rápida a la más segura.",
            "从最快的检查到最可靠的检查。",
        ]
    );
    const rows = [
        [
            "smartphone",
            ["1. Its name", "1. Son nom", "1. Su nombre", "1. 名称"],
            "PipePipe",
            ["Another name", "Un autre nom", "Otro nombre", "其他名称"],
        ],
        [
            "store",
            ["2. Where it came from", "2. D'où elle vient", "2. De dónde viene", "2. 来源"],
            "GitHub, F-Droid, IzzyOnDroid",
            "Google Play",
        ],
        [
            "package",
            ["3. Its package name", "3. Son nom de paquet", "3. Su nombre de paquete", "3. 包名"],
            "InfinityLoop1309.NewPipeEnhanced",
            ["Anything else", "Tout le reste", "Cualquier otro", "其他任何包名"],
        ],
        [
            "key-round",
            ["4. Its signature", "4. Sa signature", "4. Su firma", "4. 签名"],
            ["AppVerifier says SUCCESS", "AppVerifier dit SUCCESS", "AppVerifier dice SUCCESS", "AppVerifier 显示 SUCCESS"],
            ["AppVerifier says FAILURE", "AppVerifier dit FAILURE", "AppVerifier dice FAILURE", "AppVerifier 显示 FAILURE"],
        ],
    ];
    d.row(
        [
            { icon: "search", fill: "grey", title: ["Look at", "Regardez", "Mira", "检查项"], w: 6 },
            { icon: "circle-check", fill: "green", title: ["Official", "Officielle", "Oficial", "官方版"], w: 10 },
            { icon: "circle-x", fill: "red", title: ["Copy", "Copie", "Copia", "非官方版"], w: 5.5 },
        ],
        { gap: 22 }
    );
    rows.forEach(([icon, look, good, bad], i) => {
        d.row(
            [
                { icon, title: look, w: 6 },
                { [i === 2 ? "sub" : "title"]: good, fill: "green", w: 10 },
                { title: bad, fill: "red", w: 5.5 },
            ],
            { before: i ? 16 : 24, gap: 22 }
        );
    });
    d.note([
        "One red answer is enough: it is a copy.",
        "Une seule réponse rouge suffit : c'est une copie.",
        "Basta una respuesta en rojo: es una copia.",
        "只要有一项是红色，就是非官方版。",
    ]);
};

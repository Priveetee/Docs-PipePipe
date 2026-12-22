export default (d) => {
    d.title(
        ["The layers of BotGuard", "Les couches de BotGuard", "Las capas de BotGuard", "BotGuard 的层次"],
        [
            "The real logic is never readable as plain code.",
            "La vraie logique n'est jamais lisible en clair.",
            "La lógica real nunca se puede leer en claro.",
            "真正的逻辑从不以明文代码出现。",
        ]
    );
    let machine;
    const zone = d.zone({
        icon: "app-window",
        label: ["Inside the browser or WebView", "Dans le navigateur ou WebView", "Dentro del navegador o WebView", "在浏览器或 WebView 内"],
        fill: "grey",
        draw: () => {
            const loader = d.one({
                icon: "file-code",
                fill: "yellow",
                title: ["Interpreter", "Interpréteur", "Intérprete", "解释器"],
                sub: ["The only script the page loads", "Le seul script chargé par la page", "El único script que carga la página", "页面加载的唯一脚本"],
            });
            const code = d.one(
                {
                    icon: "lock",
                    fill: "orange",
                    title: ["Encrypted program", "Programme chiffré", "Programa cifrado", "加密的程序"],
                    sub: ["Decrypted piece by piece while it runs", "Déchiffré morceau par morceau pendant l'exécution", "Se descifra por partes mientras se ejecuta", "运行时逐段解密"],
                },
                { before: 34 }
            );
            machine = d.one(
                { icon: "cpu", fill: "blue", title: ["Virtual machine", "Machine virtuelle", "Máquina virtual", "虚拟机"] },
                { before: 34 }
            );
            const checks = d.row(
                [
                    { icon: "scan-search", title: ["Is the code intact?", "Le code est-il intact ?", "¿Está intacto el código?", "代码是否完整？"] },
                    { icon: "globe", title: ["Is it a real browser?", "Est-ce un vrai navigateur ?", "¿Es un navegador real?", "是真正的浏览器吗？"] },
                ],
                { before: 40, gap: 30 }
            );
            d.arrow(loader, code, { color: "flow" });
            d.arrow(code, machine, { color: "flow" });
            for (const check of checks) d.arrow(machine, check, { dashed: true });
        },
    });
    const out = d.one(
        {
            icon: "package",
            fill: "purple",
            title: ["Encrypted result, sent to Google", "Résultat chiffré, envoyé à Google", "Resultado cifrado, enviado a Google", "加密的结果，发送给 Google"],
        },
        { before: 40 }
    );
    d.arrow(zone, out, { color: "flow" });
};

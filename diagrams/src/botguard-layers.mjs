export default (d) => {
    d.title(
        ["The layers of BotGuard", "Les couches de BotGuard", "Las capas de BotGuard"],
        [
            "The real logic is never readable as plain code.",
            "La vraie logique n'est jamais lisible en clair.",
            "La lógica real nunca se puede leer en claro.",
        ]
    );
    let machine;
    const zone = d.zone({
        icon: "app-window",
        label: ["Inside the browser or WebView", "Dans le navigateur ou WebView", "Dentro del navegador o WebView"],
        fill: "grey",
        draw: () => {
            const loader = d.one({
                icon: "file-code",
                fill: "yellow",
                title: ["Interpreter", "Interpréteur", "Intérprete"],
                sub: ["The only script the page loads", "Le seul script chargé par la page", "El único script que carga la página"],
            });
            const code = d.one(
                {
                    icon: "lock",
                    fill: "orange",
                    title: ["Encrypted program", "Programme chiffré", "Programa cifrado"],
                    sub: ["Decrypted piece by piece while it runs", "Déchiffré morceau par morceau pendant l'exécution", "Se descifra por partes mientras se ejecuta"],
                },
                { before: 34 }
            );
            machine = d.one(
                { icon: "cpu", fill: "blue", title: ["Virtual machine", "Machine virtuelle", "Máquina virtual"] },
                { before: 34 }
            );
            const checks = d.row(
                [
                    { icon: "scan-search", title: ["Is the code intact?", "Le code est-il intact ?", "¿Está intacto el código?"] },
                    { icon: "globe", title: ["Is it a real browser?", "Est-ce un vrai navigateur ?", "¿Es un navegador real?"] },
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
            title: ["Encrypted result, sent to Google", "Résultat chiffré, envoyé à Google", "Resultado cifrado, enviado a Google"],
        },
        { before: 40 }
    );
    d.arrow(zone, out, { color: "flow" });
};

export default (d) => {
    d.title(
        ["How a list survives a broken entry", "Comment une liste survit à une erreur", "Cómo una lista resiste un error"],
        [
            "A site changes often. One unreadable entry must not hide the others.",
            "Un site change souvent. Une entrée illisible ne doit pas cacher les autres.",
            "Un sitio cambia a menudo. Una entrada ilegible no debe ocultar las demás.",
        ]
    );
    const raw = d.one({
        icon: "file-text",
        fill: "grey",
        title: ["One entry of the page", "Une entrée de la page", "Una entrada de la página"],
    });
    const reader = d.one(
        {
            icon: "scan-text",
            fill: "yellow",
            title: "InfoItemExtractor",
            sub: ["Reads the fields of this entry", "Lit les champs de cette entrée", "Lee los campos de esta entrada"],
        },
        { before: 34 }
    );
    const collector = d.one(
        {
            icon: "inbox",
            fill: "blue",
            title: "InfoItemsCollector.commit()",
            sub: ["Builds the item and sorts the result", "Construit l'élément et trie le résultat", "Construye el elemento y clasifica el resultado"],
        },
        { before: 34 }
    );
    const [ok, skip, error] = d.row(
        [
            { icon: "check", fill: "green", title: ["Readable", "Lisible", "Legible"], sub: "getItems()" },
            { icon: "ban", fill: "grey", title: ["An ad", "Une publicité", "Un anuncio"], sub: ["dropped", "ignorée", "se descarta"] },
            { icon: "triangle-alert", fill: "red", title: ["Broken", "Illisible", "Ilegible"], sub: "getErrors()" },
        ],
        { before: 46, gap: 34 }
    );
    d.arrow(raw, reader, { color: "flow" });
    d.arrow(reader, collector, { color: "flow" });
    for (const box of [ok, skip, error]) d.arrow(collector, box, { color: "flow" });
    const types = d.zone(
        {
            label: ["Types of items", "Types d'éléments", "Tipos de elementos"],
            draw: () =>
                d.row(
                    [
                        { title: "Stream", fill: "green" },
                        { title: "Channel", fill: "green" },
                        { title: "Playlist", fill: "green" },
                        { title: "Comments", fill: "green" },
                    ],
                    { gap: 14 }
                ),
        },
        { before: 44 }
    );
    d.arrow(ok, types, { color: "flow" });
};

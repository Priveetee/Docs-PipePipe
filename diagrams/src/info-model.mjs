export default (d) => {
    d.title(
        ["How a list survives a broken entry", "Comment une liste survit à une erreur", "Cómo una lista resiste un error", "一个条目出错，列表如何不受影响"],
        [
            "A site changes often. One unreadable entry must not hide the others.",
            "Un site change souvent. Une entrée illisible ne doit pas cacher les autres.",
            "Un sitio cambia a menudo. Una entrada ilegible no debe ocultar las demás.",
            "网站经常变化，一个读不出的条目不应该挡住其他条目。",
        ]
    );
    const raw = d.one({
        icon: "file-text",
        fill: "grey",
        title: ["One entry of the page", "Une entrée de la page", "Una entrada de la página", "页面上的一个条目"],
    });
    const reader = d.one(
        {
            icon: "scan-text",
            fill: "yellow",
            title: "InfoItemExtractor",
            sub: ["Reads the fields of this entry", "Lit les champs de cette entrée", "Lee los campos de esta entrada", "读取这个条目的字段"],
        },
        { before: 34 }
    );
    const collector = d.one(
        {
            icon: "inbox",
            fill: "blue",
            title: "InfoItemsCollector.commit()",
            sub: ["Builds the item and sorts the result", "Construit l'élément et trie le résultat", "Construye el elemento y clasifica el resultado", "构建条目并归类结果"],
        },
        { before: 34 }
    );
    const [ok, skip, error] = d.row(
        [
            { icon: "check", fill: "green", title: ["Readable", "Lisible", "Legible", "可读取"], sub: "getItems()" },
            { icon: "ban", fill: "grey", title: ["Blocked", "Bloquée", "Bloqueada", "已屏蔽"], sub: ["removed by your filters", "retirée par vos filtres", "la quitan tus filtros", "被你的过滤器移除"] },
            { icon: "triangle-alert", fill: "red", title: ["Broken", "Illisible", "Ilegible", "无法读取"], sub: "getErrors()" },
        ],
        { before: 46, gap: 34 }
    );
    d.arrow(raw, reader, { color: "flow" });
    d.arrow(reader, collector, { color: "flow" });
    for (const box of [ok, skip, error]) d.arrow(collector, box, { color: "flow" });
    const types = d.zone(
        {
            label: ["Types of items", "Types d'éléments", "Tipos de elementos", "条目类型"],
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

export default (d) => {
    d.title(
        ["Asking SponsorBlock without naming the video", "Demander à SponsorBlock sans nommer la vidéo", "Preguntar a SponsorBlock sin nombrar el vídeo"],
        [
            "Only the first 4 characters of a fingerprint are sent.",
            "Seuls les 4 premiers caractères d'une empreinte sont envoyés.",
            "Solo se envían los 4 primeros caracteres de una huella.",
        ]
    );
    d.sequence(
        [
            { icon: "smartphone", fill: "yellow", title: "PipePipe" },
            { icon: "shield", fill: "purple", title: "SponsorBlock", sub: ["YouTube or BiliBili server", "serveur YouTube ou BiliBili", "servidor de YouTube o BiliBili"] },
        ],
        [
            { note: ["SHA-256 of the video id: a1b2c3d4…", "SHA-256 de l'id de la vidéo : a1b2c3d4…", "SHA-256 del id del vídeo: a1b2c3d4…"] },
            { from: 0, to: 1, label: ["segments for a1b2?", "segments pour a1b2 ?", "¿segmentos para a1b2?"] },
            {
                from: 1,
                to: 0,
                reply: true,
                label: ["segments of every video starting with a1b2", "segments de toutes les vidéos en a1b2", "segmentos de todos los vídeos con a1b2"],
            },
            { note: ["PipePipe keeps only the ones of this video", "PipePipe garde seulement ceux de cette vidéo", "PipePipe conserva solo los de este vídeo"], fill: "green" },
        ],
        { gap: 150 }
    );
    d.note([
        "The request runs next to the extraction. After 3 more seconds, the video starts without segments.",
        "La requête tourne en parallèle de l'extraction. Après 3 secondes de plus, la vidéo part sans segments.",
        "La petición va en paralelo a la extracción. Tras 3 segundos más, el vídeo empieza sin segmentos.",
    ]);
};

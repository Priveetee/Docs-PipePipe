export default (d) => {
    d.title(
        ["Who talks to the network", "Qui parle au réseau", "Quién habla con la red"],
        [
            "The extractor only describes a request. The app sends it.",
            "L'extracteur décrit seulement une requête. C'est l'application qui l'envoie.",
            "El extractor solo describe una petición. La aplicación la envía.",
        ]
    );
    d.sequence(
        [
            { icon: "puzzle", fill: "blue", title: ["Extractor", "Extracteur", "Extractor"], sub: "Downloader" },
            { icon: "smartphone", fill: "yellow", title: "App", sub: "DownloaderImpl" },
            { icon: "globe", fill: "purple", title: "Site" },
        ],
        [
            { from: 0, to: 1, label: ["Request: address, headers, body", "Request : adresse, en-têtes, corps", "Request: dirección, cabeceras, cuerpo"] },
            { from: 1, to: 2, label: ["OkHttp, with the cookies of the app", "OkHttp, avec les cookies de l'app", "OkHttp, con las cookies de la app"] },
            { from: 2, to: 1, reply: true, label: ["answer, or anti-bot page", "réponse, ou page anti-robot", "respuesta, o página antibots"] },
            { from: 1, to: 0, reply: true, label: ["Response, or AntiBotException", "Response, ou AntiBotException", "Response, o AntiBotException"] },
        ],
        { gap: 70 }
    );
    d.row(
        [
            { title: "execute()", sub: ["one request, the caller waits", "une requête, l'appelant attend", "una petición, quien llama espera"], fill: "grey" },
            { title: "executeAsync()", sub: ["several at once, can be cancelled", "plusieurs à la fois, annulables", "varias a la vez, se pueden cancelar"], fill: "grey" },
        ],
        { before: 24, gap: 30 }
    );
};

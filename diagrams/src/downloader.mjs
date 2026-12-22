export default (d) => {
    d.title(
        ["Who talks to the network", "Qui parle au réseau", "Quién habla con la red", "谁负责访问网络"],
        [
            "The extractor only describes a request. The app sends it.",
            "L'extracteur décrit seulement une requête. C'est l'application qui l'envoie.",
            "El extractor solo describe una petición. La aplicación la envía.",
            "提取器只描述请求，由应用发送。",
        ]
    );
    d.sequence(
        [
            { icon: "puzzle", fill: "blue", title: ["Extractor", "Extracteur", "Extractor", "提取器"], sub: "Downloader" },
            { icon: "smartphone", fill: "yellow", title: ["App", "App", "App", "应用"], sub: "DownloaderImpl" },
            { icon: "globe", fill: "purple", title: ["Site", "Site", "Sitio", "网站"] },
        ],
        [
            { from: 0, to: 1, label: ["Request: address, headers, body", "Request : adresse, en-têtes, corps", "Request: dirección, cabeceras, cuerpo", "Request：地址、请求头、正文"] },
            { from: 1, to: 2, label: ["OkHttp, with the cookies of the app", "OkHttp, avec les cookies de l'app", "OkHttp, con las cookies de la app", "OkHttp，附带应用的 cookie"] },
            { from: 2, to: 1, reply: true, label: ["answer, or anti-bot page", "réponse, ou page anti-robot", "respuesta, o página antibots", "响应，或反机器人页面"] },
            { from: 1, to: 0, reply: true, label: ["Response, or AntiBotException", "Response, ou AntiBotException", "Response, o AntiBotException", "Response，或 AntiBotException"] },
        ],
        { gap: 70 }
    );
    d.row(
        [
            { title: "execute()", sub: ["one request, the caller waits", "une requête, l'appelant attend", "una petición, quien llama espera", "一个请求，调用者等待"], fill: "grey" },
            { title: "executeAsync()", sub: ["several at once, can be cancelled", "plusieurs à la fois, annulables", "varias a la vez, se pueden cancelar", "可同时多个，可以取消"], fill: "grey" },
        ],
        { before: 24, gap: 30 }
    );
};

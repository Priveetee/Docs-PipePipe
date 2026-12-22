export default (d) => {
    d.title(
        ["How PipePipe gets a PO token", "Comment PipePipe obtient un jeton PO", "Cómo obtiene PipePipe un token PO", "PipePipe 如何获取 PO 令牌"],
        [
            "YouTube's own code runs on the phone, and a Google server signs the result.",
            "Le code de YouTube tourne sur le téléphone, et un serveur Google signe le résultat.",
            "El código de YouTube se ejecuta en el teléfono y un servidor de Google firma el resultado.",
            "YouTube 自己的代码在手机上运行，由 Google 服务器为结果签名。",
        ]
    );
    const steps = [
        {
            icon: "house",
            fill: "purple",
            title: ["1. YouTube home page", "1. Page d'accueil de YouTube", "1. Página de inicio de YouTube", "1. YouTube 首页"],
            sub: ["Gives the challenge and the visitor id", "Donne le défi et l'identifiant visiteur", "Da el desafío y el identificador de visitante", "提供质询和访客标识"],
        },
        {
            icon: "app-window",
            fill: "yellow",
            title: ["2. BotGuard runs in WebView", "2. BotGuard tourne dans WebView", "2. BotGuard se ejecuta en WebView", "2. BotGuard 在 WebView 中运行"],
            sub: [
                "Steps 1 to 3 send the same user agent, the one of this WebView",
                "Les étapes 1 à 3 envoient le même user-agent, celui de ce WebView",
                "Los pasos 1 a 3 envían el mismo user agent, el de este WebView",
                "第 1 到 3 步都使用这个 WebView 的 user agent",
            ],
        },
        {
            icon: "server",
            fill: "purple",
            title: "3. GenerateIT",
            sub: ["jnn-pa.googleapis.com returns an integrity token", "jnn-pa.googleapis.com renvoie un jeton d'intégrité", "jnn-pa.googleapis.com devuelve un token de integridad", "jnn-pa.googleapis.com 返回完整性令牌"],
        },
        {
            icon: "key-round",
            fill: "yellow",
            title: ["4. The phone makes the PO token", "4. Le téléphone crée le jeton PO", "4. El teléfono crea el token PO", "4. 手机生成 PO 令牌"],
            sub: ["Bound to the video, or to the session", "Lié à la vidéo, ou à la session", "Ligado al vídeo o a la sesión", "绑定到视频或会话"],
        },
    ];
    const boxes = steps.map((step, i) => d.one(step, { before: i ? 34 : 0 }));
    for (let i = 1; i < boxes.length; i++) d.arrow(boxes[i - 1], boxes[i], { color: "flow" });
    const uses = d.row(
        [
            { fill: "green", title: ["Player request", "Requête « player »", "Petición «player»", "player 请求"], sub: "MWEB" },
            { fill: "green", title: ["Every SABR request", "Chaque requête SABR", "Cada petición SABR", "每个 SABR 请求"] },
        ],
        { before: 46, gap: 50 }
    );
    for (const use of uses) d.arrow(boxes[3], use, { color: "flow" });
    d.legend([
        { fill: "purple", label: ["YouTube and Google", "YouTube et Google", "YouTube y Google", "YouTube 和 Google"] },
        { fill: "yellow", label: ["On the phone", "Sur le téléphone", "En el teléfono", "在手机上"] },
    ]);
};

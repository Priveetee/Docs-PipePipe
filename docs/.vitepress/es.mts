import { defineConfig } from "vitepress";

export const es = defineConfig({
    lang: "es-ES",
    description: "La Wiki de PipePipe, por y para la comunidad.",

    themeConfig: {
        nav: [
            { text: "Inicio", link: "/es/" },
            { text: "Guía de Usuario", link: "/es/user-guide/introduction" },
            { text: "Plugins", link: "/es/plugin-guide/" },
            { text: "Extractor", link: "/es/extractor/introduction" },
            {
                text: "Guía SABR",
                link: "/es/developer-guide/introduction",
            },
            { text: "Solución de problemas", link: "/es/issues/" },
        ],

        sidebar: {
            "/es/user-guide/": [
                {
                    text: "Primeros Pasos",
                    items: [
                        {
                            text: "Introducción",
                            link: "/es/user-guide/introduction",
                        },
                        {
                            text: "Instalación",
                            link: "/es/user-guide/installation",
                        },
                        {
                            text: "App oficial y copias",
                            link: "/es/user-guide/official-app",
                        },
                    ],
                },
                {
                    text: "Conceptos Clave",
                    items: [
                        {
                            text: "Funciones Principales",
                            link: "/es/user-guide/core-features",
                        },
                        {
                            text: "Gestos de Reproducción",
                            link: "/es/user-guide/playback-gestures",
                        },
                        {
                            text: "Plugins",
                            link: "/es/user-guide/plugins",
                        },
                        {
                            text: "Transmitir a otro dispositivo",
                            link: "/es/user-guide/casting",
                        },
                        {
                            text: "Copia de Seguridad y Restauración",
                            link: "/es/user-guide/backup-and-restore",
                        },
                    ],
                },
                {
                    text: "Ajustes",
                    items: [
                        {
                            text: "Ajustes del Reproductor",
                            link: "/es/user-guide/settings-player",
                        },
                        {
                            text: "Ajustes de Comportamiento",
                            link: "/es/user-guide/settings-behavior",
                        },
                        {
                            text: "Referencia de ajustes",
                            link: "/es/user-guide/settings-reference",
                        },
                    ],
                },
                {
                    text: "Solución de Problemas",
                    items: [
                        {
                            text: "Centro de solución de problemas",
                            link: "/es/issues/",
                        },
                    ],
                },
            ],
            "/es/issues/": [
                {
                    text: "Empezar aquí",
                    items: [
                        { text: "Resumen", link: "/es/issues/" },
                        { text: "Configuración, actualizaciones y copias", link: "/es/issues/setup" },
                        { text: "Informar de un problema", link: "/es/issues/reporting" },
                    ],
                },
                {
                    text: "YouTube",
                    items: [
                        { text: "WebView y reproducción protegida", link: "/es/issues/webview" },
                        { text: "Reproducción, red e inicio de sesión", link: "/es/issues/youtube-playback" },
                        { text: "Segundo plano, emergente, pantalla completa y cola", link: "/es/issues/player-modes" },
                        { text: "Descargas", link: "/es/issues/downloads" },
                        { text: "Búsqueda y descubrimiento", link: "/es/issues/search" },
                    ],
                },
                {
                    text: "Biblioteca y descubrimiento",
                    items: [
                        { text: "Listas, historial y suscripciones", link: "/es/issues/library-and-feeds" },
                        { text: "Filtros, comentarios y subtítulos", link: "/es/issues/content-controls" },
                    ],
                },
                {
                    text: "Aplicación y dispositivo",
                    items: [
                        { text: "Cuentas y servicios", link: "/es/issues/accounts-and-services" },
                        { text: "Interfaz e idioma", link: "/es/issues/interface-and-language" },
                        { text: "Imagen, sonido y Android Auto", link: "/es/issues/android" },
                        { text: "PipePipe en una TV", link: "/es/issues/tv" },
                    ],
                },
            ],
            "/es/plugin-guide/": [
                {
                    text: "Guía de plugins",
                    items: [
                        { text: "Elegir las funciones", link: "/es/plugin-guide/" },
                        { text: "Un plugin mínimo", link: "/es/plugin-guide/minimum" },
                        { text: "Enlaces, reproducción y reanudación", link: "/es/plugin-guide/playback" },
                        { text: "Búsqueda, listas y playlists", link: "/es/plugin-guide/discovery" },
                        { text: "Canales y suscripciones", link: "/es/plugin-guide/subscriptions" },
                        { text: "Ajustes, cuentas y errores", link: "/es/plugin-guide/settings" },
                        { text: "Compilar, instalar y publicar", link: "/es/plugin-guide/testing" },
                    ],
                },
                {
                    text: "Referencia",
                    items: [
                        { text: "API de plugins y manifiesto", link: "/es/extractor/plugins" },
                        { text: "Añadir un servicio", link: "/es/extractor/adding-a-service" },
                    ],
                },
            ],
            "/es/extractor/": [
                {
                    text: "Conceptos",
                    items: [
                        { text: "Visión general", link: "/es/extractor/introduction" },
                        { text: "Arquitectura", link: "/es/extractor/architecture" },
                        { text: "Flujo de extracción", link: "/es/extractor/extraction-flow" },
                        { text: "El modelo InfoItem", link: "/es/extractor/info-model" },
                    ],
                },
                {
                    text: "Bloques de construcción",
                    items: [
                        { text: "El Downloader", link: "/es/extractor/the-downloader" },
                        { text: "Gestión de enlaces", link: "/es/extractor/link-handling" },
                        { text: "Paginación y continuaciones", link: "/es/extractor/paging" },
                        { text: "Búsqueda y filtros", link: "/es/extractor/search-and-filters" },
                        { text: "Localización y fechas", link: "/es/extractor/localization" },
                        { text: "Errores y excepciones", link: "/es/extractor/errors" },
                        { text: "Parsing y utilidades", link: "/es/extractor/parsing-utilities" },
                    ],
                },
                {
                    text: "Tipos de extractor",
                    items: [
                        { text: "Channels, playlists, kioscos", link: "/es/extractor/list-extractors" },
                        { text: "Suscripciones y feeds", link: "/es/extractor/subscriptions-and-feeds" },
                    ],
                },
                {
                    text: "Contenido y medios",
                    items: [
                        { text: "Flujos y delivery", link: "/es/extractor/streams-and-delivery" },
                        { text: "Comentarios y bullet comments", link: "/es/extractor/comments" },
                        { text: "Metadatos de flujo", link: "/es/extractor/stream-metadata" },
                        { text: "SponsorBlock", link: "/es/extractor/sponsorblock" },
                    ],
                },
                {
                    text: "Servicios",
                    items: [
                        { text: "Los servicios de un vistazo", link: "/es/extractor/services" },
                        { text: "Dentro de YouTube", link: "/es/extractor/youtube-service" },
                    ],
                },
                {
                    text: "SABR Extractor",
                    items: [
                        { text: "Overview", link: "/es/extractor/sabr" },
                        { text: "Iniciar una sesión", link: "/es/extractor/sabr-probe" },
                        { text: "La petición", link: "/es/extractor/sabr-request" },
                        { text: "UMP y decodificación", link: "/es/extractor/sabr-decoding" },
                        { text: "Medio, segmentos, índice", link: "/es/extractor/sabr-media" },
                        { text: "Buffered ranges y seek", link: "/es/extractor/sabr-buffered" },
                        { text: "El driver de sesión", link: "/es/extractor/sabr-session" },
                        { text: "Referencia de control parts", link: "/es/extractor/sabr-control-parts" },
                    ],
                },
                {
                    text: "Contribuir",
                    items: [
                        { text: "Añadir un servicio", link: "/es/extractor/adding-a-service" },
                        { text: "Plugins", link: "/es/extractor/plugins" },
                        { text: "Compilar el extractor", link: "/es/extractor/building" },
                    ],
                },
            ],
            "/es/developer-guide/": [
                {
                    text: "Guía SABR",
                    items: [
                        {
                            text: "Introducción",
                            link: "/es/developer-guide/introduction",
                        },
                        {
                            text: "Los orígenes de SABR",
                            link: "/es/developer-guide/sabr-origins",
                        },
                        {
                            text: "El protocolo SABR",
                            link: "/es/developer-guide/sabr-protocol",
                        },
                        {
                            text: "Dentro de BotGuard",
                            link: "/es/developer-guide/sabr-botguard",
                        },
                        {
                            text: "Atestación",
                            link: "/es/developer-guide/sabr-attestation",
                        },
                    ],
                },
            ],
        },

        lastUpdated: {
            text: "Última actualización",
        },

        docFooter: {
            prev: "Página anterior",
            next: "Página siguiente",
        },

        footer: {
            message: `Creado por <a href="https://github.com/Priveetee" target="_blank" class="footer-link"><svg class="footer-icon github-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg> Priveetee</a> para el proyecto de código abierto <a href="https://github.com/InfinityLoop1308/PipePipe" target="_blank" class="footer-link"><img src="/Docs-PipePipe/pipepipe.png" class="footer-icon"> PipePipe</a>`,
            copyright: `Copyright © 2025-${new Date().getFullYear()} Priveetee`,
        },

        editLink: {
            pattern:
                "https://github.com/Priveetee/Docs-PipePipe/edit/main/docs/:path",
            text: "Editar esta página en GitHub",
        },
    },
});

import { defineConfig } from "vitepress";
import { en } from "./en.mts";
import { fr } from "./fr.mts";
import { es } from "./es.mts";
import { zh, zhSearch } from "./zh.mts";

export default defineConfig({
    title: "PipePipe Wiki",
    base: "/Docs-PipePipe/",

    head: [["link", { rel: "icon", href: "/Docs-PipePipe/pipepipe.png" }]],

    markdown: {
        config(md) {
            // French puts a space before ; : ! ? and inside « »: keep it on the same line.
            md.core.ruler.push("french-spaces", ({ tokens, env }) => {
                if (!env.relativePath?.startsWith("fr/")) return;
                for (const token of tokens.flatMap((block) => block.children ?? [])) {
                    if (token.type !== "text") continue;
                    token.content = token.content.replace(/ (?=[;:!?»])|(?<=«) /g, " ");
                }
            });
        },
    },

    themeConfig: {
        logo: "/pipepipe.png",
        search: {
            provider: "local",
            options: {
                locales: { zh: zhSearch },
            },
        },
        socialLinks: [
            {
                icon: "github",
                link: "https://github.com/InfinityLoop1308/PipePipe",
            },
        ],
    },

    locales: {
        root: {
            label: "English",
            ...en,
        },
        fr: {
            label: "Français",
            link: "/fr/",
            ...fr,
        },
        es: {
            label: "Español",
            link: "/es/",
            ...es,
        },
        zh: {
            label: "简体中文",
            link: "/zh/",
            ...zh,
        },
    },
});

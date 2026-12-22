import { defineConfig } from "vitepress";
import { en } from "./en.mts";
import { fr } from "./fr.mts";
import { es } from "./es.mts";
import { zh, zhSearch } from "./zh.mts";

// Chinese has no spaces between words: index it by pairs of characters.
// VitePress sends this function to the browser as text, so it must stand alone.
function tokenize(text: string): string[] {
    return text.split(/[\n\r\p{Z}\p{P}]+/u).flatMap((word) =>
        (word.match(/\p{Script=Han}+|\P{Script=Han}+/gu) ?? [word]).flatMap((run) => {
            const pairs = Array.from(run.matchAll(/(?=(\p{Script=Han}{2}))/gu), (pair) => pair[1]);
            return pairs.length ? pairs : [run];
        }),
    );
}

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
                miniSearch: { options: { tokenize } },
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

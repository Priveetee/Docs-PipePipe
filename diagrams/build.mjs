import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { Diagram, LANGS } from "./lib.mjs";

const source = new URL("./src/", import.meta.url);
const target = new URL("../docs/diagrams/", import.meta.url);
const names = readdirSync(source)
    .filter((file) => file.endsWith(".mjs"))
    .map((file) => file.slice(0, -4))
    .sort();

let failures = 0;
for (const lang of LANGS) {
    const folder = new URL(`${lang}/`, target);
    rmSync(folder, { recursive: true, force: true });
    mkdirSync(folder, { recursive: true });
    for (const name of names) {
        const { default: draw } = await import(new URL(`${name}.mjs`, source));
        const diagram = new Diagram(name, lang);
        draw(diagram);
        for (const problem of diagram.problems()) {
            failures += 1;
            console.error(`${lang}/${name}: ${problem}`);
        }
        writeFileSync(new URL(`${name}.svg`, folder), diagram.svg());
    }
}
console.log(`${names.length} diagrams in ${LANGS.length} languages, ${failures} problems`);
process.exit(failures ? 1 : 0);

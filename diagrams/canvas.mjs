import { readFileSync } from "node:fs";
import * as brands from "simple-icons";
import rough from "roughjs";

export const gen = rough.generator();
const WIDTHS = JSON.parse(readFileSync(new URL("./virgil-widths.json", import.meta.url), "utf8"));
const LUCIDE = new URL("../node_modules/lucide-static/icons/", import.meta.url);

export const LANGS = ["en", "fr", "es", "zh"];
export const WIDTH = 760;
/** Narrowest width the page gives a diagram, see .tt-diagram svg in the theme. */
export const DISPLAY_WIDTH = 672;
const MARGIN = 26;
const TITLE = 26;
export const HEAD = 20;
export const BODY = 17;
export const LINE = 1.25;

const CJK = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;
const segmenter = new Intl.Segmenter("zh", { granularity: "word" });

export const textWidth = (text, size) =>
    [...text].reduce((sum, ch) => sum + (WIDTHS[ch] ?? (CJK.test(ch) ? 1 : 0.65)) * size, 0);

/** Pieces a line can break between: words, and for Chinese the words found by the segmenter. */
function pieces(text) {
    if (!CJK.test(text)) return text.split(/(?= )/);
    const out = [];
    for (const { segment } of segmenter.segment(text)) {
        const last = out.at(-1)?.at(-1);
        const glued =
            last &&
            (/^[，。、：；！？）”…]/.test(segment) ||
                /[（“]/.test(last) ||
                (last !== " " && !CJK.test(last) && !CJK.test(segment[0]) && segment[0] !== " "));
        if (glued) out[out.length - 1] += segment;
        else out.push(segment);
    }
    return out;
}

export function wrap(text, size, max) {
    return text.split("\n").flatMap((paragraph) => {
        const lines = [];
        let line = "";
        for (const piece of pieces(paragraph)) {
            const next = line + piece;
            if (line && textWidth(next.trimEnd(), size) > max) {
                lines.push(line.trimEnd());
                line = piece.trimStart();
            } else {
                line = next;
            }
        }
        return [...lines, line.trimEnd()];
    });
}

const escape = (text) =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const round = (n) => Math.round(n * 10) / 10;
const hit = (a, b, pad = 0) =>
    a.x < b.x + b.w - pad && b.x < a.x + a.w - pad && a.y < b.y + b.h - pad && b.y < a.y + a.h - pad;

/** Drawing and checks: hand-drawn strokes, measured text, icons, SVG output. */
export class Canvas {
    constructor(name, lang) {
        this.name = name;
        this.lang = LANGS.indexOf(lang);
        this.parts = [];
        this.texts = [];
        this.boxes = [];
        this.lines = [];
        this.seed = 1;
        this.left = MARGIN;
        this.right = WIDTH - MARGIN;
        this.y = MARGIN;
        this.fresh = true;
    }

    t(value) {
        return Array.isArray(value) ? value[this.lang] : String(value);
    }

    paths(drawable, cls) {
        for (const p of gen.toPaths(drawable)) {
            const d = p.d.replace(/-?\d+\.\d+/g, (n) => String(round(Number(n))));
            this.parts.push(`<path d="${d}" class="${cls}"/>`);
        }
    }

    frame(x, y, w, h, { fill, dashed } = {}) {
        if (fill) {
            this.parts.push(
                `<rect x="${round(x + 2)}" y="${round(y + 2)}" width="${round(w - 4)}" height="${round(h - 4)}" class="dg-${fill}"/>`
            );
        }
        this.paths(
            gen.rectangle(x, y, w, h, { roughness: 0.9, bowing: 0.6, seed: this.seed++ }),
            dashed ? "dg-l dg-dash" : "dg-l"
        );
    }

    lines_(lines, x, y, size, { anchor = "start", cls = "", bounds, halo } = {}) {
        const widths = lines.map((l) => textWidth(l, size));
        const w = Math.max(...widths);
        const left = anchor === "middle" ? x - w / 2 : x;
        this.texts.push({
            text: lines.join(" "),
            size,
            bounds,
            box: { x: left, y: y - size * 0.886, w, h: size * (LINE * (lines.length - 1) + 1.26) },
        });
        const spans = lines
            .map((l, i) => `<tspan x="${round(x)}"${i ? ` dy="${size * LINE}"` : ""}>${escape(l)}</tspan>`)
            .join("");
        const classes = [cls, halo ? "dg-halo" : "", anchor === "middle" ? "dg-mid" : ""].filter(Boolean);
        this.parts.push(
            `<text x="${round(x)}" y="${round(y)}" font-size="${size}"${classes.length ? ` class="${classes.join(" ")}"` : ""}${
                bounds && this.debug ? ` data-in="${bounds.map(round).join(",")}"` : ""
            }>${spans}</text>`
        );
    }

    icon(name, x, y, size) {
        if (name.startsWith("si:")) {
            const brand = brands[name.slice(3)];
            if (!brand) throw new Error(`unknown brand ${name}`);
            this.parts.push(
                `<svg x="${round(x)}" y="${round(y)}" width="${size}" height="${size}" viewBox="0 0 24 24" class="dg-brand"><path d="${brand.path}"/></svg>`
            );
            return;
        }
        const raw = readFileSync(new URL(`${name}.svg`, LUCIDE), "utf8");
        const inner = raw
            .replace(/<!--[\s\S]*?-->/g, "")
            .replace(/^[\s\S]*?<svg[^>]*>/, "")
            .replace(/<\/svg>\s*$/, "")
            .replace(/\n\s*/g, "");
        this.parts.push(
            `<g transform="translate(${round(x)} ${round(y)}) scale(${round((size / 24) * 10) / 10})" class="dg-i">${inner}</g>`
        );
    }

    title(title, subtitle) {
        this.heading = this.t(title);
        this.summary = this.t(subtitle);
        const max = this.right - this.left;
        const head = wrap(this.heading, TITLE, max);
        this.lines_(head, this.left, this.y + TITLE * 0.9, TITLE);
        this.y += head.length * TITLE * LINE;
        const sub = wrap(this.summary, 18, max);
        this.lines_(sub, this.left, this.y + 18, 18, { cls: "dg-soft" });
        this.y += sub.length * 18 * LINE + 22;
    }

    line(points, { color = "ink", dashed } = {}) {
        this.paths(
            gen.linearPath(points, { roughness: 0.7, bowing: 0.5, seed: this.seed++ }),
            `dg-a-${color}${dashed ? " dg-dash" : ""}`
        );
        for (let i = 1; i < points.length; i++) this.lines.push([points[i - 1], points[i]]);
        const [a, b] = points.slice(-2);
        const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
        for (const side of [-1, 1]) {
            const t = angle + Math.PI - side * 0.45;
            this.paths(
                gen.line(b[0], b[1], b[0] + 13 * Math.cos(t), b[1] + 13 * Math.sin(t), {
                    roughness: 0.5,
                    seed: this.seed++,
                }),
                `dg-a-${color}`
            );
        }
    }

    label(text, x, y, { anchor = "start", color = "ink", max = 300 } = {}) {
        const lines = wrap(this.t(text), BODY, max);
        const top = y - (lines.length * BODY * LINE) / 2;
        this.lines_(lines, x, top + BODY * 0.95, BODY, { anchor, cls: `dg-t-${color}`, halo: true });
    }

    /** Arrow between two boxes: sideways in a row, else downwards; `loop` goes round the side. */
    problems() {
        const out = [];
        const h = this.y + MARGIN;
        if (h > WIDTH * 1.5) out.push(`too tall: ${Math.round(h)} for ${WIDTH}`);
        for (const { text, size, box, bounds } of this.texts) {
            const name = JSON.stringify(text.slice(0, 40));
            if ((size * DISPLAY_WIDTH) / WIDTH < 14) out.push(`text under 14 px: ${name}`);
            if (box.x < 8 || box.x + box.w > WIDTH - 8) out.push(`outside the canvas: ${name}`);
            if (bounds) {
                const [x, y, w, bh] = bounds;
                if (box.x < x - 0.5 || box.x + box.w > x + w + 0.5 || box.y < y - 1 || box.y + box.h > y + bh + 4) {
                    out.push(`overflow: ${name}`);
                }
            } else if (this.boxes.some((b) => hit(box, b, 2))) {
                out.push(`text on a box: ${name}`);
            }
        }
        this.texts.forEach((a, i) =>
            this.texts.slice(i + 1).forEach((b) => {
                if (hit(a.box, b.box, 2)) out.push(`overlap: "${a.text.slice(0, 25)}" / "${b.text.slice(0, 25)}"`);
            })
        );
        for (const [[x1, y1], [x2, y2]] of this.lines) {
            const line = { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1) || 0.1, h: Math.abs(y2 - y1) || 0.1 };
            if (line.x < 6 || line.x + line.w > WIDTH - 6) out.push("arrow outside the canvas");
            if (this.boxes.some((b) => hit(line, { x: b.x + 2, y: b.y + 2, w: b.w - 4, h: b.h - 4 }))) {
                out.push(`arrow through a box at ${Math.round(x1)},${Math.round(y1)}`);
            }
        }
        return out;
    }

    svg() {
        const h = Math.ceil(this.y + MARGIN);
        const id = `tt-${this.name}`;
        return (
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${h}" width="${WIDTH}" height="${h}" role="img" aria-labelledby="${id}-title ${id}-desc" lang="${LANGS[this.lang]}">` +
            `<title id="${id}-title">${escape(this.heading)}</title><desc id="${id}-desc">${escape(this.summary)}</desc>` +
            `${this.parts.join("")}</svg>\n`
        );
    }
}

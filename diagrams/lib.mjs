import { Canvas, BODY, gen, HEAD, LINE, round, textWidth, WIDTH, wrap } from "./canvas.mjs";

export { LANGS } from "./canvas.mjs";

/**
 * A hand-drawn diagram laid out from top to bottom. Every string is either the same in all
 * languages or an [en, fr, es, zh] array. Box heights follow the text of each language.
 */
export class Diagram extends Canvas {
    layout(item, w) {
        const title = item.title === undefined ? null : this.t(item.title);
        const sub = item.sub === undefined ? null : this.t(item.sub);
        const side = item.icon && (item.side ?? w >= 250);
        const size = side ? 36 : 34;
        const inner = w - 24 - (side ? size + 14 : 0);
        const titleLines = title === null ? [] : wrap(title, HEAD, inner);
        const subLines = sub === null ? [] : wrap(sub, BODY, inner);
        const text =
            titleLines.length * HEAD * LINE +
            subLines.length * BODY * LINE +
            (titleLines.length && subLines.length ? 5 : 0);
        const h = side ? Math.max(text, size) : text + (item.icon ? size + 10 : 0);
        return { side, size, titleLines, subLines, text, h: h + 26 };
    }

    place(item, x, y, w, h) {
        const l = this.layout(item, w);
        this.frame(x, y, w, h, { fill: item.fill ?? "paper", dashed: item.dashed });
        const box = { x, y, w, h };
        this.boxes.push(box);
        const bounds = [x + 8, y + 5, w - 16, h - 10];
        const centred = !l.side && item.align !== "left";
        let cy = y + h / 2 - (l.h - 26) / 2;
        let tx = centred ? x + w / 2 : x + 13;
        if (item.icon) {
            if (l.side) {
                this.icon(item.icon, x + 13, y + h / 2 - l.size / 2, l.size);
                tx = x + 13 + l.size + 13;
                cy = y + h / 2 - l.text / 2;
            } else {
                this.icon(item.icon, centred ? x + w / 2 - l.size / 2 : x + 13, cy, l.size);
                cy += l.size + 10;
            }
        }
        const anchor = centred ? "middle" : "start";
        if (l.titleLines.length) {
            this.lines_(l.titleLines, tx, cy + HEAD * 0.95, HEAD, { anchor, bounds });
            cy += l.titleLines.length * HEAD * LINE + 5;
        }
        if (l.subLines.length) {
            this.lines_(l.subLines, tx, cy + BODY * 0.95, BODY, { anchor, bounds });
        }
        return box;
    }

    /** Boxes side by side, sharing the width according to their `w` weight. */
    row(items, { gap = 36, before = 46, width } = {}) {
        if (!this.fresh) this.y += before;
        this.fresh = false;
        const all = this.right - this.left;
        const total = width ? all * width : all;
        const start = this.left + (all - total) / 2;
        const weights = items.map((i) => i.w ?? 1);
        const unit = (total - gap * (items.length - 1)) / weights.reduce((a, b) => a + b, 0);
        const h = Math.max(...items.map((item, i) => this.layout(item, unit * weights[i]).h));
        let x = start;
        const boxes = items.map((item, i) => {
            const w = unit * weights[i];
            const box = item.empty ? { x, y: this.y, w, h } : this.place(item, x, this.y, w, h);
            x += w + gap;
            return box;
        });
        this.y += h;
        return boxes;
    }

    one(item, options) {
        return this.row([item], options)[0];
    }

    header(label, icon, x, w) {
        const size = 28;
        const tx = x + 14 + (icon ? size + 10 : 0);
        const lines = wrap(this.t(label), HEAD, w - (tx - x) - 12);
        const h = Math.max(lines.length * HEAD * LINE, icon ? size : 0);
        return {
            h: h + 24,
            draw: (y) => {
                if (icon) this.icon(icon, x + 14, y + 12 + h / 2 - size / 2, size);
                const top = y + 12 + h / 2 - (lines.length * HEAD * LINE) / 2;
                this.lines_(lines, tx, top + HEAD * 0.95, HEAD, { bounds: [x + 6, y + 4, w - 12, h + 16] });
            },
        };
    }

    /** Dashed zones side by side, each one filled by its own `draw`. */
    zones(zones, { gap = 24, before = 46 } = {}) {
        if (!this.fresh) this.y += before;
        const { left, right } = this;
        const top = this.y;
        const weights = zones.map((z) => z.w ?? 1);
        const unit = (right - left - gap * (zones.length - 1)) / weights.reduce((a, b) => a + b, 0);
        const widths = weights.map((w) => w * unit);
        let x = left;
        const spots = widths.map((w) => {
            const spot = x;
            x += w + gap;
            return spot;
        });
        const headers = zones.map((z, i) => this.header(z.label, z.icon, spots[i], widths[i]));
        const headerH = Math.max(...headers.map((h) => h.h));
        const slots = [];
        const bottoms = zones.map((z, i) => {
            slots.push(this.parts.length);
            this.parts.push("");
            this.left = spots[i] + 14;
            this.right = spots[i] + widths[i] - 14;
            this.y = top;
            headers[i].draw(this.y);
            this.y = top + headerH;
            this.fresh = true;
            z.draw?.();
            return this.y + 16;
        });
        const bottom = Math.max(...bottoms);
        const frames = zones.map((z, i) => {
            const at = this.parts.length;
            this.frame(spots[i], top, widths[i], bottom - top, { fill: z.fill, dashed: true });
            this.parts[slots[i]] = this.parts.splice(at).join("");
            return { x: spots[i], y: top, w: widths[i], h: bottom - top, zone: true };
        });
        this.left = left;
        this.right = right;
        this.y = bottom;
        this.fresh = false;
        return frames;
    }

    zone(zone, options) {
        return this.zones([zone], options)[0];
    }

    arrow(a, b, { label, color = "ink", dashed, loop, from, to, max, side = "right", at } = {}) {
        const style = { color, dashed };
        if (loop) {
            const right = loop === "right";
            const ax = right ? a.x + a.w : a.x;
            const bx = right ? b.x + b.w : b.x;
            const x = right
                ? (at ?? Math.max(ax, bx) + 26)
                : (at ?? Math.min(ax, bx) - 26);
            const ay = a.y + a.h * (from ?? 0.5);
            const by = b.y + b.h * (to ?? 0.5);
            this.line([[ax, ay], [x, ay], [x, by], [bx + (right ? 5 : -5), by]], style);
            if (label) {
                const room = right ? WIDTH - x - 18 : x - 18;
                this.label(label, right ? x + 10 : x - 10 - Math.min(room, max ?? room), (ay + by) / 2, {
                    color,
                    max: max ?? room,
                });
            }
            return;
        }
        const sameRow = a.y < b.y + b.h && b.y < a.y + a.h;
        if (sameRow) {
            const y = Math.max(a.y, b.y) + (Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)) * (from ?? 0.5);
            const forward = b.x > a.x;
            const x1 = forward ? a.x + a.w : a.x;
            const x2 = forward ? b.x - 5 : b.x + b.w + 5;
            this.line([[x1, y], [x2, y]], style);
            if (label) {
                const lines = wrap(this.t(label), BODY, Math.abs(x2 - x1) - 12).length;
                this.label(label, (x1 + x2) / 2, y - 10 - (lines * BODY * LINE) / 2, {
                    anchor: "middle",
                    color,
                    max: Math.abs(x2 - x1) - 12,
                });
            }
            return;
        }
        const down = b.y > a.y;
        const y1 = down ? a.y + a.h : a.y;
        const y2 = down ? b.y - 5 : b.y + b.h + 5;
        const inside = (x, box) => x > box.x + 10 && x < box.x + box.w - 10;
        let x1 = a.x + a.w * (from ?? 0.5);
        let x2 = b.x + b.w * (to ?? 0.5);
        if (from === undefined && inside(x2, a)) x1 = x2;
        else if (to === undefined && inside(x1, b)) x2 = x1;
        if (Math.abs(x1 - x2) < 1) {
            this.line([[x1, y1], [x2, y2]], style);
            if (label) {
                const left = side === "left";
                const room = max ?? 260;
                const w = Math.max(...wrap(this.t(label), BODY, room).map((l) => textWidth(l, BODY)));
                this.label(label, left ? x1 - 10 - w : x1 + 10, (y1 + y2) / 2, { color, max: room });
            }
            return;
        }
        const mid = y1 + (y2 - y1) * (at ?? 0.5);
        this.line([[x1, y1], [x1, mid], [x2, mid], [x2, y2]], style);
        if (label) this.label(label, (x1 + x2) / 2, mid, { anchor: "middle", color, max: max ?? 240 });
    }

    /** Messages between lanes, read from top to bottom. */
    sequence(lanes, steps, { gap = 150 } = {}) {
        const boxes = this.row(lanes, { gap });
        const xs = boxes.map((b) => b.x + b.w / 2);
        const start = this.y;
        const slot = this.parts.length;
        this.parts.push("");
        let y = start + 20;
        for (const step of steps) {
            if (step.note) {
                const lines = wrap(this.t(step.note), BODY, this.right - this.left - 60);
                const h = lines.length * BODY * LINE + 16;
                const w = Math.max(...lines.map((l) => textWidth(l, BODY))) + 32;
                const x = (this.left + this.right - w) / 2;
                this.frame(x, y, w, h, { fill: step.fill ?? "yellow" });
                this.lines_(lines, x + w / 2, y + 8 + BODY * 0.95, BODY, {
                    anchor: "middle",
                    bounds: [x + 6, y + 3, w - 12, h - 6],
                });
                y += h + 14;
                continue;
            }
            const [a, b] = [xs[step.from], xs[step.to]];
            const max = Math.abs(b - a) - 30;
            const lines = wrap(this.t(step.label), BODY, max);
            const color = step.reply ? "ink" : "flow";
            const h = lines.length * BODY * LINE;
            this.label(step.label, (a + b) / 2, y + h / 2, { anchor: "middle", color, max });
            y += h + 10;
            this.line([[a, y], [b + (b > a ? -4 : 4), y]], { color, dashed: step.reply });
            y += 18;
        }
        const at = this.parts.length;
        for (const x of xs) {
            this.parts.push(`<path d="M${round(x)} ${round(start)}V${round(y)}" class="dg-life"/>`);
        }
        this.parts[slot] = this.parts.splice(at).join("");
        this.y = y;
        return boxes;
    }

    note(text) {
        this.y += 22;
        const lines = wrap(this.t(text), BODY, this.right - this.left);
        this.lines_(lines, this.left, this.y + BODY * 0.95, BODY, { cls: "dg-soft" });
        this.y += lines.length * BODY * LINE;
    }

    legend(items) {
        this.y += 24;
        let x = this.left;
        for (const item of items) {
            const label = this.t(item.label);
            const w = 34 + textWidth(label, BODY) + 24;
            if (x > this.left && x + w - 24 > this.right) {
                x = this.left;
                this.y += 28;
            }
            if (item.line) {
                this.paths(
                    gen.line(x, this.y + 10, x + 26, this.y + 10, { roughness: 0.4, seed: this.seed++ }),
                    `dg-a-${item.line}${item.dashed ? " dg-dash" : ""}`
                );
            } else {
                this.parts.push(
                    `<rect x="${round(x)}" y="${round(this.y)}" width="26" height="20" rx="3" class="dg-${item.fill} dg-chip"/>`
                );
            }
            this.lines_([label], x + 34, this.y + 15, BODY);
            x += w;
        }
        this.y += 22;
    }

    /** Problems a reader would see: small, cut or overlapping text, lines through boxes. */
}

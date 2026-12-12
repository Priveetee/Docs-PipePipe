export function installDiagramZoom(): void {
    let dialog: HTMLDialogElement | null = null;

    const open = (frame: HTMLElement) => {
        const svg = frame.querySelector("svg");
        if (!svg) {
            return;
        }
        const copy = svg.cloneNode(true) as SVGSVGElement;
        copy.removeAttribute("aria-labelledby");
        copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
        copy.setAttribute("aria-label", svg.querySelector("title")?.textContent ?? "");
        if (!dialog) {
            dialog = document.createElement("dialog");
            dialog.className = "tt-diagram-zoom";
            dialog.addEventListener("click", () => dialog?.close());
            document.body.appendChild(dialog);
        }
        dialog.replaceChildren(copy);
        dialog.showModal();
    };

    document.addEventListener("click", (event) => {
        const frame = (event.target as Element | null)?.closest<HTMLElement>(".tt-diagram");
        if (frame) {
            open(frame);
        }
    });
    document.addEventListener("keydown", (event) => {
        const frame = (event.target as Element | null)?.closest?.<HTMLElement>(".tt-diagram");
        if (frame && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            open(frame);
        }
    });
}

import { ROADMAP_STAGES, ROADMAP_STORAGE_KEY } from "./roadmapData";

const PRINT_CSS = `
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; color: rgb(43 34 32); font: 11pt/1.4 Arial, Helvetica, sans-serif; }
  h1 { margin: 0 0 2mm; color: rgb(122 31 43); font: bold 20pt Georgia, "Times New Roman", serif; }
  .sub { margin: 0 0 6mm; color: rgb(107 91 84); font-size: 10pt; }
  .stage { margin: 0 0 6mm; break-inside: avoid; }
  h2 { margin: 0 0 2mm; padding: 2mm 3mm; background: rgb(20 87 92); color: white; font: bold 12pt Georgia, serif; }
  ul { margin: 0; padding: 0; list-style: none; }
  li { display: flex; gap: 3mm; align-items: baseline; padding: 1.4mm 0; border-bottom: 0.2mm dotted rgb(180 160 130); }
  .box { flex: none; width: 4mm; height: 4mm; border: 0.4mm solid rgb(20 87 92); text-align: center; font-size: 9pt; line-height: 3.4mm; }
  .text { flex: 1; }
  .tag { flex: none; font-size: 7.5pt; font-weight: bold; letter-spacing: 0.04em; color: rgb(20 87 92); }
  .risk { margin: 2mm 0 0; padding-left: 3mm; border-left: 1mm solid rgb(122 31 43); color: rgb(107 91 84); font-size: 9pt; font-style: italic; }
  .foot { margin-top: 6mm; color: rgb(107 91 84); font-size: 8.5pt; font-style: italic; }
`;

function add(doc: Document, parent: Element, tag: string, text?: string, className?: string) {
  const node = doc.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  parent.appendChild(node);
  return node;
}

function readChecked(): Set<string> {
  try {
    const raw = window.localStorage.getItem(ROADMAP_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

/**
 * Prints a clean copy of the roadmap (every stage open, the reader's ticks included) from a hidden
 * frame, so the site navigation and the rest of the page never reach the printout.
 */
export function printRoadmap(): void {
  const checked = readChecked();
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(frame);

  const doc = frame.contentDocument;
  const win = frame.contentWindow;
  if (!doc || !win) {
    frame.remove();
    return;
  }
  doc.title = "Tamil Wedding Planning Roadmap";
  const style = doc.createElement("style");
  style.textContent = PRINT_CSS;
  doc.head.appendChild(style);

  const body = doc.body;
  add(doc, body, "h1", "Tamil Wedding Planning Roadmap");
  add(
    doc,
    body,
    "p",
    "Iraivi Events | A countdown checklist from 12 months to the wedding day",
    "sub",
  );

  for (const stage of ROADMAP_STAGES) {
    const section = add(doc, body, "section", undefined, "stage");
    add(doc, section, "h2", stage.title);
    const list = add(doc, section, "ul");
    for (const task of stage.tasks) {
      const item = add(doc, list, "li");
      add(doc, item, "span", checked.has(`${stage.id}:${task.id}`) ? "✓" : "", "box");
      add(doc, item, "span", task.text, "text");
      add(doc, item, "span", task.tag, "tag");
    }
    add(doc, section, "p", `Risk if you delay: ${stage.risk}`, "risk");
  }
  add(
    doc,
    body,
    "p",
    "Planning guide only. Ritual order and customs vary by family and community; confirm with your priest.",
    "foot",
  );

  let removed = false;
  const cleanup = () => {
    if (removed) return;
    removed = true;
    frame.remove();
  };
  win.addEventListener("afterprint", cleanup);
  // Some browsers never fire afterprint for frames; remove the frame after a generous delay.
  window.setTimeout(cleanup, 60_000);
  win.focus();
  win.print();
}

/**
 * Generates the printable Tamil wedding planning checklist (A4, selectable text).
 *
 *   npm run pdf:planning
 *
 * The tasks come from src/content/weddings/planning-timeline.json, the same file the blog
 * roadmap reads, so the page and the PDF can never drift apart. The output is committed under
 * public/downloads so it is served as a static asset.
 */
import { createWriteStream, mkdirSync } from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";
import timeline from "../src/content/weddings/planning-timeline.json" with { type: "json" };

const OUT = path.join(
  process.cwd(),
  "public",
  "downloads",
  "iraivi-tamil-wedding-planning-checklist.pdf",
);

// Brand colours (see src/styles/tokens.css)
const MAROON = "#7a1f2b";
const MAROON_DARK = "#561520";
const TEAL = "#14575c";
const GOLD = "#c9962b";
const GOLD_LIGHT = "#e8c66a";
const IVORY = "#fff9ee";
const SANDAL = "#f5e9d3";
const TEXT = "#2b2220";
const MUTED = "#6b5b54";
const BORDER = "#e3d3b5";

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const M = 40; // page margin
const CW = PAGE_W - M * 2; // content width
const FOOTER_Y = PAGE_H - 34;
const BOTTOM = PAGE_H - 52; // lowest y content may reach

const HEADING = "Times-Bold";
const BODY = "Helvetica";
const BODY_BOLD = "Helvetica-Bold";
const BODY_ITALIC = "Helvetica-Oblique";

type Tone = "family" | "planner" | "both";

function toneOf(tag: string): Tone {
  if (tag === "FAMILY") return "family";
  if (tag.startsWith("PLANNER")) return "planner";
  return "both";
}

const TONES: Record<Tone, { fill: string; stroke: string; text: string }> = {
  family: { fill: "#e3eeee", stroke: TEAL, text: TEAL },
  planner: { fill: "#f3dfe2", stroke: MAROON, text: MAROON },
  both: { fill: "#f8ecc9", stroke: GOLD, text: "#6f4f0a" },
};

const doc = new PDFDocument({
  size: "A4",
  margins: { top: M, bottom: M, left: M, right: M },
  bufferPages: true,
  info: {
    Title: "Tamil Wedding Planning Checklist",
    Author: "Iraivi Events",
    Subject: "Printable family worksheet: wedding planning countdown checklist",
    Keywords: "wedding planning timeline, wedding planning checklist, Tamil wedding",
    CreationDate: new Date("2026-11-26T00:00:00Z"),
  },
});

mkdirSync(path.dirname(OUT), { recursive: true });
doc.pipe(createWriteStream(OUT));

let y = M;

function ensureSpace(height: number) {
  if (y + height > BOTTOM) {
    doc.addPage();
    y = M;
  }
}

function pill(text: string, tone: Tone, right: number, top: number, size = 6.6) {
  const colours = TONES[tone];
  doc.font(BODY_BOLD).fontSize(size);
  const w = doc.widthOfString(text) + 12;
  const x = right - w;
  doc.roundedRect(x, top, w, 12, 6).fillAndStroke(colours.fill, colours.stroke);
  doc.fillColor(colours.text).text(text, x + 6, top + 3, { lineBreak: false });
  return w;
}

function fieldBox(label: string, x: number, top: number, width: number) {
  doc.font(BODY_BOLD).fontSize(7).fillColor(MUTED).text(label.toUpperCase(), x, top, {
    width,
    lineBreak: false,
    characterSpacing: 0.6,
  });
  doc
    .moveTo(x, top + 24)
    .lineTo(x + width, top + 24)
    .lineWidth(0.7)
    .strokeColor(MUTED)
    .stroke();
}

// ---------- Page 1 header ----------
doc.rect(0, 0, PAGE_W, 86).fill(MAROON);
doc.rect(0, 86, PAGE_W, 4).fill(GOLD);
doc
  .font(BODY_BOLD)
  .fontSize(9)
  .fillColor(GOLD_LIGHT)
  .text("IRAIVI EVENTS", M, 22, { characterSpacing: 2.4, lineBreak: false });
doc
  .font(HEADING)
  .fontSize(25)
  .fillColor(IVORY)
  .text("Tamil Wedding Planning Checklist", M, 38, { lineBreak: false });
doc
  .font(BODY_ITALIC)
  .fontSize(10.5)
  .fillColor(GOLD_LIGHT)
  .text("Printable family worksheet: a countdown from 12 months to the wedding day", M, 68, {
    lineBreak: false,
  });
y = 104;

// Key details
const colW = (CW - 24) / 2;
const fields: Array<[string, string]> = [
  ["Wedding date", "Muhurtham"],
  ["Venue", "Family lead"],
  ["Planner / coordinator", "Priest contact"],
];
for (const [left, right] of fields) {
  fieldBox(left, M, y, colW);
  fieldBox(right, M + colW + 24, y, colW);
  y += 34;
}
y += 2;

// Tag guide
const GUIDE_H = 78;
doc.roundedRect(M, y, CW, GUIDE_H, 6).fillAndStroke(SANDAL, BORDER);
doc
  .font(BODY_BOLD)
  .fontSize(8)
  .fillColor(MAROON)
  .text("HOW TO USE THIS SHEET", M + 12, y + 8, {
    lineBreak: false,
    characterSpacing: 0.8,
  });
doc
  .font(BODY)
  .fontSize(8.4)
  .fillColor(TEXT)
  .text(
    "Tick each box when the task is done and write a name beside it: every major task needs one owner. The tag shows who normally handles it.",
    M + 12,
    y + 20,
    { width: CW - 24 },
  );
const legend: Array<[string, Tone, string]> = [
  ["FAMILY", "family", "The family decides or provides the information."],
  ["PLANNER", "planner", "A planner or coordinator can manage and follow up."],
  ["FAMILY + PLANNER", "both", "The family approves; the planner coordinates."],
];
const legW = (CW - 24) / 3;
legend.forEach(([tag, tone, meaning], i) => {
  const lx = M + 12 + i * legW;
  doc.font(BODY_BOLD).fontSize(6.6);
  pill(tag, tone, lx + doc.widthOfString(tag) + 12, y + 46);
  doc
    .font(BODY)
    .fontSize(7.2)
    .fillColor(MUTED)
    .text(meaning, lx, y + 61, { width: legW - 10 });
});
y += GUIDE_H + 12;

// ---------- Stages ----------
const TASK_H = 19;
const TAG_COL = 128;

function stageHeight(taskCount: number) {
  return 26 + taskCount * TASK_H + 44 + 14;
}

function drawStage(stage: (typeof timeline.stages)[number]) {
  ensureSpace(stageHeight(stage.tasks.length));
  // header band
  doc.roundedRect(M, y, CW, 22, 5).fill(TEAL);
  doc
    .font(HEADING)
    .fontSize(12.5)
    .fillColor(IVORY)
    .text(stage.title, M + 10, y + 5, { lineBreak: false });
  doc
    .font(BODY_BOLD)
    .fontSize(7.5)
    .fillColor(GOLD_LIGHT)
    .text(stage.kicker.toUpperCase(), M, y + 8, {
      width: CW - 10,
      align: "right",
      lineBreak: false,
      characterSpacing: 0.8,
    });
  y += 26;

  // tasks
  stage.tasks.forEach((task, index) => {
    if (index % 2 === 0) doc.rect(M, y - 2, CW, TASK_H).fill("#fcf5e6");
    doc
      .rect(M + 6, y + 3, 9.5, 9.5)
      .lineWidth(0.9)
      .strokeColor(TEAL)
      .stroke();
    doc
      .font(BODY)
      .fontSize(9.8)
      .fillColor(TEXT)
      .text(task.text, M + 24, y + 3, {
        width: CW - 24 - TAG_COL - 14,
        lineBreak: false,
        ellipsis: false,
      });
    pill(task.tag, toneOf(task.tag), M + CW - 6, y + 2);
    y += TASK_H;
  });

  // risk note
  y += 4;
  const riskH = 34;
  doc.rect(M, y, 3, riskH).fill(MAROON);
  doc
    .font(BODY_BOLD)
    .fontSize(8)
    .fillColor(MAROON)
    .text("RISK IF YOU DELAY  ", M + 10, y + 2, { continued: true, characterSpacing: 0.4 })
    .font(BODY_ITALIC)
    .fontSize(8.4)
    .fillColor(MUTED)
    .text(stage.risk, { width: CW - 14, characterSpacing: 0 });
  y += riskH + 10;
}

const stages = timeline.stages;
const byId = (id: string) => stages.find((s) => s.id === id)!;

// Page 1: 12-9 and 9-6
drawStage(byId("m12-9"));
drawStage(byId("m9-6"));

// Page 2: 6-4, 4-2, 2-1
doc.addPage();
y = M;
drawStage(byId("m6-4"));
drawStage(byId("m4-2"));
drawStage(byId("m2-1"));

// Page 3: final week, wedding week and day, contacts, notes
doc.addPage();
y = M;
drawStage(byId("final-week"));
drawStage(byId("wedding-week"));

// Contacts
const contacts = [
  "Family lead",
  "Planner / coordinator",
  "Priest",
  "Hall manager",
  "Caterer",
  "Photographer",
  "Transport / guest desk",
  "Emergency contact",
];
const ROW_H = 26;
const contactsH = 20 + (contacts.length + 1) * ROW_H;
ensureSpace(contactsH + 110);
doc.font(HEADING).fontSize(13).fillColor(MAROON).text("Key contacts", M, y, { lineBreak: false });
y += 18;
const cols = [128, 170, 110, CW - 128 - 170 - 110];
const headers = ["Role", "Name", "Phone", "Backup / notes"];
doc.rect(M, y, CW, ROW_H).fill(MAROON);
let cx = M;
headers.forEach((h, i) => {
  doc
    .font(BODY_BOLD)
    .fontSize(7.5)
    .fillColor(IVORY)
    .text(h.toUpperCase(), cx + 6, y + 9, { lineBreak: false, characterSpacing: 0.6 });
  cx += cols[i]!;
});
y += ROW_H;
contacts.forEach((role, index) => {
  if (index % 2 === 0) doc.rect(M, y, CW, ROW_H).fill("#fcf5e6");
  doc
    .font(BODY_BOLD)
    .fontSize(8.8)
    .fillColor(TEXT)
    .text(role, M + 6, y + 9, { lineBreak: false });
  doc
    .moveTo(M, y + ROW_H)
    .lineTo(M + CW, y + ROW_H)
    .lineWidth(0.5)
    .strokeColor(BORDER)
    .stroke();
  y += ROW_H;
});
// vertical rules
let vx = M;
for (let i = 0; i < cols.length - 1; i += 1) {
  vx += cols[i]!;
  doc
    .moveTo(vx, y - contacts.length * ROW_H)
    .lineTo(vx, y)
    .lineWidth(0.5)
    .strokeColor(BORDER)
    .stroke();
}
y += 14;

// Notes
ensureSpace(120);
doc
  .font(HEADING)
  .fontSize(13)
  .fillColor(MAROON)
  .text("Pending decisions and notes", M, y, { lineBreak: false });
y += 20;
while (y + 24 <= BOTTOM) {
  doc
    .moveTo(M, y + 14)
    .lineTo(M + CW, y + 14)
    .lineWidth(0.5)
    .strokeColor(BORDER)
    .stroke();
  y += 26;
}

// ---------- Footer on every page ----------
const range = doc.bufferedPageRange();
for (let i = range.start; i < range.start + range.count; i += 1) {
  doc.switchToPage(i);
  doc.page.margins.bottom = 0;
  doc
    .moveTo(M, FOOTER_Y - 6)
    .lineTo(M + CW, FOOTER_Y - 6)
    .lineWidth(0.6)
    .strokeColor(GOLD)
    .stroke();
  doc
    .font(BODY_ITALIC)
    .fontSize(7.4)
    .fillColor(MUTED)
    .text(
      "Planning guide only. Ritual order and customs vary by family and community; confirm with your priest.",
      M,
      FOOTER_Y,
      { width: CW - 70, lineBreak: false },
    );
  doc
    .font(BODY_BOLD)
    .fontSize(7.4)
    .fillColor(MAROON_DARK)
    .text(`Iraivi Events  |  Page ${i + 1} of ${range.count}`, M, FOOTER_Y, {
      width: CW,
      align: "right",
      lineBreak: false,
    });
}

doc.end();
doc.on("end", () => {
  console.log(`Wrote ${OUT} (${range.count} pages)`);
});

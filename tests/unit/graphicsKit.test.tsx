import { render } from "@testing-library/react";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { Flower2 } from "lucide-react";
import { describe, expect, it, vi } from "vitest";
import {
  ArchPortal,
  ChampagneGlowBlob,
  ConfettiDots,
  DiyaGlow,
  GarlandLine,
  GopuramSkyline,
  GradientMesh,
  GrainOverlay,
  IconBadge,
  KalashSimple,
  KolamBorder,
  KolamTile,
  LeafSprigCorner,
  LotusBloom,
  LotusLine,
  MarigoldPetals,
  RingsInterlock,
  ScallopBorder,
  SceneCelebrationTable,
  SceneFamilyBlessing,
  SceneMandapam,
  SunburstMandala,
  TempleBell,
  WaveBand,
} from "@/components/graphics";

vi.stubGlobal(
  "IntersectionObserver",
  class {
    observe() {}
    disconnect() {}
    unobserve() {}
    takeRecords() {
      return [];
    }
  },
);

const ROOT = path.join(process.cwd(), "src", "components");

function sourceFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(tsx?|css)$/.test(name) ? [full] : [];
  });
}

describe("graphics kit", () => {
  const decorative = [
    ["LotusLine", <LotusLine key="a" />],
    ["KolamBorder", <KolamBorder key="b" />],
    ["KolamTile", <KolamTile key="c" />],
    ["GradientMesh", <GradientMesh key="d" />],
    ["GrainOverlay", <GrainOverlay key="e" />],
    ["IconBadge", <IconBadge key="f" icon={Flower2} />],
    ["GopuramSkyline", <GopuramSkyline key="g" />],
    ["DiyaGlow", <DiyaGlow key="h" />],
    ["MarigoldPetals", <MarigoldPetals key="i" />],
    ["TempleBell", <TempleBell key="j" />],
    ["LotusBloom", <LotusBloom key="k" petals={12} />],
    ["KalashSimple", <KalashSimple key="l" />],
    ["SunburstMandala", <SunburstMandala key="m" />],
    ["LeafSprigCorner", <LeafSprigCorner key="n" corner="bottom-right" />],
    ["GarlandLine", <GarlandLine key="o" />],
    ["ConfettiDots", <ConfettiDots key="p" />],
    ["RingsInterlock", <RingsInterlock key="q" />],
    ["ChampagneGlowBlob", <ChampagneGlowBlob key="r" />],
    ["SceneFamilyBlessing", <SceneFamilyBlessing key="s" />],
    ["SceneMandapam", <SceneMandapam key="t" />],
    ["SceneCelebrationTable", <SceneCelebrationTable key="u" />],
    ["WaveBand scalloped", <WaveBand key="v" variant="scalloped" />],
    ["WaveBand diagonal", <WaveBand key="w" variant="diagonal" />],
  ] as const;

  it.each(decorative)(
    "%s renders as decoration hidden from assistive technology",
    (_name, element) => {
      const { container } = render(element);
      const root = container.firstElementChild as HTMLElement;
      expect(root).not.toBeNull();
      // Either the root itself, or the one SVG it holds, is aria-hidden
      const hidden =
        root.getAttribute("aria-hidden") === "true" || root.querySelector("[aria-hidden='true']");
      expect(hidden).toBeTruthy();
    },
  );

  it("frames photos without hiding them", () => {
    const { getByText } = render(
      <>
        <ScallopBorder>
          <span>photo one</span>
        </ScallopBorder>
        <ArchPortal>
          <span>photo two</span>
        </ArchPortal>
      </>,
    );
    expect(getByText("photo one")).toBeVisible();
    expect(getByText("photo two")).toBeVisible();
  });

  it("draws the family scene one depth layer at a time", () => {
    const all = render(<SceneFamilyBlessing />);
    expect(all.container.querySelectorAll("[data-layer]")).toHaveLength(3);
    all.unmount();
    const front = render(<SceneFamilyBlessing layer="front" />);
    expect(front.container.querySelectorAll("[data-layer]")).toHaveLength(1);
    expect(front.container.querySelector("[data-layer='front']")).not.toBeNull();
  });

  it("gives the skyline three depths, or one", () => {
    expect(render(<GopuramSkyline />).container.querySelectorAll("svg")).toHaveLength(3);
    expect(render(<GopuramSkyline layer={2} />).container.querySelectorAll("svg")).toHaveLength(1);
  });

  it("lets LotusBloom use 5, 8 or 12 petals per ring", () => {
    for (const petals of [5, 8, 12] as const) {
      const { container, unmount } = render(<LotusBloom petals={petals} />);
      // an outer and an inner ring
      expect(container.querySelectorAll("path")).toHaveLength(petals * 2);
      unmount();
    }
  });
});

describe("design tokens only", () => {
  const files = [
    ...sourceFiles(path.join(ROOT, "graphics")),
    ...sourceFiles(path.join(ROOT, "motion")),
    ...sourceFiles(path.join(process.cwd(), "src", "app", "design-lab")),
  ];

  it("finds the kit's files", () => {
    expect(files.length).toBeGreaterThan(40);
  });

  it("uses no hard-coded colours in any graphic, motion or design-lab file", () => {
    const offenders: string[] = [];
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      // hex colours, rgb()/hsl() functions and named colours used as fill or stroke values
      const colourLiteral =
        /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\(|(?:fill|stroke|color|background)\s*[:=]\s*["']?(?:white|black|red|green|blue|gold|yellow)\b/;
      // hex in a url(#id) or an anchor is not a colour, so strip those first
      const stripped = text.replace(/url\(#[^)]*\)/g, "").replace(/href=["']#[^"']*["']/g, "");
      if (colourLiteral.test(stripped)) offenders.push(path.relative(process.cwd(), file));
    }
    expect(offenders).toEqual([]);
  });

  it("keeps each graphic under about 6 KB", () => {
    const large = sourceFiles(path.join(ROOT, "graphics"))
      .filter((file) => file.endsWith(".tsx"))
      .filter((file) => statSync(file).size > 6 * 1024)
      .map((file) => path.relative(process.cwd(), file));
    expect(large).toEqual([]);
  });

  it("only animates inside a no-preference media query (so reduced motion removes every loop)", () => {
    const loops: string[] = [];
    for (const file of files.filter((f) => f.endsWith(".css"))) {
      const css = readFileSync(file, "utf8");
      // every `infinite` animation must sit after a (prefers-reduced-motion: no-preference) block starts
      const lines = css.split("\n");
      let insideNoPreference = false;
      let depth = 0;
      for (const line of lines) {
        if (line.includes("prefers-reduced-motion: no-preference")) {
          insideNoPreference = true;
          depth = 0;
        }
        if (insideNoPreference) {
          depth += (line.match(/\{/g) ?? []).length - (line.match(/\}/g) ?? []).length;
          if (depth <= 0 && !line.includes("prefers-reduced-motion")) insideNoPreference = false;
        } else if (/animation[^:]*:[^;]*infinite/.test(line)) {
          loops.push(`${path.relative(process.cwd(), file)}: ${line.trim()}`);
        }
      }
    }
    expect(loops).toEqual([]);
  });
});

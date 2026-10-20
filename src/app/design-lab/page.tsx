import { Flower2, Lamp, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArchFrame,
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
  LotusMark,
  MarigoldPetals,
  OrnamentDivider,
  RingsInterlock,
  ScallopBorder,
  SceneCelebrationTable,
  SceneFamilyBlessing,
  SceneMandapam,
  SprigDivider,
  SunburstMandala,
  TempleBell,
  TempleBorder,
  WaveBand,
} from "@/components/graphics";
import {
  Counter,
  DrawPath,
  FloatLoop,
  GlowPulse,
  Marquee,
  Parallax,
  Reveal,
  ScrollProgress,
  SplitHeading,
  Stagger,
  Tilt,
} from "@/components/motion";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { duration, easing, motionLimits } from "@/config/motion";
import { colors, radii } from "@/config/theme";
import { LabItem, LabSection } from "./LabItem";
import { ReducedMotionStatus } from "./ReducedMotionStatus";
import styles from "./lab.module.css";

// Developer-only: never indexed, and the page does not exist in a production build.
export const metadata: Metadata = {
  title: "Design lab",
  robots: { index: false, follow: false },
};

const COLOR_TOKENS = Object.keys(colors).map((key) => ({
  token: `--color-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`,
}));

function Card({ children }: { children: string }) {
  return <div className={styles.card}>{children}</div>;
}

function Slide({ children }: { children: string }) {
  return <div className={styles.slide}>{children}</div>;
}

export default function DesignLabPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <div className={styles.page}>
      <ScrollProgress />
      <header className={styles.header}>
        <h1>Design lab</h1>
        <nav aria-label="Design lab sections">
          <ul className={styles.nav}>
            <li>
              <a href="#foundations">Foundations</a>
            </li>
            <li>
              <a href="#motion">Motion</a>
            </li>
            <li>
              <a href="#shared">Shared graphics</a>
            </li>
            <li>
              <a href="#zone2">Zone 2</a>
            </li>
            <li>
              <a href="#zone3">Zone 3</a>
            </li>
            <li>
              <a href="#scenes">Scenes</a>
            </li>
          </ul>
        </nav>
        <ReducedMotionStatus />
      </header>

      <main className={styles.main}>
        <p className={styles.lead}>
          Every motion primitive and every graphic in the kit, on one page, for review. This page is
          for developers: it is not linked from the site, is marked noindex, and returns 404 in a
          production build. To check reduced motion, turn on &ldquo;reduce motion&rdquo; in your
          operating system and reload.
        </p>

        <LabSection
          id="foundations"
          title="Foundations"
          intro="Tokens only: colours, radii, shadows and motion timings."
        >
          <LabItem name="Colour tokens" wide>
            <div className={styles.swatches}>
              {COLOR_TOKENS.map(({ token }) => (
                <div key={token} className={styles.swatch}>
                  <span className={styles.chip} style={{ background: `var(${token})` }} />
                  <code>{token}</code>
                </div>
              ))}
            </div>
          </LabItem>
          <LabItem name="Radii">
            <div className={styles.radii}>
              {Object.entries({
                "--radius-sm": radii.sm,
                "--radius": radii.base,
                "--radius-lg": radii.lg,
                "--radius-xl": radii.xl,
                "--radius-pill": radii.pill,
              }).map(([token]) => (
                <span
                  key={token}
                  className={styles.radiusBox}
                  style={{ borderRadius: `var(${token})` }}
                >
                  {token.replace("--radius", "r") || "r"}
                </span>
              ))}
            </div>
          </LabItem>
          <LabItem name="Shadows">
            <div className={styles.shadows}>
              {["--shadow-soft", "--shadow-card", "--shadow-lift", "--shadow-glow"].map((token) => (
                <span
                  key={token}
                  className={styles.shadowBox}
                  style={{ boxShadow: `var(${token})`, borderRadius: "var(--radius)" }}
                >
                  {token.replace("--shadow-", "")}
                </span>
              ))}
            </div>
          </LabItem>
          <LabItem name="Motion tokens" wide>
            <p>
              Easing out {easing.out.join(", ")} · in-out {easing.inOut.join(", ")} · durations{" "}
              {duration.fast}s / {duration.base}s / {duration.slow}s / {duration.hero}s · stagger{" "}
              {motionLimits.staggerMs}ms · reveal distance {motionLimits.revealDistancePx}px
            </p>
          </LabItem>
        </LabSection>

        <LabSection
          id="motion"
          title="Motion primitives"
          intro="Scroll down the page: the reveals fire as each specimen enters. Loops pause when off screen."
        >
          <LabItem name="Reveal" note="up, left, right, scale">
            <div className={styles.row}>
              {(["up", "left", "right", "scale"] as const).map((direction) => (
                <Reveal key={direction} direction={direction}>
                  <Card>{direction}</Card>
                </Reveal>
              ))}
            </div>
          </LabItem>
          <LabItem name="Stagger" note="70 ms between children">
            <Stagger className={styles.row}>
              {["One", "Two", "Three", "Four"].map((label) => (
                <Card key={label}>{label}</Card>
              ))}
            </Stagger>
          </LabItem>
          <LabItem name="Counter" note="the public figures only">
            <div className={styles.row}>
              <span className={styles.stat}>
                <Counter to={15} suffix="+" />
              </span>
              <span className={styles.stat}>
                <Counter to={250} suffix="+" />
              </span>
              <span className={styles.stat}>
                <Counter to={100} suffix="%" />
              </span>
            </div>
          </LabItem>
          <LabItem name="SplitHeading" note="word by word; fade on mobile">
            <SplitHeading level={2} align="center">
              Celebrations planned with care and devotion
            </SplitHeading>
          </LabItem>
          <LabItem name="Parallax" note="desktop with a mouse only; 40px at most">
            <div className={styles.row}>
              <Parallax speed={0.4}>
                <Card>slow</Card>
              </Parallax>
              <Parallax speed={1}>
                <Card>fast</Card>
              </Parallax>
            </div>
          </LabItem>
          <LabItem name="Tilt" note="mouse only; 6 degrees at most">
            <Tilt>
              <Card>Hover me</Card>
            </Tilt>
          </LabItem>
          <LabItem
            name="Marquee"
            wide
            note="pauses on hover and focus; static list with reduced motion"
          >
            <div style={{ width: "100%" }}>
              <Marquee label="Sample slides, moving left" seconds={30}>
                {["Pooja", "Procession", "Mandapam", "Music", "Meals", "Family"].map((label) => (
                  <Slide key={label}>{label}</Slide>
                ))}
              </Marquee>
              <div style={{ height: 12 }} />
              <Marquee label="Sample slides, moving right" seconds={44} direction="right">
                {["Welcome", "Decoration", "Homam", "Abhishekam", "Portrait"].map((label) => (
                  <Slide key={label}>{label}</Slide>
                ))}
              </Marquee>
            </div>
          </LabItem>
          <LabItem name="DrawPath" note="strokes draw in once">
            <DrawPath
              viewBox="0 0 240 90"
              paths={[
                "M10 70C50 10 90 10 120 45S190 80 230 20",
                "M10 80C60 40 100 40 130 65S200 85 230 50",
              ]}
              strokeWidth={3}
              className={styles.photoWide}
            />
          </LabItem>
          <LabItem name="GlowPulse" note="slow breathing light">
            <GlowPulse>
              <IconBadge icon={Lamp} size={56} />
            </GlowPulse>
          </LabItem>
          <LabItem name="FloatLoop" note="6 to 10 px, 6 to 9 s">
            <div className={styles.row}>
              <FloatLoop distance={6} seconds={6}>
                <LotusMark size={48} />
              </FloatLoop>
              <FloatLoop distance={10} seconds={9} delay={1.5}>
                <LotusMark size={48} />
              </FloatLoop>
            </div>
          </LabItem>
          <LabItem name="ScrollProgress" note="the gold bar at the very top of this page">
            <p>Scroll to watch it fill.</p>
          </LabItem>
        </LabSection>

        <LabSection
          id="shared"
          title="Shared graphics"
          intro="Used in all three zones. Zone 1 uses these on its own."
        >
          <LabItem name="LotusMark">
            <LotusMark size={64} />
          </LabItem>
          <LabItem name="LotusLine" tone="sandal">
            <div
              className={styles.sceneBox}
              style={{ color: "var(--color-primary)", opacity: 0.8 }}
            >
              <LotusLine />
            </div>
          </LabItem>
          <LabItem name="OrnamentDivider">
            <div style={{ width: "100%" }}>
              <OrnamentDivider />
            </div>
          </LabItem>
          <LabItem name="KolamBorder">
            <div style={{ width: "100%" }}>
              <KolamBorder />
            </div>
          </LabItem>
          <LabItem name="KolamTile" tone="sandal" note="repeatable pattern">
            <KolamTile opacity={0.35} />
          </LabItem>
          <LabItem name="TempleBorder">
            <div style={{ width: "100%" }}>
              <TempleBorder />
            </div>
          </LabItem>
          <LabItem name="WaveBand" wide note="soft, scalloped, diagonal">
            <div className={styles.bands}>
              <div className={styles.bandLabel} data-bg="ivory">
                soft
              </div>
              <WaveBand variant="soft" />
              <div className={styles.bandLabel}>scalloped</div>
              <div style={{ color: "var(--color-background)" }}>
                <WaveBand variant="scalloped" />
              </div>
              <div className={styles.bandLabel} data-bg="ivory">
                diagonal
              </div>
              <WaveBand variant="diagonal" />
            </div>
          </LabItem>
          <LabItem name="GradientMesh" note="maroon, gold">
            <div className={styles.hero}>
              <GradientMesh tone="maroon" />
              <p className={styles.heroText}>Layered gradients behind text</p>
            </div>
          </LabItem>
          <LabItem name="GrainOverlay" tone="dark" note="3% noise on maroon">
            <GrainOverlay opacity={0.12} />
            <p style={{ position: "relative", margin: 0 }}>Film grain, shown stronger here</p>
          </LabItem>
          <LabItem name="IconBadge" note="circle, arch, solid">
            <div className={styles.row}>
              <IconBadge icon={Flower2} />
              <IconBadge icon={Sparkles} shape="arch" />
              <IconBadge icon={Lamp} tone="solid" />
            </div>
          </LabItem>
        </LabSection>

        <LabSection
          id="zone2"
          zone="milestone"
          title="Zone 2 graphics (devotional)"
          intro="Slow glows, drifts and fades. Nothing is animated playfully."
        >
          <LabItem
            name="GopuramSkyline"
            wide
            tone="sandal"
            note="three depths; use layer={1|2|3} for parallax"
          >
            <div className={styles.skylineStage}>
              <GopuramSkyline />
            </div>
          </LabItem>
          <LabItem name="DiyaGlow" tone="sandal">
            <DiyaGlow size={88} />
          </LabItem>
          <LabItem
            name="MarigoldPetals"
            tone="sandal"
            note="fourteen petals; removed with reduced motion"
          >
            <div className={styles.hero}>
              <MarigoldPetals />
              <p className={styles.heroText}>Petals drift behind the text</p>
            </div>
          </LabItem>
          <LabItem name="TempleBell" note="sways three times when it first scrolls into view">
            <TempleBell size={72} />
          </LabItem>
          <LabItem name="LotusBloom" note="5, 8 and 12 petals; opens on scroll">
            <div className={styles.row}>
              <LotusBloom petals={5} size={88} />
              <LotusBloom petals={8} size={88} />
              <LotusBloom petals={12} size={88} />
            </div>
          </LabItem>
          <LabItem name="KalashSimple">
            <KalashSimple size={96} />
          </LabItem>
          <LabItem name="SunburstMandala" tone="sandal" note="one turn in 120 s, very faint">
            <div className={styles.hero}>
              <SunburstMandala opacity={0.22} />
            </div>
          </LabItem>
          <LabItem name="ScallopBorder" note="scalloped photo frame">
            <div className={styles.photoWide}>
              <ScallopBorder aspectRatio="4 / 3">
                <ManifestPicture
                  name="cover.webp"
                  alt="A ceremony at Thirukkadaiyur"
                  sizes="20rem"
                />
              </ScallopBorder>
            </div>
          </LabItem>
          <LabItem name="ArchPortal" note="temple doorway photo frame">
            <div className={styles.photo}>
              <ArchPortal aspectRatio="3 / 4">
                <ManifestPicture name="about.webp" alt="A traditional ceremony" sizes="14rem" />
              </ArchPortal>
            </div>
          </LabItem>
        </LabSection>

        <LabSection
          id="zone3"
          zone="weddings"
          title="Zone 3 graphics (festive)"
          intro="Rose gold and teal. Lively but tidy."
        >
          <LabItem name="ArchFrame window" note="arch and window variants">
            <div className={styles.row}>
              <div className={styles.photo} style={{ maxWidth: "8rem" }}>
                <ArchFrame aspectRatio="3 / 4">{null}</ArchFrame>
              </div>
              <div className={styles.photo} style={{ maxWidth: "8rem" }}>
                <ArchFrame variant="window" aspectRatio="3 / 4">
                  {null}
                </ArchFrame>
              </div>
            </div>
          </LabItem>
          <LabItem name="SprigDivider">
            <div style={{ width: "100%" }}>
              <SprigDivider />
            </div>
          </LabItem>
          <LabItem name="LeafSprigCorner" note="four corners">
            <div className={styles.hero}>
              <LeafSprigCorner corner="top-left" size={96} />
              <LeafSprigCorner corner="top-right" size={96} />
              <LeafSprigCorner corner="bottom-left" size={96} />
              <LeafSprigCorner corner="bottom-right" size={96} />
            </div>
          </LabItem>
          <LabItem name="GarlandLine" wide note="sways a fraction of a degree">
            <div style={{ width: "100%" }}>
              <GarlandLine />
            </div>
          </LabItem>
          <LabItem name="ConfettiDots" note="a few dots drift 5 px">
            <div className={styles.hero}>
              <ConfettiDots />
              <p className={styles.heroText}>Dots behind the text</p>
            </div>
          </LabItem>
          <LabItem name="RingsInterlock" note="draws in once">
            <RingsInterlock size={180} />
          </LabItem>
          <LabItem name="ChampagneGlowBlob">
            <div className={styles.hero}>
              <ChampagneGlowBlob anchor="top-right" />
              <p className={styles.heroText}>Soft rose-gold light</p>
            </div>
          </LabItem>
        </LabSection>

        <LabSection
          id="scenes"
          title="Illustration scenes"
          intro="Original flat illustrations in token colours. No faces and no deity imagery. Shown in each zone's palette."
        >
          <LabItem name="SceneFamilyBlessing" tone="sandal" note="layers: back, mid, front">
            <div className={styles.sceneBox}>
              <SceneFamilyBlessing />
            </div>
          </LabItem>
          <LabItem name="SceneMandapam" tone="sandal">
            <div className={styles.sceneBox}>
              <SceneMandapam />
            </div>
          </LabItem>
          <LabItem name="SceneCelebrationTable" tone="sandal">
            <div className={styles.sceneBox}>
              <SceneCelebrationTable />
            </div>
          </LabItem>
        </LabSection>

        <LabSection id="scenes-zone3" zone="weddings" title="The same scenes in the Zone 3 palette">
          <LabItem name="SceneFamilyBlessing (Zone 3)" tone="sandal">
            <div className={styles.sceneBox}>
              <SceneFamilyBlessing />
            </div>
          </LabItem>
          <LabItem name="SceneMandapam (Zone 3)" tone="sandal">
            <div className={styles.sceneBox}>
              <SceneMandapam />
            </div>
          </LabItem>
          <LabItem name="SceneCelebrationTable (Zone 3)" tone="sandal">
            <div className={styles.sceneBox}>
              <SceneCelebrationTable />
            </div>
          </LabItem>
        </LabSection>
        <div className={styles.scrollSpacer} aria-hidden="true" />
      </main>
    </div>
  );
}

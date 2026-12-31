// Share image layout (spec 003, research R4): the « Carnet d'ingénieur » identity of
// spec 004 in its light theme, readable at the small size of a feed. Rendered by Satori
// through next/og: flex layouts only, inline styles, no CSS classes.
import React from "react";
import type { ShareImageSpec } from "../../src/content/seo";

export const WIDTH = 1200;
export const HEIGHT = 630;

// Light tokens of spec 004 (src/styles/globals.css).
const color = {
  paper: "#F7F8FA",
  graphite: "#1E2430",
  pencil: "#566070",
  ink: "#1F3F99",
  rule: "#CBD5EC",
  margin: "#C8463D",
};

const MARGIN_X = 96;
const CONTENT_X = MARGIN_X + 48;
const LINE_GAP = 42;
// Tuned by eye so baselines fall on the rules (Atkinson metrics).
const TEXT_TOP = LINE_GAP * 3 - 30;
const BYLINE_TOP = LINE_GAP * 12 - 30;

export type ShareImageVisual =
  | { kind: "hero"; svg: string }
  | { kind: "sketch"; svg: string }
  | { kind: "capture"; dataUrl: string }
  | { kind: "none" };

const dataUrl = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** Recolors a fiche sketch (black strokes) in ink. */
export function inkSketch(svg: string): string {
  return svg.replace(/stroke="#000(000)?"/g, `stroke="${color.ink}"`);
}

/** Builds the hero sketch SVG from its path data. */
export function heroSvg(groups: string[][], viewBox: { width: number; height: number }): string {
  const paths = groups.flat().map((d) => `<path d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewBox.width} ${viewBox.height}" fill="none" stroke="${color.ink}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
}

// Long titles step down so they hold on two lines (research R4).
const titleSize = (title: string, base: number) => (title.length > 28 ? base - 12 : base);

const Paper = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      width: WIDTH,
      height: HEIGHT,
      display: "flex",
      position: "relative",
      backgroundColor: color.paper,
      fontFamily: "Atkinson",
      color: color.graphite,
    }}
  >
    {/* Notebook lines, very light, then the red margin rule. */}
    {Array.from({ length: Math.floor(HEIGHT / LINE_GAP) }, (_, index) => (
      <div
        key={index}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: (index + 1) * LINE_GAP,
          height: 1,
          backgroundColor: color.rule,
          opacity: 0.55,
        }}
      />
    ))}
    <div
      style={{ position: "absolute", top: 0, bottom: 0, left: MARGIN_X, width: 3, backgroundColor: color.margin }}
    />
    {children}
  </div>
);

const Byline = ({ text }: { text: string }) => (
  <div style={{ display: "flex", fontFamily: "Kalam", fontSize: 32, lineHeight: `${LINE_GAP}px`, color: color.ink }}>
    {text}
  </div>
);

function HomeImage({ spec, visual }: { spec: ShareImageSpec; visual: ShareImageVisual }) {
  const [, jobTitle] = spec.byline.split(" · ");
  return (
    <Paper>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "absolute",
          left: CONTENT_X,
          right: 72,
          top: 56,
          bottom: 40,
        }}
      >
        <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1 }}>
          {spec.title}
        </div>
        <div style={{ display: "flex", fontFamily: "Kalam", fontSize: 38, color: color.ink, marginTop: 6 }}>
          {jobTitle}
        </div>
        <div
          style={{ display: "flex", fontSize: 28, lineHeight: 1.4, color: color.pencil, marginTop: 18, maxWidth: 900 }}
        >
          {spec.subtitle}
        </div>
        {visual.kind === "hero" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={dataUrl(visual.svg)} width={880} height={248} style={{ marginTop: "auto" }} alt="" />
        )}
      </div>
    </Paper>
  );
}

function PageImage({ spec, visual }: { spec: ShareImageSpec; visual: ShareImageVisual }) {
  const hasVisual = visual.kind === "sketch" || visual.kind === "capture";
  // Text sits on the notebook lines: every line height is a multiple of LINE_GAP.
  return (
    <Paper>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "absolute",
          left: CONTENT_X,
          top: TEXT_TOP,
          width: hasVisual ? 500 : 940,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: titleSize(spec.title, hasVisual ? 64 : 76),
            fontWeight: 800,
            lineHeight: `${LINE_GAP * 2}px`,
            letterSpacing: -1,
          }}
        >
          {spec.title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: hasVisual ? 27 : 29,
            lineHeight: `${LINE_GAP}px`,
            color: color.pencil,
          }}
        >
          {spec.subtitle}
        </div>
      </div>
      <div style={{ display: "flex", position: "absolute", left: CONTENT_X, top: BYLINE_TOP }}>
        <Byline text={spec.byline} />
      </div>
      {hasVisual && (
        <div
          style={{
            display: "flex",
            position: "absolute",
            right: 64,
            top: LINE_GAP * 2,
            width: 460,
            height: 345,
            border: `2px solid ${color.rule}`,
            borderRadius: 10,
            backgroundColor: "#FFFFFF",
            overflow: "hidden",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {visual.kind === "sketch" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={dataUrl(visual.svg)} width={420} height={315} alt="" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={visual.kind === "capture" ? visual.dataUrl : ""}
              width={460}
              height={345}
              style={{ objectFit: "cover", objectPosition: "top" }}
              alt=""
            />
          )}
        </div>
      )}
    </Paper>
  );
}

export function ShareImage({ spec, visual }: { spec: ShareImageSpec; visual: ShareImageVisual }) {
  return spec.visual === "hero" ? <HomeImage spec={spec} visual={visual} /> : <PageImage spec={spec} visual={visual} />;
}

// Prebuild step of spec 003: from the same content as the pages, writes one share image
// per published page (public/og/<key>.png), the sitemap and robots.txt. Run by
// `npm run build` through the "prebuild" script, with tsx and the image import hook.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import React from "react";
// The explicit .js path is needed outside Next (research R4).
import { ImageResponse } from "next/og.js";
import { heroSketchGroups, heroSketchViewBox } from "../src/components/sections/heroSketchPaths";
import { buildRobots, buildSitemap, getShareImages, type ShareImageSpec } from "../src/content/seo";
import { HEIGHT, heroSvg, inkSketch, ShareImage, WIDTH, type ShareImageVisual } from "./og/ShareImage";

// A build step reports on stdout (the site code forbids console.log).
const log = (line: string) => process.stdout.write(`${line}\n`);

const root = process.cwd();
const publicDir = path.join(root, "public");
const ogDir = path.join(publicDir, "og");
const fontsDir = path.join(root, "scripts", "og", "fonts");

const font = (file: string) => readFileSync(path.join(fontsDir, file));
const fonts = [
  { name: "Atkinson", data: font("AtkinsonHyperlegibleNext-Regular.ttf"), weight: 400 as const, style: "normal" as const },
  { name: "Atkinson", data: font("AtkinsonHyperlegibleNext-ExtraBold.ttf"), weight: 800 as const, style: "normal" as const },
  { name: "Kalam", data: font("Kalam-Regular.ttf"), weight: 400 as const, style: "normal" as const },
];

function visualOf(spec: ShareImageSpec): ShareImageVisual {
  if (spec.visual === "hero") return { kind: "hero", svg: heroSvg(heroSketchGroups, heroSketchViewBox) };
  if (!spec.visualFile) return { kind: "none" };
  if (spec.visual === "sketch") return { kind: "sketch", svg: inkSketch(readFileSync(spec.visualFile, "utf8")) };
  const bytes = readFileSync(spec.visualFile);
  const mime = /\.jpe?g$/i.test(spec.visualFile) ? "image/jpeg" : "image/png";
  return { kind: "capture", dataUrl: `data:${mime};base64,${bytes.toString("base64")}` };
}

function checkPng(key: string, bytes: Buffer) {
  const isPng = bytes.subarray(1, 4).toString("ascii") === "PNG";
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (!isPng || width !== WIDTH || height !== HEIGHT) {
    throw new Error(`PNG ${WIDTH} × ${HEIGHT} attendu, obtenu ${isPng ? `${width} × ${height}` : "un autre format"}`);
  }
}

// Link previews (WhatsApp in particular) drop heavy images: a 256-colour palette keeps
// captures well under 300 Ko. sharp ships with Next; without it, the PNG stays as is.
type Sharp = (input: Buffer) => { png: (options: object) => { toBuffer: () => Promise<Buffer> } };
let sharp: Sharp | null | undefined;
async function compress(bytes: Buffer): Promise<Buffer> {
  if (sharp === undefined) {
    try {
      sharp = (await import("sharp")).default as unknown as Sharp;
    } catch {
      sharp = null;
      log("  sharp absent : images non compressées");
    }
  }
  if (!sharp) return bytes;
  const smaller = await sharp(bytes).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();
  return smaller.length < bytes.length ? smaller : bytes;
}

async function writeShareImages() {
  mkdirSync(ogDir, { recursive: true });
  for (const file of readdirSync(ogDir)) if (file.endsWith(".png")) rmSync(path.join(ogDir, file));

  const specs = getShareImages();
  for (const spec of specs) {
    try {
      const response = new ImageResponse(<ShareImage spec={spec} visual={visualOf(spec)} />, {
        width: WIDTH,
        height: HEIGHT,
        fonts,
      });
      const bytes = await compress(Buffer.from(await response.arrayBuffer()));
      checkPng(spec.key, bytes);
      writeFileSync(path.join(ogDir, `${spec.key}.png`), bytes);
      log(`  og/${spec.key}.png  ${Math.round(bytes.length / 1024)} Ko`);
    } catch (error) {
      throw new Error(`Image de partage impossible pour ${spec.key} : ${(error as Error).message}`);
    }
  }
  return specs.length;
}

async function main() {
  const started = Date.now();
  log("Spec 003 : images de partage, sitemap et robots.txt");
  const count = await writeShareImages();
  writeFileSync(path.join(publicDir, "sitemap.xml"), buildSitemap());
  const env = process.env.VERCEL_ENV;
  writeFileSync(path.join(publicDir, "robots.txt"), buildRobots(env));
  log(
    `  ${count} images, sitemap.xml, robots.txt (${env === "production" ? "production" : "exploration interdite"}) en ${((Date.now() - started) / 1000).toFixed(1)} s`,
  );
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exit(1);
});

// Keeps React in scope for the classic JSX transform if a tool falls back to it.
void React;

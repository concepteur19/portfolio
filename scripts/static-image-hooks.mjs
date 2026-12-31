// Spec 003, research R4: the build script reads the typed content, whose fiches import
// their images. Next turns those imports into { src, width, height }; outside Next, this
// hook does the same, with the absolute file path as src so the script can read the file.
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const IMAGE = /\.(png|jpe?g|svg)$/i;

function pngSize(bytes) {
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

function jpegSize(bytes) {
  let offset = 2;
  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) throw new Error("marqueur JPEG attendu");
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrame) {
      return { width: bytes.readUInt16BE(offset + 7), height: bytes.readUInt16BE(offset + 5) };
    }
    offset += 2 + length;
  }
  throw new Error("dimensions JPEG introuvables");
}

function svgSize(text) {
  const viewBox = text.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/);
  if (viewBox) return { width: Number(viewBox[1]), height: Number(viewBox[2]) };
  const width = text.match(/\bwidth="([\d.]+)/);
  const height = text.match(/\bheight="([\d.]+)/);
  if (width && height) return { width: Number(width[1]), height: Number(height[1]) };
  throw new Error("viewBox SVG introuvable");
}

function imageSize(file) {
  const bytes = readFileSync(file);
  if (/\.png$/i.test(file)) return pngSize(bytes);
  if (/\.jpe?g$/i.test(file)) return jpegSize(bytes);
  return svgSize(bytes.toString("utf8"));
}

registerHooks({
  load(url, context, nextLoad) {
    if (!url.startsWith("file:") || !IMAGE.test(url)) return nextLoad(url, context);
    const file = fileURLToPath(url);
    let size;
    try {
      size = imageSize(file);
    } catch (error) {
      throw new Error(`Image illisible (${file}) : ${error.message}`);
    }
    const image = { src: file, ...size };
    return {
      format: "module",
      source: `export default ${JSON.stringify(image)};`,
      shortCircuit: true,
    };
  },
});

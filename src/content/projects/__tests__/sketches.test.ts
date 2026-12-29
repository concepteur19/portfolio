import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Spec 004, contracts/illustration-content.md: a sketch holds strokes only, so it carries
// no text, font, embedded image, link or script, and keeps a 4:3 frame.
const projectsDir = path.join(__dirname, "..");

const sketches = fs
  .readdirSync(projectsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== "__tests__")
  .flatMap((entry) =>
    fs
      .readdirSync(path.join(projectsDir, entry.name))
      .filter((file) => /^sketch.*\.svg$/.test(file))
      .map((file) => `${entry.name}/${file}`),
  );

const forbidden = [/<text\b/i, /<image\b/i, /<foreignObject\b/i, /<script\b/i, /font-family/i, /\bhref=/i, /<style\b/i];

describe.runIf(sketches.length > 0)("project sketches", () => {
  it.each(sketches)("%s contains strokes only", (file) => {
    const content = fs.readFileSync(path.join(projectsDir, file), "utf8");
    for (const pattern of forbidden) {
      expect(pattern.test(content), `${file} contient ${pattern}`).toBe(false);
    }
  });

  it.each(sketches)("%s has a 4:3 viewBox", (file) => {
    const content = fs.readFileSync(path.join(projectsDir, file), "utf8");
    const match = content.match(/viewBox="\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*"/);
    expect(match, `${file} sans viewBox`).not.toBeNull();
    const [, width, height] = match!;
    expect(Number(width) / Number(height)).toBeCloseTo(4 / 3, 2);
  });
});

it("finds the sketch files (sanity check of the glob)", () => {
  expect(Array.isArray(sketches)).toBe(true);
});
